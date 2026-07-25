import Link from "next/link";
import {
    ArrowRight,
    Search,
    DraftingCompass,
    Rocket,
    RefreshCcw,
    TrendingDown,
    Zap,
    Users,
    Landmark,
    Briefcase,
    MessagesSquare,
    FileCheck2,
} from "lucide-react";
import AuditForm from "@/components/AuditForm";

const process = [
    {
        icon: Search,
        step: "01",
        title: "AI Opportunity Audit",
        body: "It starts with a 10-minute call. We map your workflows, cost the manual effort, and pick the single highest-ROI target — not ten vague ideas, one workflow worth automating.",
        artifact: "Audit one-pager",
    },
    {
        icon: DraftingCompass,
        step: "02",
        title: "Process Architecture & Redesign",
        body: "We design the AI-native version of the workflow and define the evals, failure handling and human checkpoints before anything is built. If it can't be measured, it doesn't ship.",
        artifact: "Process blueprint + eval suite",
    },
    {
        icon: Rocket,
        step: "03",
        title: "Production Deployment",
        body: "The system goes live inside your existing stack — with run logs, human-in-the-loop controls and a rollback plan. Not a demo. Not a pilot. A system your team trusts.",
        artifact: "Running system + evidence pack",
    },
    {
        icon: RefreshCcw,
        step: "04",
        title: "Ongoing Optimization",
        body: "We monitor eval pass rates and cost per run in production, tighten the system, and move to the next workflow. Compounding, not one-off.",
        artifact: "Monthly evidence report",
    },
];

const benefits = [
    {
        icon: TrendingDown,
        title: "Cut operational overhead",
        body: "Entire process chains — not single tasks — run without manual effort, so headcount goes to judgement work instead of repetition.",
    },
    {
        icon: Zap,
        title: "Execute in minutes, not days",
        body: "Work that queued behind people now moves the moment it arrives: triaged, processed, logged and escalated only when it should be.",
    },
    {
        icon: Users,
        title: "Scale without hiring",
        body: "Volume growth stops meaning headcount growth. The systems absorb the load; your team keeps the oversight.",
    },
];

const domains = [
    {
        icon: Landmark,
        title: "Finance & Admin Operations",
        body: "Invoice processing, reconciliations, reporting packs, month-end chains.",
    },
    {
        icon: Briefcase,
        title: "Sales & Revenue Operations",
        body: "Lead response, CRM hygiene, follow-up sequences, pipeline reporting.",
    },
    {
        icon: MessagesSquare,
        title: "Customer Ops & Communications",
        body: "Email and WhatsApp triage, query resolution, status updates at scale.",
    },
    {
        icon: FileCheck2,
        title: "Compliance & Document Handling",
        body: "Data migration, filing, audit trails, document-heavy back office chains.",
    },
];

const caseStudies = [
    {
        sector: "Professional Services",
        title: "117 000+ mailbox items migrated by an autonomous engine",
        body: "A firm needed decades of email — over a hundred thousand items across dozens of folders — migrated with zero tolerance for silent data loss. We deployed a resumable sync engine with per-folder run logs and failure tracking. Every skipped, copied and failed item is accounted for; failures are flagged for human review, not buried.",
        stat: "117k+",
        statLabel: "items migrated, fully logged",
    },
    {
        sector: "Marketing Operations",
        title: "An agent-run marketing back office",
        body: "For a marketing operations platform we built AI agents that draft content, maintain the CRM, and deliver daily advertising performance reports straight to the team's Telegram — the reporting nobody used to have time to compile, every morning.",
        stat: "Daily",
        statLabel: "automated reporting, zero manual pulls",
    },
    {
        sector: "Automotive Retail",
        title: "Lead response that never sleeps",
        body: "For a dealership operation we automated the path from incoming lead to CRM to follow-up, so enquiries get a response in minutes around the clock instead of waiting for the next free salesperson.",
        stat: "24/7",
        statLabel: "lead capture and follow-up",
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
        a: "Engagements are scoped after the audit, priced against the manual cost of the workflow we're replacing. The audit call and one-pager are free — that's deliberate: we'd rather show you the ROI than assert it.",
    },
];

