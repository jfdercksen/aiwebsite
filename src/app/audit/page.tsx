import type { Metadata } from "next";
import Link from "next/link";
import AuditForm from "@/components/AuditForm";
import RunLog from "@/components/fde/RunLog";
import Counter from "@/components/fde/Counter";
import Reveal from "@/components/fde/Reveal";

export const metadata: Metadata = {
    title: "The 30-Day AI Deployment: One Workflow, In Production",
    description:
        "We embed a forward deployed AI engineer in your business and take one workflow to a measured production system in 30 days. Starts with a free 10-minute call.",
    alternates: { canonical: "/audit" },
};

const checkpoints = [
    {
        day: "00",
        title: "The 10-minute audit call",
        body: "You tell us which workflow costs the most time or money. We trace it with you, who touches it, what systems it crosses, what a failure costs. Then we pick the target and scope the engagement.",
        artifact: "AUDIT ONE-PAGER",
    },
    {
        day: "07",
        title: "Working agent",
        body: "A working agent runs your actual workflow on your actual data, not a demo dataset. You watch it process real items end to end and see exactly where it's strong and where it isn't yet.",
        artifact: "LIVE RUN + READABLE RUN LOG",
    },
    {
        day: "14",
        title: "Recoverable system",
        body: "The agent becomes a system: retries, failure handling, resumability, and human checkpoints at the steps that need judgement. When something goes wrong, it's flagged and queued, never silently dropped.",
        artifact: "FAILURE MAP + HUMAN CHECKPOINTS",
    },
    {
        day: "21",
        title: "Evaluated system",
        body: "We run the eval suite: pass rates against real cases, failure categories, cost per run. This is the step almost everyone skips, and the reason most AI pilots never earn trust.",
        artifact: "EVAL REPORT",
    },
    {
        day: "30",
        title: "Production deployment",
        body: "The system goes live inside your stack with logging, monitoring and a rollback plan. Your team is trained on the checkpoints. You hold the evidence pack that proves what it does.",
        artifact: "PRODUCTION SYSTEM + EVIDENCE PACK",
    },
];

const evidence = [
    "The running system, deployed in your environment",
    "Run logs, every item processed, skipped or flagged, accounted for",
    "Eval report with pass rates and failure categories",
    "Cost per run, measured, not estimated",
    "Rollback plan and human-override controls",
    "Roadmap for the next workflow, priced against proven ROI",
];

const proof = [
    {
        stat: <Counter value={117423} />,
        label: "mailbox items migrated for a legal archive, every one accounted for",
    },
    {
        stat: <Counter value={4117} />,
        label: "regulatory alerts parsed and mapped to primary sources, zero failures",
    },
    {
        stat: "19",
        label: "AI skills running a production marketing operation, quotes to ad reports",
    },
    {
        stat: "12",
        label: "compliance & billing automation domains on one multi-tenant engine",
    },
];

const forYou = [
    "Medium and enterprise businesses with document- and communication-heavy operations",
    "Finance, admin, sales, customer ops or compliance chains run on copy-paste and tribal knowledge",
    "Leadership that wants production evidence, not another AI strategy deck",
];

const notForYou = [
    "You want a chatbot widget on your website",
    "You want a slide deck about AI readiness",
    "You want to train your team to build this themselves",
];

