import Link from "next/link";
import AuditForm from "@/components/AuditForm";
import RunLog from "@/components/fde/RunLog";
import Counter from "@/components/fde/Counter";
import Reveal from "@/components/fde/Reveal";
import SectionHead from "@/components/fde/SectionHead";

const ledger = [
    {
        label: "Who builds it",
        consultancy: "Your team, later, from a deck",
        fde: "An embedded engineer, now",
    },
    {
        label: "Where it runs",
        consultancy: "Slide 47",
        fde: "Your production stack",
    },
    {
        label: "Failure handling",
        consultancy: "Not their problem",
        fde: "Designed before anything is built",
    },
    {
        label: "Progress metric",
        consultancy: "Billable hours",
        fde: "Eval pass rate · cost per run",
    },
    {
        label: "What you hold at the end",
        consultancy: "A recommendation",
        fde: "A running system + evidence pack",
    },
];

const method = [
    {
        index: "01",
        title: "AI Opportunity Audit",
        body: "It starts with a 10-minute call. We map your workflows, cost the manual effort, and pick the single highest-ROI target. Not ten vague ideas — one workflow worth automating.",
        artifact: "AUDIT ONE-PAGER",
    },
    {
        index: "02",
        title: "Process Architecture & Redesign",
        body: "We design the AI-native version of the workflow and define the evals, failure handling and human checkpoints before anything is built. If it can't be measured, it doesn't ship.",
        artifact: "BLUEPRINT + EVAL SUITE",
    },
    {
        index: "03",
        title: "Production Deployment",
        body: "The system goes live inside your existing stack — run logs, human-in-the-loop controls, rollback plan. Not a demo. Not a pilot. A system your team trusts.",
        artifact: "RUNNING SYSTEM + EVIDENCE PACK",
    },
    {
        index: "04",
        title: "Ongoing Optimization",
        body: "We monitor eval pass rates and cost per run in production, tighten the system, and move to the next workflow. Compounding, not one-off.",
        artifact: "MONTHLY EVIDENCE REPORT",
    },
];

const deployments = [
    {
        sector: "Professional Services",
        title: "117 000+ mailbox items migrated by an autonomous engine",
        body: "Decades of email moved with zero tolerance for silent data loss. A resumable sync engine with per-folder run logs and failure tracking: every copied, skipped and failed item is accounted for, and failures are flagged for human review — never buried.",
        stat: <Counter value={117423} />,
        statLabel: "items migrated, fully logged",
    },
    {
        sector: "Marketing Operations",
        title: "An agent-run marketing back office",
        body: "AI agents that draft content, maintain the CRM, and deliver daily advertising performance reports straight to the team's Telegram — the reporting nobody used to have time to compile, every morning.",
        stat: "DAILY",
        statLabel: "automated reporting, zero manual pulls",
    },
    {
        sector: "Automotive Retail",
        title: "Lead response that never sleeps",
        body: "The path from incoming lead to CRM to follow-up, automated end to end — enquiries answered in minutes around the clock instead of waiting for the next free salesperson.",
        stat: "24/7",
        statLabel: "lead capture and follow-up",
    },
];

const domains = [
    {
        code: "D-01",
        title: "Finance & Admin Operations",
        body: "Invoice processing · reconciliations · reporting packs · month-end chains",
    },
    {
        code: "D-02",
        title: "Sales & Revenue Operations",
        body: "Lead response · CRM hygiene · follow-up sequences · pipeline reporting",
    },
    {
        code: "D-03",
        title: "Customer Ops & Communications",
        body: "Email and WhatsApp triage · query resolution · status updates at scale",
    },
    {
        code: "D-04",
        title: "Compliance & Document Handling",
        body: "Data migration · filing · audit trails · document-heavy back office chains",
    },
];

