"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

function thinSpaced(n: number) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export default function Counter({
    value,
    duration = 1800,
    suffix = "",
}: {
    value: number;
    duration?: number;
    suffix?: string;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    const [n, setN] = useState(0);

    useEffect(() => {
        if (!inView) return;
        let start: number | null = null;
        let raf = 0;
        const step = (t: number) => {
            if (start === null) start = t;
            const p = Math.min(1, (t - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(Math.round(eased * value));
            if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, [inView, value, duration]);

    return (
        <span ref={ref} className="tabular-nums">
            {thinSpaced(n)}
            {suffix}
        </span>
    );
}