export default function HomePage() {
    return (
        <div className="bg-black text-white">
            {/* Hero */}
            <section className="bg-gradient-hero px-6 pt-40 pb-24">
                <div className="max-w-5xl mx-auto text-center">
                    <p className="text-primary font-mono text-xs uppercase tracking-[0.3em] mb-6">
                        Forward-Deployed AI Engineering
                    </p>
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
                        Every business can buy AI.
                        <br />
                        <span className="text-gradient">The edge is how you deploy it.</span>
                    </h1>
                    <p className="text-xl text-white/60 max-w-3xl mx-auto mb-10 leading-relaxed">
                        AI Dynamic Advisory embeds forward-deployed engineers in medium and
                        enterprise businesses. We take one messy, expensive workflow at a time and
                        turn it into a trusted production AI system — with the evidence to prove it
                        works.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="#book"
                            className="bg-primary text-black font-bold rounded-xl px-8 py-4 flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(255,77,0,0.5)] transition-all"
                        >
                            Book a 10-Minute Audit Call
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/audit"
                            className="border border-white/20 text-white rounded-xl px-8 py-4 flex items-center justify-center gap-2 hover:border-primary/60 hover:text-primary transition-all"
                        >
                            See the 30-Day Deployment
                        </Link>
                    </div>
                </div>
            </section>

            {/* The gap */}
            <section id="why" className="px-6 py-24 border-t border-white/5">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
                        Most AI projects die as pilots.
                        <br />
                        <span className="text-gradient">Ours ship.</span>
                    </h2>
                    <p className="text-white/50 text-center max-w-2xl mx-auto mb-16">
                        The gap in the market isn&apos;t intelligence — it&apos;s deployment. Someone
                        has to hold both the business context and the technical judgement, and stay
                        until the system is trusted in production.
                    </p>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="rounded-2xl border border-white/10 p-10">
                            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white/40 mb-6">
                                What AI consultants give you
                            </h3>
                            <ul className="space-y-4 text-white/50">
                                <li>Strategy decks and roadmaps</li>
                                <li>Proofs-of-concept that don&apos;t survive real data</li>
                                <li>Recommendations your team still has to build</li>
                                <li>Progress measured in billable hours</li>
                            </ul>
                        </div>
                        <div className="rounded-2xl border border-primary/40 bg-primary/5 p-10">
                            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-6">
                                What forward-deployed engineering gives you
                            </h3>
                            <ul className="space-y-4 text-white/80">
                                <li>An engineer embedded in your actual workflow</li>
                                <li>Systems wired into the tools you already run</li>
                                <li>Evals and failure handling before rollout, not after</li>
                                <li>Progress measured in production evidence</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section id="process" className="px-6 py-24 border-t border-white/5">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                        From messy workflow to{" "}
                        <span className="text-gradient">trusted production system</span>
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {process.map((p) => (
                            <div key={p.step} className="glass rounded-2xl p-10">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center">
                                        <p.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <span className="font-mono text-white/30 text-sm">{p.step}</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{p.title}</h3>
                                <p className="text-white/60 leading-relaxed mb-6">{p.body}</p>
                                <p className="font-mono text-xs text-primary/80 uppercase tracking-wider">
                                    Artifact → {p.artifact}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="px-6 py-24 border-t border-white/5">
                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
                    {benefits.map((b) => (
                        <div key={b.title} className="text-center px-4">
                            <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center mx-auto mb-6">
                                <b.icon className="w-7 h-7 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{b.title}</h3>
                            <p className="text-white/50 leading-relaxed">{b.body}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Domains */}
            <section className="px-6 py-24 border-t border-white/5">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-4">
                        Where we deploy
                    </h2>
                    <p className="text-white/50 text-center max-w-2xl mx-auto mb-16">
                        Anywhere a repeatable, document- and communication-heavy process chain is
                        run by copy-paste and tribal knowledge.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                        {domains.map((d) => (
                            <div
                                key={d.title}
                                className="flex items-start gap-5 rounded-2xl border border-white/10 p-8 hover:border-primary/40 transition-colors"
                            >
                                <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/15 flex items-center justify-center">
                                    <d.icon className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold mb-2">{d.title}</h3>
                                    <p className="text-white/50">{d.body}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case studies */}
            <section id="results" className="px-6 py-24 border-t border-white/5">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                        Deployed. Logged. <span className="text-gradient">Proven.</span>
                    </h2>
                    <div className="space-y-8">
                        {caseStudies.map((c) => (
                            <div
                                key={c.title}
                                className="glass rounded-2xl p-10 grid md:grid-cols-[1fr_auto] gap-8 items-center"
                            >
                                <div>
                                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-4">
                                        {c.sector}
                                    </p>
                                    <h3 className="text-2xl font-bold mb-4">{c.title}</h3>
                                    <p className="text-white/60 leading-relaxed max-w-3xl">{c.body}</p>
                                </div>
                                <div className="text-center md:text-right md:pl-8 md:border-l border-white/10">
                                    <div className="text-5xl font-bold text-gradient mb-2">{c.stat}</div>
                                    <div className="text-white/40 text-sm max-w-40">{c.statLabel}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="px-6 py-24 border-t border-white/5">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-16">Questions, answered</h2>
                    <div className="space-y-6">
                        {faqs.map((f) => (
                            <details key={f.q} className="group rounded-2xl border border-white/10 p-6 open:border-primary/40">
                                <summary className="cursor-pointer list-none flex justify-between items-center text-lg font-bold">
                                    {f.q}
                                    <span className="text-primary transition-transform group-open:rotate-45 text-2xl leading-none">
                                        +
                                    </span>
                                </summary>
                                <p className="text-white/60 leading-relaxed mt-4">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Book */}
            <section id="book" className="px-6 py-24 border-t border-white/5 bg-gradient-hero">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Find your highest-ROI workflow in{" "}
                        <span className="text-gradient">10 minutes</span>
                    </h2>
                    <p className="text-white/60 mb-12 max-w-xl mx-auto">
                        One call. We identify the workflow, you get the audit one-pager — whether or
                        not we ever work together.
                    </p>
                    <AuditForm />
                </div>
            </section>
        </div>
    );
}
