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

const flagships = [
    {
        sector: "RegTech · Financial Services",
        title: "A multi-tenant compliance platform for SA financial services",
        body: "FICA onboarding and sanctions screening, FAIS compliance and billing, municipal payment processing, board packs — one configurable platform serving multiple institutions, with a central automation engine running every tenant's scheduled compliance, billing and reporting jobs. Deployments are zero-touch and cryptographically signed; secrets live in a vault, never on hosts.",
        stack: "Blazor / .NET · Dataverse · Postgres · Azure Key Vault · Docker",
        stat: "12",
        statLabel: "automation domains, one engine",
    },
    {
        sector: "Legal · E-Discovery",
        title: "117 000+ mailbox items consolidated by an autonomous engine",
        body: "A legal-archive consolidation with zero tolerance for silent data loss. Resumable across multi-hour runs, checkpointed per message on immutable IDs, MIME-fidelity copies that preserve original timestamps for e-discovery — and every copied, skipped or failed item accounted for in the run log.",
        stack: "TypeScript · Microsoft Graph · SQLite ledger",
        stat: <Counter value={117423} />,
        statLabel: "items migrated, fully logged",
    },
    {
        sector: "Knowledge · Search",
        title: "A company's entire email history, searchable in plain English",
        body: "Staff ask questions like they'd ask a colleague — the system answers with sources. Hybrid semantic-plus-keyword retrieval over the full archive, AI department classification on ingestion, and an agentic search pipeline built on infrastructure the client already ran, at near-zero added cost.",
        stack: "Claude · pgvector · Supabase · n8n · MS Graph",
        stat: "58/58",
        statLabel: "tests passing at handover",
    },
    {
        sector: "Marketing Operations",
        title: "One marketer, the output of an entire team",
        body: "An AI-first marketing operating system: 19 encoded expert skills, per-client agents reachable by Telegram, human approval gates before anything publishes, automated publishing to seven channels — and agents that do real business: CRM quotes and invoices with VAT, daily ad-spend reports delivered at 07:00.",
        stack: "Claude · Next.js · Supabase · n8n · FastAPI · Meta API · Vtiger",
        stat: "19",
        statLabel: "encoded expert skills in production",
    },
    {
        sector: "Regulatory Intelligence",
        title: "An autonomous agent that mapped a paid alert service to its sources",
        body: "We parsed a compliance team's entire regulatory-alert corpus, traced 174 alert categories back to the primary government sources — Gazette, SARS, FSCA, SARB, FIC and more — and built a self-hosted monitor of those sources with a daily digest and per-source health dashboard.",
        stack: "Node.js · 18 source monitors · SQLite",
        stat: <Counter value={4117} />,
        statLabel: "alerts parsed — zero failures",
    },
    {
        sector: "Accounting · SaaS",
        title: "Bookkeeping where AI does the typing",
        body: "Upload a PDF bank statement; AI extracts every transaction for the bookkeeper to review — then the system generates the P&L, cash flow and VAT201, and runs payroll against current SARS tables. Multi-tenant, so one bookkeeper serves many clients.",
        stack: "Claude · Next.js · Supabase RLS · Dinero.js",
        stat: "VAT201",
        statLabel: "statutory reporting, automated",
    },
];

const index = [
    {
        client: "Executive coaching practice",
        work: "Full platform consolidation — site, store, membership, community, scheduling, CRM and accounting. ~20 integrated services, one owned stack.",
    },
    {
        client: "Distribution business",
        work: "Odoo → Vtiger CRM migration: years of customers, products, quotes and invoices moved with relational-integrity repair.",
    },
    {
        client: "Automotive dealership",
        work: "Edge-deployed dealer platform — model showcase, lead capture, dealer locator, admin panel. Serverless, fast, cheap to run.",
    },
    {
        client: "Signage & print house",
        work: "Hand-built animated brand site plus a WhatsApp Business lead channel.",
    },
];

