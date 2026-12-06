"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { brainNodes, brainLinks, brainGroups, type BrainGroup } from "@/content/brain";

// A small force-directed graph on a canvas, in the style of a notes graph view.
// No library: about 55 nodes, so an O(n^2) simulation is cheap.

type P = { x: number; y: number; vx: number; vy: number; fx?: number; fy?: number };

const index = new Map(brainNodes.map((n, i) => [n.id, i]));
const edges: [number, number][] = [];
const seen = new Set<string>();
for (const [a, b] of brainLinks) {
    const ia = index.get(a);
    const ib = index.get(b);
    if (ia === undefined || ib === undefined || ia === ib) continue;
    const key = ia < ib ? `${ia}-${ib}` : `${ib}-${ia}`;
    if (seen.has(key)) continue;
    seen.add(key);
    edges.push([ia, ib]);
}
const neighbours: number[][] = brainNodes.map(() => []);
for (const [a, b] of edges) {
    neighbours[a].push(b);
    neighbours[b].push(a);
}
const radius = (i: number) => (brainNodes[i].group === "core" ? 11 : 3.5 + Math.sqrt(neighbours[i].length) * 1.7);

function seedPoints(): P[] {
    let s = 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    return brainNodes.map((_, i) => {
        const a = rnd() * Math.PI * 2;
        const r = i === 0 ? 0 : 30 + rnd() * 90;
        return { x: Math.cos(a) * r, y: Math.sin(a) * r, vx: 0, vy: 0 };
    });
}

function tick(p: P[], alpha: number, aspect: number) {
    const n = p.length;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const dx = p[j].x - p[i].x;
            const dy = p[j].y - p[i].y;
            const d2 = Math.max(dx * dx + dy * dy, 36);
            const d = Math.sqrt(d2);
            const f = (4600 / d2) * alpha;
            const ux = (dx / d) * f;
            const uy = (dy / d) * f;
            p[i].vx -= ux;
            p[i].vy -= uy;
            p[j].vx += ux;
            p[j].vy += uy;
        }
    }
    for (const [a, b] of edges) {
        const dx = p[b].x - p[a].x;
        const dy = p[b].y - p[a].y;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        const f = ((d - 66) * 0.42 * alpha) / Math.min(neighbours[a].length, neighbours[b].length, 6);
        const ux = (dx / d) * f;
        const uy = (dy / d) * f;
        p[a].vx += ux;
        p[a].vy += uy;
        p[b].vx -= ux;
        p[b].vy -= uy;
    }
    for (const q of p) {
        q.vx -= q.x * 0.012 * alpha;
        q.vy -= q.y * 0.012 * aspect * alpha;
        if (q.fx !== undefined && q.fy !== undefined) {
            q.x = q.fx;
            q.y = q.fy;
            q.vx = 0;
            q.vy = 0;
        } else {
            q.vx *= 0.82;
            q.vy *= 0.82;
            q.x += q.vx;
            q.y += q.vy;
        }
    }
}

type View = { mx: number; my: number; sx: number; sy: number; ready: boolean };