const faqs = [
    {
        q: "What actually happens on the 10-minute call?",
        a: "You tell us which workflow eats the most time or money. We ask pointed questions about volume, systems and failure cost. Within a day you get a one-page audit: what we'd automate first, roughly what it saves, and how we'd prove it works. No slideware, no obligation.",
    },
    {
        q: "How is this different from hiring an AI consultancy?",
        a: "Consultancies hand you recommendations; your team still has to build them. We embed a forward-deployed engineer who ships the system into production and is measured on run logs and eval pass rates — evidence, not advice.",
    },
    {
        q: "Will this work with our existing systems?",
        a: "That's the point of forward deployment. We build into the tools you already run — email, ERP, CRM, accounting, WhatsApp, internal databases — rather than asking you to migrate to something new.",
    },
    {
        q: "What about our data and POPIA?",
        a: "Systems run in your environment under your access controls. Every action is logged, human checkpoints gate sensitive steps, and nothing leaves your stack without being part of the agreed design.",
    },
    {
        q: "How fast do we see something working?",
        a: "A working agent on your real workflow inside the first week of an engagement; an evaluated, production-deployed system in 30 days. See the 30-day deployment page for the checkpoint-by-checkpoint breakdown.",
    },
    {
        q: "What does it cost?",
        a: "Engagements are scoped after the audit, priced against the manual cost of the workflow we're replacing. The audit call and one-pager are free — deliberately: we'd rather show you the ROI than assert it.",
    },
];