export default function AuditFunnelPage() {
    return (
        <div className="bg-paper text-ink">
            {/* Minimal top bar, no nav, this is a funnel */}
            <header className="border-b border-ink/15">
                <div className="px-6 py-4 flex justify-between items-center max-w-7xl mx-auto">
                    <Link href="/" className="flex items-baseline gap-3">
                        <span className="font-display text-2xl tracking-[0.06em]">
                            AI DYNAMIC <span className="text-primary">ADVISORY</span>
                        </span>
                    </Link>
                    <a
                        href="#book"
                        className="bg-primary text-white font-mono font-bold text-xs uppercase tracking-widest px-5 py-2.5 hover:bg-ink transition-colors"
                    >
                        Book the 10-Min Call
                    </a>
                </div>
            </header>

            {/* Hero */}
            <section className="relative blueprint-light px-6 pt-20 md:pt-28 pb-20">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
                    <div>
                        <p className="font-mono text-primary text-[11px] uppercase tracking-[0.35em] mb-8">
                            FDE-as-a-Service // 30-Day Deployment
                        </p>
                        <h1 className="font-display leading-[0.92] tracking-[0.01em] text-[clamp(3.8rem,9vw,8rem)]">
                            One workflow.
                            <br />
                            Thirty days.
                            <br />
                            <span className="text-primary">In production.</span>
                        </h1>
                        <p className="text-ink/60 text-lg max-w-xl mt-8 mb-10 leading-relaxed">
                            Every company can now buy intelligence. The advantage is where, how and
                            why it&apos;s deployed. We embed a forward-deployed AI engineer in your
                            business and take one workflow from mess to measured production
                            system, in 30 days.
                        </p>
                        <a
                            href="#book"
                            className="inline-block bg-primary text-white font-mono font-bold text-sm uppercase tracking-widest px-8 py-4 hover:bg-ink transition-colors"
                        >
                            Book a 10-Minute Audit Call
                        </a>
                    </div>
                    <Reveal delay={0.2}>
                        <RunLog />
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/40 mt-3 text-right">
                            Actual run log, live client deployment
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* Thesis */}
            <section className="px-6 py-24 border-t border-ink/10">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-14">
                    <Reveal>
                        <h2 className="font-display text-5xl md:text-6xl leading-[0.95] tracking-[0.02em]">
                            You don&apos;t need
                            <br />
                            another AI strategy<span className="text-primary">.</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="space-y-6 text-ink/65 text-lg leading-relaxed">
                            <p>
                                Somewhere in your business there is a process chain that eats hours
                                every day: an invoice that gets typed into three systems, a lead
                                that waits for a human to reply, a mailbox someone reconciles by
                                hand.
                            </p>
                            <p>
                                Everyone tells you AI can fix it. Almost nobody will stand in your
                                operation, trace the workflow end to end, build the system into your
                                stack, and stay accountable until the run logs prove it works.
                            </p>
                            <p className="text-ink font-bold">
                                That is the job we do. It has a name, forward-deployed
                                engineering, and a fixed shape: audit, build, evaluate, deploy. In
                                30 days.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Checkpoints */}
            <section className="px-6 py-24 border-t border-ink/10">
                <div className="max-w-5xl mx-auto">
                    <div className="flex items-baseline gap-4 border-b border-ink/20 pb-5 mb-4">
                        <span className="font-mono text-primary text-xs tracking-widest">01 /</span>
                        <h2 className="font-display text-4xl md:text-5xl tracking-[0.03em] leading-none">
                            The 30 days, checkpoint by checkpoint
                        </h2>
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/45 mb-14">
                        Every checkpoint produces an artifact you can hold us to
                    </p>
                    {checkpoints.map((c, i) => (
                        <Reveal key={c.day} delay={i * 0.04}>
                            <div className="group grid md:grid-cols-[140px_1fr] gap-4 md:gap-10 py-10 border-b border-ink/10 hover:bg-ink/[0.03] transition-colors md:px-4 md:-mx-4">
                                <div className="leading-none">
                                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 block mb-2">
                                        Day
                                    </span>
                                    <span className="font-display text-7xl text-ink/20 group-hover:text-primary transition-colors">
                                        {c.day}
                                    </span>
                                </div>
                                <div className="max-w-2xl">
                                    <h3 className="text-2xl font-bold mb-3">{c.title}</h3>
                                    <p className="text-ink/60 leading-relaxed mb-5">{c.body}</p>
                                    <span className="inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-primary border border-primary/50 px-3 py-2">
                                        → {c.artifact}
                                    </span>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* Day 30 + proof */}
            <section className="px-6 py-24 border-t border-ink/10">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14">
                    <Reveal>
                        <div className="flex items-baseline gap-4 border-b border-ink/20 pb-5 mb-10">
                            <span className="font-mono text-primary text-xs tracking-widest">02 /</span>
                            <h2 className="font-display text-4xl tracking-[0.03em] leading-none">
                                What you hold on day 30
                            </h2>
                        </div>
                        <ul className="space-y-4 font-mono text-sm text-ink/65">
                            {evidence.map((e) => (
                                <li key={e}>
                                    <span className="text-primary mr-3">→</span>
                                    {e}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="flex items-baseline gap-4 border-b border-ink/20 pb-5 mb-10">
                            <span className="font-mono text-primary text-xs tracking-widest">03 /</span>
                            <h2 className="font-display text-4xl tracking-[0.03em] leading-none">
                                Already in production
                            </h2>
                        </div>
                        <div className="border-t border-ink/15">
                            {proof.map((p, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-8 py-6 border-b border-ink/10"
                                >
                                    <span className="font-display text-5xl text-ink min-w-32">
                                        {p.stat}
                                    </span>
                                    <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink/55 leading-relaxed">
                                        {p.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Fit */}
            <section className="px-6 py-24 border-t border-ink/10">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 border-t border-l border-ink/15">
                    <div className="border-b border-r border-ink/15 p-10 bg-white">
                        <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary mb-8">
                            This is for you if
                        </h3>
                        <ul className="space-y-5 text-ink/80">
                            {forYou.map((f) => (
                                <li key={f} className="flex gap-4">
                                    <span className="font-mono text-primary shrink-0">→</span>
                                    {f}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="border-b border-r border-ink/15 p-10">
                        <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-8">
                            This is not for you if
                        </h3>
                        <ul className="space-y-5 text-ink/50">
                            {notForYou.map((f) => (
                                <li key={f} className="flex gap-4">
                                    <span className="font-mono text-ink/35 shrink-0">✕</span>
                                    {f}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Book */}
            <section id="book" className="px-6 py-28 border-t border-ink/10 blueprint-light">
                <div className="max-w-3xl mx-auto text-center">
                    <p className="font-mono text-primary text-[11px] uppercase tracking-[0.35em] mb-6">
                        The Ask
                    </p>
                    <h2 className="font-display text-7xl md:text-8xl leading-[0.9] tracking-[0.02em] mb-6">
                        Ten minutes<span className="text-primary">.</span>
                    </h2>
                    <p className="text-ink/60 mb-12 max-w-xl mx-auto leading-relaxed">
                        Worst case, you leave with a free audit one-pager naming your highest-ROI
                        AI workflow. Best case, that workflow is in production 30 days later.
                    </p>
                    <AuditForm />
                </div>
            </section>

            <footer className="px-6 py-8 border-t border-ink/10 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">
                © 2026 Ai Dynamic Advisory ·{" "}
                <Link href="/" className="hover:text-primary transition-colors">
                    Main site
                </Link>
            </footer>
        </div>
    );
}
