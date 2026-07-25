import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cpu, Check, X } from "lucide-react";
import AuditForm from "@/components/AuditForm";

export const metadata: Metadata = {
    title: "One Workflow. 30 Days. In Production. | Ai Dynamic Advisory",
    description:
        "We embed a forward-deployed AI engineer in your business and take one workflow from mess to measured production system in 30 days. It starts with a 10-minute audit call.",
};

const checkpoints = [
    {
        day: "DAY 0",
        title: "The 10-minute audit call",
        body: "You tell us which workflow costs the most time or money. We trace it with you — who touches it, what systems it crosses, what a failure costs. Then we pick the target and scope the engagement.",
        artifact: "Audit one-pager: the workflow, the manual cost, the deployment plan",
    },
    {
        day: "DAY 7",
        title: "Working agent",
        body: "A working agent runs your actual workflow on your actual data — not a demo dataset. You watch it process real items end to end and see exactly where it's strong and where it isn't yet.",
        artifact: "Live run on real data + run log you can read line by line",
    },
    {
        day: "DAY 14",
        title: "Recoverable system",
        body: "The agent becomes a system: retries, failure handling, resumability, and human checkpoints at the steps that need judgement. When something goes wrong, it's flagged and queued — never silently dropped.",
        artifact: "Failure-handling map + human-in-the-loop checkpoints",
    },
    {
        day: "DAY 21",
        title: "Evaluated system",
        body: "We run the eval suite: pass rates against real cases, failure categories, cost per run. This is the step almost everyone skips — and the reason most AI pilots never earn trust.",
        artifact: "Eval report: pass rate, failure categories, cost per run",
    },
    {
        day: "DAY 30",
        title: "Production deployment",
        body: "The system goes live inside your stack with logging, monitoring and a rollback plan. Your team is trained on the checkpoints. You hold the evidence pack that proves what it does.",
        artifact: "Production system + evidence pack + expansion roadmap",
    },
];