export default function HomePage() {
    return (
        <div className="bg-black text-paper">
            {/* ── Hero ─────────────────────────────────────────────── */}
            <section className="relative blueprint blueprint-fade px-6 pt-36 md:pt-44 pb-16">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
                    <div>
                        <p className="font-mono text-primary text-[11px] uppercase tracking-[0.35em] mb-8">
                            Forward-Deployed AI Engineering — ZA
                        </p>
                        <h1 className="font-display leading-[0.92] tracking-[0.01em] text-[clamp(3.8rem,8.5vw,7.5rem)]">
                            Every business
                            <br />
                            can buy AI.
                            <br />
                            <span className="text-primary">The edge is how</span>
                            <br />
                            <span className="text-primary">you deploy it.</span>
                        </h1>
                        <p className="text-white/55 text-lg max-w-xl mt-8 mb-10 leading-relaxed">
                            We embed forward-deployed engineers in medium and enterprise
                            businesses — taking one messy, expensive workflow at a time from audit
                            to trusted production system, with the run logs to prove it.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="#book"
                                className="bg-primary text-black font-mono font-bold text-sm uppercase tracking-widest px-8 py-4 text-center hover:bg-secondary transition-colors"
                            >
                                Book a 10-Minute Audit Call
                            </Link>
                            <Link
                                href="/audit"
                                className="border border-white/25 font-mono text-sm uppercase tracking-widest px-8 py-4 text-center text-white/70 hover:border-primary hover:text-primary transition-colors"
                            >
                                The 30-Day Deployment ↗
                            </Link>
                        </div>
                    </div>
                    <Reveal delay={0.2}>
                        <RunLog />
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/30 mt-3 text-right">
                            Actual run log — live client deployment
                        </p>
                    </Reveal>
                </div>

                {/* Stat strip */}
                <div className="max-w-7xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 border-y border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15">
                    <div className="py-8 px-6">
                        <div className="font-display text-5xl md:text-6xl text-paper">
                            <Counter value={117423} />
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 mt-2">
                            items migrated &amp; logged
                        </div>
                    </div>
                    <div className="py-8 px-6">
                        <div className="font-display text-5xl md:text-6xl text-paper">4</div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 mt-2">
                            failures caught &amp; flagged for review
                        </div>
                    </div>
                    <div className="py-8 px-6">
                        <div className="font-display text-5xl md:text-6xl text-primary">0</div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 mt-2">
                            silent data losses
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 01 The gap ───────────────────────────────────────── */}
            <section id="why" className="px-6 py-28">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="01" title="The Gap" note="Consultancy vs forward deployment" />
                    <div className="grid lg:grid-cols-[1fr_1.4fr] gap-14">
                        <Reveal>
                            <h3 className="font-display text-5xl md:text-6xl leading-[0.95] tracking-[0.02em] lg:sticky lg:top-32">
                                Most AI projects
                                <br />
                                die as pilots.
                                <br />
                                <span className="text-primary">Ours ship.</span>
                            </h3>
                            <p className="text-white/50 mt-6 max-w-md leading-relaxed lg:sticky lg:top-96">
                                The gap in the market isn&apos;t intelligence — it&apos;s deployment.
                                Someone has to hold both the business context and the technical
                                judgement, and stay until the system is trusted in production.
                            </p>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <div className="border-t border-white/15">
                                <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 py-4 border-b border-white/15 font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">
                                    <span />
                                    <span>AI consultancy</span>
                                    <span className="text-primary">FDE — us</span>
                                </div>
                                {ledger.map((row) => (
                                    <div
                                        key={row.label}
                                        className="grid grid-cols-[1fr_1fr_1fr] gap-4 py-5 border-b border-white/10 text-sm"
                                    >
                                        <span className="font-mono text-[11px] uppercase tracking-wider text-white/40 pt-0.5">
                                            {row.label}
                                        </span>
                                        <span className="text-white/45">{row.consultancy}</span>
                                        <span className="text-paper">{row.fde}</span>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ── 02 The method ────────────────────────────────────── */}
            <section id="process" className="px-6 py-28">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="02" title="The Method" note="Audit → Architect → Deploy → Optimize" />
                    <div>
                        {method.map((m, i) => (
                            <Reveal key={m.index} delay={i * 0.05}>
                                <div className="group grid md:grid-cols-[110px_1.2fr_auto] gap-6 md:gap-10 py-10 border-b border-white/10 items-start hover:bg-white/[0.02] transition-colors md:px-4 md:-mx-4">
                                    <span className="font-display text-6xl md:text-7xl text-white/15 group-hover:text-primary/60 transition-colors leading-none">
                                        {m.index}
                                    </span>
                                    <div className="max-w-2xl">
                                        <h3 className="text-2xl font-bold mb-3">{m.title}</h3>
                                        <p className="text-white/55 leading-relaxed">{m.body}</p>
                                    </div>
                                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary border border-primary/40 px-3 py-2 self-start md:justify-self-end whitespace-nowrap">
                                        → {m.artifact}
                                    </span>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 03 The evidence ──────────────────────────────────── */}
            <section className="px-6 py-28">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="03" title="The Evidence" note="What you hold, not what you're told" />
                    <div className="grid lg:grid-cols-2 gap-14 items-center">
                        <Reveal>
                            <p className="text-2xl md:text-3xl font-bold leading-snug mb-8 max-w-lg">
                                We don&apos;t ask you to trust AI.
                                <br />
                                We hand you the numbers that make trust unnecessary.
                            </p>
                            <ul className="space-y-4 font-mono text-sm text-white/60">
                                <li><span className="text-primary mr-3">→</span>Run logs: every item processed, skipped or flagged</li>
                                <li><span className="text-primary mr-3">→</span>Eval pass rates against your real cases</li>
                                <li><span className="text-primary mr-3">→</span>Failure categories, mapped and handled</li>
                                <li><span className="text-primary mr-3">→</span>Cost per run — measured, not estimated</li>
                                <li><span className="text-primary mr-3">→</span>Rollback plan and human-override controls</li>
                            </ul>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <div className="border border-white/15 bg-[#050505]">
                                <div className="flex justify-between items-center border-b border-white/10 px-5 py-3">
                                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                                        Eval report — week 3
                                    </span>
                                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                                        Specimen
                                    </span>
                                </div>
                                <div className="p-5 font-mono text-sm">
                                    {[
                                        ["Cases run", "412"],
                                        ["Pass rate", "94.2%"],
                                        ["Failure categories", "3 — all mapped"],
                                        ["Cost per run", "R 1.84"],
                                        ["Human overrides", "11  (2.7%)"],
                                        ["Silent failures", "0"],
                                    ].map(([k, v]) => (
                                        <div
                                            key={k}
                                            className="flex justify-between py-3 border-b border-white/[0.07] last:border-0"
                                        >
                                            <span className="text-white/40">{k}</span>
                                            <span className={k === "Silent failures" ? "text-primary" : "text-paper"}>
                                                {v}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/30 mt-3">
                                Specimen format — every engagement ships one with real numbers
                            </p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ── 04 Deployments ───────────────────────────────────── */}
            <section id="results" className="px-6 py-28">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="04" title="Deployments" note="Logged in production" />
                    {deployments.map((d, i) => (
                        <Reveal key={d.title} delay={i * 0.05}>
                            <div className="grid md:grid-cols-[1fr_auto] gap-8 py-12 border-b border-white/10 items-center">
                                <div>
                                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary mb-4">
                                        {d.sector}
                                    </p>
                                    <h3 className="font-display text-3xl md:text-4xl tracking-[0.02em] mb-4">
                                        {d.title}
                                    </h3>
                                    <p className="text-white/55 leading-relaxed max-w-3xl">{d.body}</p>
                                </div>
                                <div className="md:text-right md:pl-10 md:border-l border-white/10 md:min-w-56">
                                    <div className="font-display text-6xl md:text-7xl text-primary leading-none">
                                        {d.stat}
                                    </div>
                                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 mt-3">
                                        {d.statLabel}
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* ── 05 Domains ───────────────────────────────────────── */}
            <section className="px-6 py-28">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="05" title="Where We Deploy" note="Process chains, not chat widgets" />
                    <div className="grid md:grid-cols-2 border-t border-l border-white/10">
                        {domains.map((d) => (
                            <div
                                key={d.code}
                                className="border-b border-r border-white/10 p-10 hover:bg-white/[0.02] transition-colors"
                            >
                                <span className="font-mono text-[10px] text-primary tracking-[0.25em]">
                                    {d.code}
                                </span>
                                <h3 className="text-xl font-bold mt-4 mb-3">{d.title}</h3>
                                <p className="font-mono text-xs text-white/45 leading-relaxed">{d.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 06 FAQ ───────────────────────────────────────────── */}
            <section id="faq" className="px-6 py-28">
                <div className="max-w-4xl mx-auto">
                    <SectionHead index="06" title="Questions" />
                    {faqs.map((f) => (
                        <details key={f.q} className="ledger group border-b border-white/10">
                            <summary className="cursor-pointer list-none flex justify-between items-center gap-6 py-6 text-lg font-bold hover:text-primary transition-colors">
                                {f.q}
                                <span className="font-mono text-primary text-xl group-open:rotate-45 transition-transform shrink-0">
                                    +
                                </span>
                            </summary>
                            <p className="text-white/55 leading-relaxed pb-8 max-w-3xl">{f.a}</p>
                        </details>
                    ))}
                </div>
            </section>

            {/* ── 07 The call ──────────────────────────────────────── */}
            <section id="book" className="px-6 py-28 blueprint">
                <div className="max-w-3xl mx-auto text-center">
                    <p className="font-mono text-primary text-[11px] uppercase tracking-[0.35em] mb-6">
                        07 / The Ask
                    </p>
                    <h2 className="font-display text-7xl md:text-8xl leading-[0.9] tracking-[0.02em] mb-6">
                        Ten minutes<span className="text-primary">.</span>
                    </h2>
                    <p className="text-white/55 mb-12 max-w-xl mx-auto leading-relaxed">
                        One call. We identify your highest-ROI workflow, you get the audit
                        one-pager — whether or not we ever work together.
                    </p>
                    <AuditForm />
                </div>
            </section>
        </div>
    );
}