const domains = [
    {
        code: "D-01",
        title: "Finance & Compliance",
        body: "FICA / KYC onboarding · sanctions screening · FAIS · billing · VAT & statutory reporting · payments",
    },
    {
        code: "D-02",
        title: "Sales & Revenue Operations",
        body: "Lead response · CRM hygiene · quotes & invoicing · follow-up sequences · ad-spend reporting",
    },
    {
        code: "D-03",
        title: "Customer Ops & Communications",
        body: "Email & WhatsApp triage · plain-English search over company knowledge · status updates at scale",
    },
    {
        code: "D-04",
        title: "Documents & Data",
        body: "Migration with audit trails · document generation · regulatory monitoring · archive consolidation",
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
        a: "That's the point of forward deployment. We build into the tools you already run — email, ERP, CRM, accounting, WhatsApp, internal databases — rather than asking you to migrate to something new. The deployments above span Microsoft 365, Dataverse, Supabase, Vtiger, Sage, Odoo and Meta's business APIs.",
    },
    {
        q: "What about our data and POPIA?",
        a: "Systems run in your environment under your access controls. Every action is logged, human checkpoints gate sensitive steps, and strict no-PII logging rules apply — we build compliance platforms for financial-services clients, so this is home ground.",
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
        <div className="bg-paper text-ink">
            {/* ── Hero ─────────────────────────────────────────────── */}
            <section className="relative blueprint-light px-6 pt-36 md:pt-44 pb-16">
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
                            The edge is how
                            <br />
                            you deploy it.
                        </h1>
                        <p className="text-ink/60 text-lg max-w-xl mt-8 mb-10 leading-relaxed">
                            We embed forward-deployed engineers in medium and enterprise
                            businesses — taking one messy, expensive workflow at a time from audit
                            to trusted production system, with the run logs to prove it.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="#book"
                                className="bg-primary text-white font-mono font-bold text-sm uppercase tracking-widest px-8 py-4 text-center hover:bg-ink transition-colors"
                            >
                                Book a 10-Minute Audit Call
                            </Link>
                            <Link
                                href="/audit"
                                className="border border-ink/30 font-mono text-sm uppercase tracking-widest px-8 py-4 text-center text-ink/70 hover:border-ink hover:text-ink transition-colors"
                            >
                                The 30-Day Deployment ↗
                            </Link>
                        </div>
                    </div>
                    <Reveal delay={0.2}>
                        <RunLog />
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/40 mt-3 text-right">
                            Actual run log — live client deployment
                        </p>
                    </Reveal>
                </div>

                {/* Stat strip */}
                <div className="max-w-7xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-4 border-y border-ink/20 divide-y md:divide-y-0 md:divide-x divide-ink/20 bg-paper/80">
                    <div className="py-8 px-6">
                        <div className="font-display text-5xl text-ink">
                            <Counter value={117423} />
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50 mt-2">
                            items migrated &amp; logged
                        </div>
                    </div>
                    <div className="py-8 px-6">
                        <div className="font-display text-5xl text-ink">
                            <Counter value={4117} />
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50 mt-2">
                            regulatory alerts parsed — 0 failures
                        </div>
                    </div>
                    <div className="py-8 px-6">
                        <div className="font-display text-5xl text-ink">10</div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50 mt-2">
                            systems in production
                        </div>
                    </div>
                    <div className="py-8 px-6">
                        <div className="font-display text-5xl text-primary">30</div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50 mt-2">
                            days, audit → production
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
                            <h3 className="font-display text-5xl md:text-6xl leading-[0.95] tracking-[0.02em]">
                                Most AI projects
                                <br />
                                die as pilots.
                                <br />
                                Ours ship.
                            </h3>
                            <p className="text-ink/55 mt-6 max-w-md leading-relaxed">
                                The gap in the market isn&apos;t intelligence — it&apos;s deployment.
                                Someone has to hold both the business context and the technical
                                judgement, and stay until the system is trusted in production.
                            </p>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <div className="border-t border-ink/20">
                                <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 py-4 border-b border-ink/20 font-mono text-[10px] uppercase tracking-[0.25em] text-ink/45">
                                    <span />
                                    <span>AI consultancy</span>
                                    <span className="text-primary">FDE — us</span>
                                </div>
                                {ledger.map((row) => (
                                    <div
                                        key={row.label}
                                        className="grid grid-cols-[1fr_1fr_1fr] gap-4 py-5 border-b border-ink/10 text-sm"
                                    >
                                        <span className="font-mono text-[11px] uppercase tracking-wider text-ink/50 pt-0.5">
                                            {row.label}
                                        </span>
                                        <span className="text-ink/45">{row.consultancy}</span>
                                        <span className="text-ink font-medium">{row.fde}</span>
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
                                <div className="group grid md:grid-cols-[110px_1.2fr_auto] gap-6 md:gap-10 py-10 border-b border-ink/10 items-start hover:bg-ink/[0.03] transition-colors md:px-4 md:-mx-4">
                                    <span className="font-display text-6xl md:text-7xl text-ink/15 group-hover:text-primary transition-colors leading-none">
                                        {m.index}
                                    </span>
                                    <div className="max-w-2xl">
                                        <h3 className="text-2xl font-bold mb-3">{m.title}</h3>
                                        <p className="text-ink/60 leading-relaxed">{m.body}</p>
                                    </div>
                                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary border border-primary/50 px-3 py-2 self-start md:justify-self-end whitespace-nowrap">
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
                                We don&apos;t ask you to trust AI. We hand you the numbers that make
                                trust unnecessary.
                            </p>
                            <ul className="space-y-4 font-mono text-sm text-ink/65">
                                <li><span className="text-primary mr-3">→</span>Run logs: every item processed, skipped or flagged</li>
                                <li><span className="text-primary mr-3">→</span>Eval pass rates against your real cases</li>
                                <li><span className="text-primary mr-3">→</span>Failure categories, mapped and handled</li>
                                <li><span className="text-primary mr-3">→</span>Cost per run — measured, not estimated</li>
                                <li><span className="text-primary mr-3">→</span>Rollback plan and human-override controls</li>
                            </ul>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <div className="border border-ink/25 bg-white shadow-[8px_8px_0_rgba(23,21,15,0.08)]">
                                <div className="flex justify-between items-center border-b border-ink/15 px-5 py-3 bg-ink text-paper">
                                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/70">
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
                                            className="flex justify-between py-3 border-b border-ink/10 last:border-0"
                                        >
                                            <span className="text-ink/50">{k}</span>
                                            <span className={k === "Silent failures" ? "text-primary font-bold" : "text-ink"}>
                                                {v}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/40 mt-4">
                                Specimen format — every engagement ships one with real numbers
                            </p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ── 04 Deployments ───────────────────────────────────── */}
            <section id="results" className="px-6 py-28">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="04" title="Deployments" note="Built, shipped, running" />
                    {flagships.map((d, i) => (
                        <Reveal key={d.title} delay={Math.min(i * 0.04, 0.12)}>
                            <div className="grid md:grid-cols-[1fr_auto] gap-8 py-12 border-b border-ink/10 items-center">
                                <div>
                                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary mb-4">
                                        {d.sector}
                                    </p>
                                    <h3 className="font-display text-3xl md:text-4xl tracking-[0.02em] mb-4">
                                        {d.title}
                                    </h3>
                                    <p className="text-ink/60 leading-relaxed max-w-3xl mb-5">{d.body}</p>
                                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/40">
                                        {d.stack}
                                    </p>
                                </div>
                                <div className="md:text-right md:pl-10 md:border-l border-ink/15 md:min-w-56">
                                    <div className="font-display text-6xl md:text-7xl text-ink leading-none">
                                        {d.stat}
                                    </div>
                                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50 mt-3">
                                        {d.statLabel}
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}

                    {/* Index of further work */}
                    <div className="mt-16">
                        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-6">
                            Further deployments
                        </p>
                        <div className="border-t border-ink/15">
                            {index.map((w) => (
                                <div
                                    key={w.client}
                                    className="grid md:grid-cols-[260px_1fr] gap-2 md:gap-8 py-5 border-b border-ink/10"
                                >
                                    <span className="font-bold text-sm">{w.client}</span>
                                    <span className="text-ink/55 text-sm leading-relaxed">{w.work}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 05 Domains ───────────────────────────────────────── */}
            <section className="px-6 py-28">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="05" title="Where We Deploy" note="Process chains, not chat widgets" />
                    <div className="grid md:grid-cols-2 border-t border-l border-ink/15">
                        {domains.map((d) => (
                            <div
                                key={d.code}
                                className="border-b border-r border-ink/15 p-10 hover:bg-ink/[0.03] transition-colors"
                            >
                                <span className="font-mono text-[10px] text-primary tracking-[0.25em]">
                                    {d.code}
                                </span>
                                <h3 className="text-xl font-bold mt-4 mb-3">{d.title}</h3>
                                <p className="font-mono text-xs text-ink/50 leading-relaxed">{d.body}</p>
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
                        <details key={f.q} className="ledger group border-b border-ink/10">
                            <summary className="cursor-pointer list-none flex justify-between items-center gap-6 py-6 text-lg font-bold hover:text-primary transition-colors">
                                {f.q}
                                <span className="font-mono text-primary text-xl group-open:rotate-45 transition-transform shrink-0">
                                    +
                                </span>
                            </summary>
                            <p className="text-ink/60 leading-relaxed pb-8 max-w-3xl">{f.a}</p>
                        </details>
                    ))}
                </div>
            </section>

            {/* ── 07 The call ──────────────────────────────────────── */}
            <section id="book" className="px-6 py-28 blueprint-light border-t border-ink/10">
                <div className="max-w-3xl mx-auto text-center">
                    <p className="font-mono text-primary text-[11px] uppercase tracking-[0.35em] mb-6">
                        07 / The Ask
                    </p>
                    <h2 className="font-display text-7xl md:text-8xl leading-[0.9] tracking-[0.02em] mb-6">
                        Ten minutes<span className="text-primary">.</span>
                    </h2>
                    <p className="text-ink/60 mb-12 max-w-xl mx-auto leading-relaxed">
                        One call. We identify your highest-ROI workflow, you get the audit
                        one-pager — whether or not we ever work together.
                    </p>
                    <AuditForm />
                </div>
            </section>
        </div>
    );
}