const evidence = [
    "The running system, deployed in your environment",
    "Run logs — every item processed, skipped or flagged, accounted for",
    "Eval report with pass rates and failure categories",
    "Cost per run, measured — not estimated",
    "Rollback plan and human-override controls",
    "Roadmap for the next workflow, priced against proven ROI",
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
        <div className="bg-black text-white">
            {/* Minimal top bar — no nav, this is a funnel */}
            <header className="px-6 py-5 border-b border-white/5 flex justify-between items-center max-w-6xl mx-auto w-full">
                <Link href="/" className="flex items-center gap-2">
                    <Cpu className="w-6 h-6 text-primary" />
                    <span className="font-bold tracking-tight uppercase text-sm">
                        Ai Dynamic <span className="text-primary italic">Advisory</span>
                    </span>
                </Link>
                <a
                    href="#book"
                    className="bg-primary text-black font-bold rounded-full px-5 py-2 text-sm hover:shadow-[0_0_20px_rgba(255,77,0,0.5)] transition-all"
                >
                    Book the 10-Min Call
                </a>
            </header>

            {/* Hero */}
            <section className="bg-gradient-hero px-6 pt-24 pb-20">
                <div className="max-w-4xl mx-auto text-center">
                    <p className="font-mono text-primary text-xs uppercase tracking-[0.3em] mb-6">
                        FDE-as-a-Service // 30-Day Deployment
                    </p>
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
                        One workflow.
                        <br />
                        Thirty days.
                        <br />
                        <span className="text-gradient">In production.</span>
                    </h1>
                    <p className="text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Every company can now buy intelligence. The advantage is where, how and why
                        it&apos;s deployed. We embed a forward-deployed AI engineer in your business
                        and take one workflow from mess to measured production system — in 30 days.
                    </p>
                    <a
                        href="#book"
                        className="inline-flex bg-primary text-black font-bold rounded-xl px-8 py-4 items-center gap-2 hover:shadow-[0_0_25px_rgba(255,77,0,0.5)] transition-all"
                    >
                        Book a 10-Minute Audit Call
                        <ArrowRight className="w-5 h-5" />
                    </a>
                </div>
            </section>

            {/* Thesis */}
            <section className="px-6 py-20 border-t border-white/5">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold mb-8">
                        You don&apos;t need another AI strategy.
                        <br />
                        <span className="text-gradient">You need one workflow in production.</span>
                    </h2>
                    <div className="space-y-5 text-white/60 text-lg leading-relaxed">
                        <p>
                            Somewhere in your business there is a process chain that eats hours every
                            day: an invoice that gets typed into three systems, a lead that waits for
                            a human to reply, a mailbox that someone reconciles by hand.
                        </p>
                        <p>
                            Everyone tells you AI can fix it. Almost nobody will stand in your
                            operation, trace the workflow end to end, build the system into your
                            stack, and stay accountable until the run logs prove it works.
                        </p>
                        <p className="text-white font-bold">
                            That is the job we do. It has a name — forward-deployed engineering — and
                            a fixed shape: audit, build, evaluate, deploy. In 30 days.
                        </p>
                    </div>
                </div>
            </section>

            {/* Checkpoints */}
            <section className="px-6 py-20 border-t border-white/5">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                        The 30-day deployment, checkpoint by checkpoint
                    </h2>
                    <p className="text-white/50 text-center mb-16 max-w-2xl mx-auto">
                        Every checkpoint produces an artifact you can hold us to. No vibes, no
                        vapourware — evidence at every step.
                    </p>
                    <div className="space-y-6">
                        {checkpoints.map((c) => (
                            <div key={c.day} className="glass rounded-2xl p-8 md:p-10">
                                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 mb-4">
                                    <span className="font-mono text-primary text-sm tracking-widest shrink-0 w-20">
                                        {c.day}
                                    </span>
                                    <h3 className="text-2xl font-bold">{c.title}</h3>
                                </div>
                                <p className="text-white/60 leading-relaxed md:pl-26 mb-4">{c.body}</p>
                                <p className="font-mono text-xs text-primary/80 uppercase tracking-wider md:pl-26">
                                    Artifact → {c.artifact}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Evidence pack */}
            <section className="px-6 py-20 border-t border-white/5">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
                        What you hold on <span className="text-gradient">day 30</span>
                    </h2>
                    <ul className="space-y-4">
                        {evidence.map((e) => (
                            <li key={e} className="flex items-start gap-4 text-white/70 text-lg">
                                <Check className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                                {e}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Proof */}
            <section className="px-6 py-20 border-t border-white/5">
                <div className="max-w-4xl mx-auto glass rounded-2xl p-10 md:p-12">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-6">
                        From a live deployment
                    </p>
                    <p className="text-2xl md:text-3xl font-bold leading-snug mb-6">
                        117 000+ mailbox items migrated by an autonomous engine — every copied,
                        skipped and failed item accounted for in the run logs.
                    </p>
                    <p className="text-white/50 leading-relaxed">
                        Built for a professional services firm with zero tolerance for silent data
                        loss. The engine is resumable, logs per folder, and flags every failure for
                        human review. This is the standard your workflow gets held to.
                    </p>
                </div>
            </section>

            {/* Fit */}
            <section className="px-6 py-20 border-t border-white/5">
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                    <div className="rounded-2xl border border-primary/40 bg-primary/5 p-8">
                        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-6">
                            This is for you if
                        </h3>
                        <ul className="space-y-4">
                            {forYou.map((f) => (
                                <li key={f} className="flex items-start gap-3 text-white/80">
                                    <Check className="w-5 h-5 text-primary shrink-0 mt-1" />
                                    {f}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="rounded-2xl border border-white/10 p-8">
                        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white/40 mb-6">
                            This is not for you if
                        </h3>
                        <ul className="space-y-4">
                            {notForYou.map((f) => (
                                <li key={f} className="flex items-start gap-3 text-white/50">
                                    <X className="w-5 h-5 text-white/30 shrink-0 mt-1" />
                                    {f}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Book */}
            <section id="book" className="px-6 py-24 border-t border-white/5 bg-gradient-hero">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        The ask: <span className="text-gradient">10 minutes</span>
                    </h2>
                    <p className="text-white/60 mb-12 max-w-xl mx-auto">
                        Worst case, you leave with a free audit one-pager naming your highest-ROI AI
                        workflow. Best case, that workflow is in production 30 days later.
                    </p>
                    <AuditForm />
                </div>
            </section>

            <footer className="px-6 py-10 border-t border-white/5 text-center text-white/30 text-xs">
                © 2026 Ai Dynamic Advisory. All rights reserved. ·{" "}
                <Link href="/" className="hover:text-primary transition-colors">
                    aidynamicadvisory main site
                </Link>
            </footer>
        </div>
    );
}
