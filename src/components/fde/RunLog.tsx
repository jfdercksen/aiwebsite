"use client";

import { useEffect, useState } from "react";

type Tone = "dim" | "base" | "accent" | "flag";

// Real lines from a live migration engine's run log (Elevate X deployment).
const LINES: { text: string; tone: Tone }[] = [
    { text: "$ run-sync --resume --log engine/state/sync-run.log", tone: "dim" },
    { text: "[auth] Token acquired. Expires in 3599s.", tone: "dim" },
    { text: "[tree] Folder tree ready. 41 folders in scope.", tone: "base" },
    { text: '[copy] "Inbox" — 37 756 msgs in source', tone: "base" },
    { text: '[copy] "Inbox" — copied: 0  skipped: 37 753  failed: 3', tone: "base" },
    { text: "[flag] 3 items queued for human review", tone: "flag" },
    { text: '[copy] "Inbox/Attorneys" — copied: 81  skipped: 1 653  failed: 0', tone: "base" },
    { text: '[copy] "Inbox/Kantoor" — 24 495 msgs in source', tone: "base" },
    { text: "[progress] 23 500 copied in this run…", tone: "accent" },
    { text: '[copy] "Inbox/Municipality" — 15 877 msgs in source', tone: "base" },
    { text: "[progress] 30 600 copied in this run…", tone: "accent" },
    { text: "[status] every item accounted for. 0 silent losses.", tone: "accent" },
];

const toneClass: Record<Tone, string> = {
    dim: "text-white/30",
    base: "text-white/60",
    accent: "text-primary",
    flag: "text-amber-400/80",
};

export default function RunLog() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (count >= LINES.length) {
            const restart = setTimeout(() => setCount(0), 6000);
            return () => clearTimeout(restart);
        }
        const next = setTimeout(() => setCount((c) => c + 1), count === 0 ? 400 : 550);
        return () => clearTimeout(next);
    }, [count]);

    return (
        <div className="border border-white/15 bg-[#050505] text-left">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-primary/70" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                    sync-run.log — live
                </span>
            </div>
            <div className="p-5 h-[300px] md:h-[340px] overflow-hidden font-mono text-[11px] md:text-xs leading-6">
                {LINES.slice(0, count).map((l, i) => (
                    <div key={i} className={toneClass[l.tone]}>
                        {l.text}
                    </div>
                ))}
                <span className="inline-block w-2 h-4 bg-primary align-middle animate-pulse" />
            </div>
        </div>
    );
}