export default function BrainGraph({ compact = false }: { compact?: boolean }) {
    const wrapRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const pts = useRef<P[]>(seedPoints());
    const alpha = useRef(1);
    const view = useRef<View>({ mx: 0, my: 0, sx: 1, sy: 1, ready: false });
    const size = useRef({ w: 0, h: 0 });
    const raf = useRef(0);
    const hoverRef = useRef(-1);
    const selectedRef = useRef(-1);
    const groupRef = useRef<BrainGroup | null>(null);
    const drag = useRef({ i: -1, moved: false });
    const kickRef = useRef<() => void>(() => {});

    const [hover, setHover] = useState(-1);
    const [selected, setSelected] = useState(-1);
    const [group, setGroup] = useState<BrainGroup | null>(null);

    const kick = useCallback(() => kickRef.current(), []);

    useEffect(() => {
        selectedRef.current = selected;
        groupRef.current = group;
        kick();
    }, [selected, group, kick]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const wrap = wrapRef.current;
        if (!canvas || !wrap) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const fontFamily = getComputedStyle(canvas).fontFamily;
        const p = pts.current;
        let running = false;

        const fit = (snap: boolean) => {
            const { w, h } = size.current;
            if (!w || !h) return;
            let x0 = Infinity,
                x1 = -Infinity,
                y0 = Infinity,
                y1 = -Infinity;
            for (const q of p) {
                x0 = Math.min(x0, q.x);
                x1 = Math.max(x1, q.x);
                y0 = Math.min(y0, q.y);
                y1 = Math.max(y1, q.y);
            }
            const padX = compact ? 44 : 70;
            const padY = 34;
            let sx = (w - padX * 2) / Math.max(x1 - x0, 1);
            let sy = (h - padY * 2) / Math.max(y1 - y0, 1);
            const s = Math.min(sx, sy);
            sx = Math.min(sx, s * 1.5, 2.2);
            sy = Math.min(sy, s * 1.5, 2.2);
            const target = { mx: (x0 + x1) / 2, my: (y0 + y1) / 2, sx, sy };
            const v = view.current;
            const k = snap || !v.ready ? 1 : 0.12;
            v.mx += (target.mx - v.mx) * k;
            v.my += (target.my - v.my) * k;
            v.sx += (target.sx - v.sx) * k;
            v.sy += (target.sy - v.sy) * k;
            v.ready = true;
        };

        const toScreen = (q: P) => {
            const v = view.current;
            return [size.current.w / 2 + (q.x - v.mx) * v.sx, size.current.h / 2 + (q.y - v.my) * v.sy] as const;
        };

        const draw = () => {
            const { w, h } = size.current;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, w, h);

            const active = hoverRef.current >= 0 ? hoverRef.current : selectedRef.current;
            const g = groupRef.current;
            let lit: Set<number> | null = null;
            if (active >= 0) lit = new Set([active, ...neighbours[active]]);
            else if (g) lit = new Set(brainNodes.map((n, i) => (n.group === g ? i : -1)).filter((i) => i >= 0));

            const pos = p.map(toScreen);

            ctx.lineWidth = 1;
            for (const [a, b] of edges) {
                let on = false;
                if (lit) on = active >= 0 ? a === active || b === active : lit.has(a) || lit.has(b);
                ctx.strokeStyle = lit
                    ? on
                        ? "rgba(255,77,0,0.75)"
                        : "rgba(245,244,239,0.045)"
                    : "rgba(245,244,239,0.15)";
                ctx.beginPath();
                ctx.moveTo(pos[a][0], pos[a][1]);
                ctx.lineTo(pos[b][0], pos[b][1]);
                ctx.stroke();
            }

            for (let i = 0; i < p.length; i++) {
                const [x, y] = pos[i];
                const r = radius(i);
                const on = !lit || lit.has(i);
                ctx.globalAlpha = on ? 1 : 0.16;
                ctx.fillStyle = brainGroups[brainNodes[i].group].color;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
                if (i === active) {
                    ctx.strokeStyle = "#f5f4ef";
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.arc(x, y, r + 4, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.lineWidth = 1;
                }
            }
            ctx.globalAlpha = 1;

            ctx.textAlign = "center";
            ctx.textBaseline = "top";
            ctx.lineJoin = "round";
            const minDeg = compact ? 7 : 6;
            for (let i = 0; i < p.length; i++) {
                const node = brainNodes[i];
                const show = lit ? lit.has(i) && (active >= 0 || !compact) : node.group === "core" || neighbours[i].length >= minDeg;
                if (!show) continue;
                const [x, y] = pos[i];
                const strong = i === active || node.group === "core";
                ctx.font = `${strong ? "700 " : ""}${strong ? 11 : 10}px ${fontFamily}`;
                const tw = ctx.measureText(node.label).width / 2 + 4;
                const tx = Math.max(tw, Math.min(w - tw, x));
                ctx.strokeStyle = "rgba(5,5,5,0.9)";
                ctx.lineWidth = 3;
                ctx.strokeText(node.label, tx, y + radius(i) + 5);
                ctx.fillStyle = strong ? "#ffffff" : "rgba(245,244,239,0.8)";
                ctx.fillText(node.label, tx, y + radius(i) + 5);
            }
        };

        const frame = () => {
            const aspect = size.current.h ? size.current.w / size.current.h : 1;
            if (alpha.current > 0.02) {
                tick(p, alpha.current, aspect);
                alpha.current *= drag.current.i >= 0 ? 1 : 0.986;
            }
            if (drag.current.i < 0) fit(false);
            draw();
            const v = view.current;
            const settled = alpha.current <= 0.02 && drag.current.i < 0 && Math.abs(v.sx - lastSx) < 0.0005;
            lastSx = v.sx;
            if (settled) {
                running = false;
                return;
            }
            raf.current = requestAnimationFrame(frame);
        };
        let lastSx = 0;

        kickRef.current = () => {
            if (reduce) {
                draw();
                return;
            }
            if (!running) {
                running = true;
                lastSx = 0;
                raf.current = requestAnimationFrame(frame);
            }
        };

        const resize = () => {
            const rect = wrap.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            size.current = { w: rect.width, h: rect.height };
            canvas.width = Math.round(rect.width * dpr);
            canvas.height = Math.round(rect.height * dpr);
            // Paint straight away, then let the animation refine it.
            fit(true);
            draw();
            if (!reduce) {
                alpha.current = Math.max(alpha.current, 0.2);
                kickRef.current();
            }
        };

        // Settle part of the way before the first paint so the opening is calm.
        const rect0 = wrap.getBoundingClientRect();
        const aspect0 = rect0.height ? rect0.width / rect0.height : 1;
        // Most of the layout is solved before the first paint, so it is right even where animation is throttled.
        for (let i = 0; i < 320; i++) {
            tick(p, alpha.current, aspect0);
            alpha.current *= 0.986;
        }
        alpha.current = reduce ? 0 : 0.22;

        const ro = new ResizeObserver(resize);
        ro.observe(wrap);
        resize();

        return () => {
            ro.disconnect();
            cancelAnimationFrame(raf.current);
            running = false;
        };
    }, [compact]);

    const hit = (e: React.PointerEvent) => {
        const rect = canvasRef.current!.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const v = view.current;
        let best = -1;
        let bestD = Infinity;
        pts.current.forEach((q, i) => {
            const x = size.current.w / 2 + (q.x - v.mx) * v.sx;
            const y = size.current.h / 2 + (q.y - v.my) * v.sy;
            const d = Math.hypot(x - px, y - py);
            if (d < radius(i) + 10 && d < bestD) {
                best = i;
                bestD = d;
            }
        });
        return { best, wx: (px - size.current.w / 2) / v.sx + v.mx, wy: (py - size.current.h / 2) / v.sy + v.my };
    };

    const setHoverBoth = (i: number) => {
        if (hoverRef.current === i) return;
        hoverRef.current = i;
        setHover(i);
        kick();
    };

    const onMove = (e: React.PointerEvent) => {
        const { best, wx, wy } = hit(e);
        const d = drag.current;
        if (d.i >= 0) {
            const q = pts.current[d.i];
            if (Math.hypot((q.fx ?? q.x) - wx, (q.fy ?? q.y) - wy) > 3) d.moved = true;
            q.fx = wx;
            q.fy = wy;
            alpha.current = Math.max(alpha.current, 0.3);
            kick();
            return;
        }
        setHoverBoth(best);
    };

    const onDown = (e: React.PointerEvent) => {
        const { best } = hit(e);
        if (best < 0) return;
        drag.current = { i: best, moved: false };
        const q = pts.current[best];
        q.fx = q.x;
        q.fy = q.y;
        try {
            canvasRef.current?.setPointerCapture(e.pointerId);
        } catch {}
        setHoverBoth(best);
    };

    const release = (select: boolean) => {
        const d = drag.current;
        if (d.i < 0) return;
        const q = pts.current[d.i];
        q.fx = undefined;
        q.fy = undefined;
        if (select && !d.moved) {
            setSelected(d.i);
            setGroup(null);
        }
        drag.current = { i: -1, moved: false };
        alpha.current = Math.max(alpha.current, 0.15);
        kick();
    };

    const shown = brainNodes[hover >= 0 ? hover : selected >= 0 ? selected : 0];
    const shownIndex = index.get(shown.id) ?? 0;

    const canvas = (
        <div ref={wrapRef} className={compact ? "h-[320px] md:h-[380px]" : "h-[420px] md:h-[620px]"}>
            <canvas
                ref={canvasRef}
                role="img"
                aria-label="Interactive graph of a company brain: clients, projects, systems, decisions, people, routines and guardrails, all linked."
                className="block w-full h-full font-mono touch-pan-y"
                style={{ cursor: hover >= 0 ? "pointer" : "default" }}
                onPointerMove={onMove}
                onPointerDown={onDown}
                onPointerUp={() => release(true)}
                onPointerCancel={() => release(false)}
                onPointerLeave={() => {
                    if (drag.current.i < 0) setHoverBoth(-1);
                }}
            />
        </div>
    );

    const header = (
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-primary/70" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                company-brain / graph view
            </span>
        </div>
    );

    if (compact) {
        return (
            <div className="border border-white/15 bg-[#050505] text-left">
                {header}
                {canvas}
                <div className="border-t border-white/10 px-4 py-3 min-h-[68px]">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: brainGroups[shown.group].color }}>
                        {brainGroups[shown.group].label}
                    </p>
                    <p className="text-white/75 text-xs leading-relaxed mt-1">
                        <span className="font-bold text-white">{shown.label}.</span> {shown.note}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="border border-white/15 bg-[#050505] text-left text-paper">
            {header}
            <div className="grid lg:grid-cols-[1fr_340px]">
                {canvas}
                <aside className="border-t lg:border-t-0 lg:border-l border-white/10 p-6 flex flex-col" aria-live="polite">
                    <p
                        className="font-mono text-[10px] uppercase tracking-[0.25em]"
                        style={{ color: brainGroups[shown.group].color }}
                    >
                        {brainGroups[shown.group].label}
                    </p>
                    <h3 className="font-display text-4xl tracking-[0.02em] leading-none mt-3">{shown.label}</h3>
                    <p className="text-white/65 text-sm leading-relaxed mt-4">{shown.note}</p>
                    {shown.href && (
                        <Link
                            href={shown.href}
                            className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mt-4 hover:text-white transition-colors"
                        >
                            Read the case study →
                        </Link>
                    )}
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/35 mt-7 mb-3">
                        Linked to
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                        {neighbours[shownIndex].map((i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => {
                                    setSelected(i);
                                    setGroup(null);
                                }}
                                className="font-mono text-[10px] border border-white/15 px-2 py-1 text-white/65 hover:border-primary hover:text-white transition-colors"
                            >
                                {brainNodes[i].label}
                            </button>
                        ))}
                    </div>
                    <div className="mt-auto pt-8">
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/35 mb-3">
                            Show only
                        </p>
                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                            {(Object.keys(brainGroups) as BrainGroup[])
                                .filter((g) => g !== "core")
                                .map((g) => (
                                    <button
                                        key={g}
                                        type="button"
                                        aria-pressed={group === g}
                                        onClick={() => {
                                            setSelected(-1);
                                            setGroup(group === g ? null : g);
                                        }}
                                        className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors ${group === g ? "text-white" : "text-white/50 hover:text-white"}`}
                                    >
                                        <span
                                            className="w-2 h-2 rounded-full"
                                            style={{ background: brainGroups[g].color }}
                                        />
                                        {brainGroups[g].label}
                                    </button>
                                ))}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}
