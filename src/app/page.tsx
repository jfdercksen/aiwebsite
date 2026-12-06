import type { Metadata } from "next";
import Link from "next/link";
import AuditForm from "@/components/AuditForm";
import BrainGraph from "@/components/brain/BrainGraph";
import Counter from "@/components/fde/Counter";
import Reveal from "@/components/fde/Reveal";
import SectionHead from "@/components/fde/SectionHead";
import JsonLd from "@/components/site/JsonLd";
import { faqSchema } from "@/lib/schema";
import { services, industries, products, work, articles } from "@/content";
import { brainGroups, type BrainGroup } from "@/content/brain";

export const metadata: Metadata = {
    title: { absolute: "AI Automation South Africa | Ai Dynamic Advisory" },
    description:
        "AI automation for South African businesses, built and run for you. One embedded engineer takes a workflow from audit to production and proves it in numbers.",
    alternates: { canonical: "/" },
};

const stages = [
    {
        index: "01",
        title: "Audit and baseline",
        body: "It starts with a free 10-minute call. We map the workflow, cost the manual effort and record today's numbers, so there is something honest to measure against later. What we learn becomes the start of your company brain.",
        artifact: "Audit one-pager",
    },
    {
        index: "02",
        title: "Roadmap",
        body: "A ranked list of what to automate and in what order, each with a scope, an expected return and the checks that will prove it works. One workflow first, not ten vague ideas.",
        artifact: "Ranked roadmap",
    },
    {
        index: "03",
        title: "Build and connect",
        body: "Sprint by sprint, we build the system into the tools you already run: your CRM, WhatsApp, email, accounting and lead ads. A working version on your real data inside the first week.",
        artifact: "Running system",
    },
    {
        index: "04",
        title: "Operate and prove",
        body: "We run it as a managed service: monitoring, fixes, improvements, and a monthly report with before and after numbers. Then we move to the next workflow.",
        artifact: "Monthly evidence report",
    },
];

const ledger = [
    { label: "Who builds it", them: "Your team, later, from a report", us: "An embedded engineer, now" },
    { label: "Where it runs", them: "In a slide deck", us: "In your live systems" },
    { label: "When it breaks", them: "Your problem", us: "Planned for before anything is built" },
    { label: "How progress is measured", them: "Hours billed", us: "Pass rate and cost per run" },
    { label: "What you hold at the end", them: "A recommendation", us: "A running system and the evidence" },
];

const faqs = [
    {
        q: "What is a company brain?",
        a: "A company brain is one connected memory for your business: clients, projects, systems, decisions, people and rules, written down once and linked together. Our engineer builds it from the first day of an engagement, and every AI agent and automation we run for you works from it, so nothing starts from a blank page.",
    },
    {
        q: "What is AI automation, in plain terms?",
        a: "AI automation is software that does a repeatable piece of office work for you: replying to a new lead, capturing an invoice, updating the CRM, producing a report. Unlike older automation it can read free text, documents and messages, so it handles the messy parts. A person still approves the steps that need judgement.",
    },
    {
        q: "How much does AI automation cost in South Africa?",
        a: "It depends on how many systems the workflow crosses, the volume, and how much human review it needs. We scope every engagement after a free audit and price it against the manual cost of the work being replaced, so you can see the return before you commit. After the build there is a monthly managed-service fee.",
    },
    {
        q: "Will it work with the systems we already use?",
        a: "Yes. We build into the tools you already run rather than asking you to move to something new. Our deployments span Microsoft 365, WhatsApp Business, Meta lead ads, Vtiger, Sage, Odoo, Dataverse, Supabase, n8n and Make.",
    },
    {
        q: "How is this different from hiring an AI consultant?",
        a: "Advice is part of what we do, but we do not stop there. The same engineer who audits your workflow builds the system, connects it, and runs it afterwards. You are left with a working system and the numbers that prove it, not a report your team still has to implement.",
    },
    {
        q: "What about our data and POPIA?",
        a: "Your data stays in your environment or in our private, self-managed hosting, under your access controls. Every action is logged, sensitive steps wait for a named person to approve them, and personal information is kept out of logs. We build compliance systems for financial-services clients, so this is familiar ground.",
    },
    {
        q: "How fast will we see something working?",
        a: "A working version running on your real workflow inside the first week, and a tested, production system in 30 days. The 30-day deployment page shows what you get at day 0, 7, 14, 21 and 30.",
    },
    {
        q: "Do you only work in Johannesburg?",
        a: "We are based in Randburg and work on site across Johannesburg, Sandton, Pretoria and the rest of Gauteng. Most of the build and all of the monitoring is done remotely, so we serve businesses anywhere in South Africa.",
    },
];

const systems = [
    "WhatsApp Business",
    "Meta lead ads",
    "Microsoft 365",
    "Vtiger CRM",
    "Sage",
    "Odoo",
    "n8n",
    "Make",
    "Dataverse",
    "Supabase",
    "Claude",
    "Telegram",
];

export default function HomePage() {
    const featured = work.slice(0, 6);
    const latest = [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

    return (
        <div className="bg-paper text-ink">
            <JsonLd data={faqSchema(faqs)} />

            {/* Hero */}
            <section className="relative blueprint-light px-6 pt-36 md:pt-44 pb-16">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
                    <div>
                        <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mb-8">
                            Forward deployed engineering / South Africa
                        </p>
                        <h1 className="font-display leading-[0.92] tracking-[0.01em] text-[clamp(3.4rem,7.6vw,6.9rem)]">
                            AI automation
                            <br />
                            for South African
                            <br />
                            businesses<span className="text-primary">.</span>
                            <br />
                            <span className="text-ink/35">Built and run for you.</span>
                        </h1>
                        <p className="text-ink/65 text-lg max-w-xl mt-8 mb-10 leading-relaxed">
                            One engineer works inside your business, builds a brain that knows how it runs, then
                            takes a slow, expensive workflow from audit to a live system and proves the result in
                            numbers.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="#book"
                                className="bg-primary text-white font-mono font-bold text-sm uppercase tracking-widest px-8 py-4 text-center hover:bg-ink transition-colors"
                            >
                                Book a free 10-minute audit
                            </Link>
                            <Link
                                href="/company-brain"
                                className="border border-ink/30 font-mono text-sm uppercase tracking-widest px-8 py-4 text-center text-ink/70 hover:border-ink hover:text-ink transition-colors"
                            >
                                See the company brain
                            </Link>
                        </div>
                    </div>
                    <div>
                        <BrainGraph compact />
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/45 mt-3 text-right">
                            A company brain. Modelled on our own, names removed. Drag it.
                        </p>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 border-y border-ink/20 md:divide-x divide-ink/20 bg-paper/80">
                    {[
                        [<Counter key="a" value={117423} />, "mailbox items migrated and logged"],
                        [<Counter key="b" value={4117} />, "regulatory alerts parsed, 0 failures"],
                        [<Counter key="c" value={106} />, "lead automations built"],
                        [<span key="d" className="text-primary">30</span>, "days from audit to production"],
                    ].map(([n, l], i) => (
                        <div key={i} className="py-8 px-6 border-b md:border-b-0 border-ink/10">
                            <div className="font-display text-5xl">{n}</div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/55 mt-2">{l}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Systems strip */}
            <section className="border-b border-ink/10 px-6 py-8">
                <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-x-3 gap-y-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mr-4">
                        We build into
                    </span>
                    {systems.map((s) => (
                        <span key={s} className="font-mono text-xs border border-ink/20 px-3 py-1.5 text-ink/70">
                            {s}
                        </span>
                    ))}
                </div>
            </section>

            {/* The brain */}
            <section id="brain" className="px-6 py-28 bg-ink text-paper">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-14">
                    <Reveal>
                        <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mb-6">
                            01 / The company brain
                        </p>
                        <h2 className="font-display text-5xl md:text-6xl leading-[0.95] tracking-[0.02em]">
                            Your business,
                            <br />
                            in one connected
                            <br />
                            memory.
                        </h2>
                        <p className="text-paper/60 mt-6 max-w-md leading-relaxed">
                            This is what forward deployed engineering leaves behind. From the first day our engineer
                            writes down how your business runs, once, as linked facts: clients, projects, systems,
                            decisions, people and rules. Every AI agent and automation we build for you works from
                            it, so nothing starts from a blank page.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mt-9">
                            <Link
                                href="#book"
                                className="bg-primary text-white font-mono font-bold text-sm uppercase tracking-widest px-8 py-4 text-center hover:bg-paper hover:text-ink transition-colors"
                            >
                                Get a brain for your business
                            </Link>
                            <Link
                                href="/company-brain"
                                className="border border-paper/40 font-mono text-sm uppercase tracking-widest px-8 py-4 text-center hover:bg-paper hover:text-ink transition-colors"
                            >
                                Explore the brain →
                            </Link>
                        </div>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="border-t border-paper/20">
                            {(Object.keys(brainGroups) as BrainGroup[])
                                .filter((g) => g !== "core")
                                .map((g) => (
                                    <div
                                        key={g}
                                        className="grid md:grid-cols-[220px_1fr] gap-1 md:gap-4 py-4 border-b border-paper/10 items-baseline"
                                    >
                                        <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider">
                                            <span
                                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                                style={{ background: brainGroups[g].color }}
                                            />
                                            {brainGroups[g].label}
                                        </span>
                                        <span className="text-paper/65 text-sm">{brainGroups[g].blurb}</span>
                                    </div>
                                ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Services */}
            <section id="services" className="px-6 py-28">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="02" title="What we automate" note="Pick the problem that sounds like yours" />
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-ink/15">
                        {services.map((s, i) => (
                            <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                className="group border-b border-r border-ink/15 p-8 hover:bg-ink hover:text-paper transition-colors flex flex-col"
                            >
                                <span className="font-mono text-[10px] text-primary tracking-[0.25em]">
                                    S-{String(i + 1).padStart(2, "0")}
                                </span>
                                <h3 className="text-xl font-bold mt-4 mb-3">{s.nav}</h3>
                                <p className="text-ink/60 group-hover:text-paper/65 text-sm leading-relaxed flex-1">
                                    {s.summary}
                                </p>
                                <span className="font-mono text-[10px] uppercase tracking-[0.2em] mt-5 text-primary">
                                    Read more →
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why */}
            <section id="why" className="px-6 py-28 bg-ink text-paper">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.4fr] gap-14">
                    <Reveal>
                        <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mb-6">
                            03 / Why it works
                        </p>
                        <h2 className="font-display text-5xl md:text-6xl leading-[0.95] tracking-[0.02em]">
                            Most AI projects
                            <br />
                            stop at the pilot.
                            <br />
                            Ours go live.
                        </h2>
                        <p className="text-paper/60 mt-6 max-w-md leading-relaxed">
                            The hard part is not the AI. It is getting it to work inside a real business, with real
                            data and real exceptions. That takes someone who understands both the business and the
                            engineering, and who stays until the system is trusted.
                        </p>
                        <Link
                            href="/forward-deployed-engineering"
                            className="inline-block mt-8 font-mono text-xs uppercase tracking-widest border border-paper/40 px-6 py-3 hover:bg-paper hover:text-ink transition-colors"
                        >
                            What is forward deployed engineering? →
                        </Link>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="border-t border-paper/20">
                            <div className="grid grid-cols-3 gap-4 py-4 border-b border-paper/20 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/45">
                                <span />
                                <span>Advice only</span>
                                <span className="text-primary">Forward deployed</span>
                            </div>
                            {ledger.map((row) => (
                                <div key={row.label} className="grid grid-cols-3 gap-4 py-5 border-b border-paper/10 text-sm">
                                    <span className="font-mono text-[11px] uppercase tracking-wider text-paper/50 pt-0.5">
                                        {row.label}
                                    </span>
                                    <span className="text-paper/45">{row.them}</span>
                                    <span className="text-paper font-medium">{row.us}</span>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Method */}
            <section id="process" className="px-6 py-28">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="04" title="How an engagement runs" note="Audit / Roadmap / Build / Operate" />
                    {stages.map((m, i) => (
                        <Reveal key={m.index} delay={i * 0.05}>
                            <div className="group grid md:grid-cols-[110px_1.2fr_auto] gap-6 md:gap-10 py-10 border-b border-ink/10 items-start">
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
                    <Link
                        href="/audit"
                        className="inline-block mt-10 font-mono text-xs uppercase tracking-widest border border-ink/30 px-6 py-3 hover:bg-ink hover:text-paper transition-colors"
                    >
                        See the 30-day deployment, day by day →
                    </Link>
                </div>
            </section>

            {/* Evidence */}
            <section className="px-6 py-28 border-t border-ink/10">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="05" title="The evidence" note="What you hold, not what you are told" />
                    <div className="grid lg:grid-cols-2 gap-14 items-center">
                        <Reveal>
                            <p className="text-2xl md:text-3xl font-bold leading-snug mb-8 max-w-lg">
                                We do not ask you to trust AI. We hand you the numbers that make trust unnecessary.
                            </p>
                            <ul className="space-y-4 font-mono text-sm text-ink/70">
                                {[
                                    "Run logs: every item processed, skipped or flagged",
                                    "Pass rates against your real cases",
                                    "Failure types, mapped and handled",
                                    "Cost per run, measured, not estimated",
                                    "Rollback plan and human approval controls",
                                ].map((t) => (
                                    <li key={t}>
                                        <span className="text-primary mr-3">→</span>
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <div className="border border-ink/25 bg-white shadow-[8px_8px_0_rgba(23,21,15,0.08)]">
                                <div className="flex justify-between items-center border-b border-ink/15 px-5 py-3 bg-ink text-paper">
                                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/70">
                                        Evidence report / week 3
                                    </span>
                                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                                        Example layout
                                    </span>
                                </div>
                                <div className="p-5 font-mono text-sm">
                                    {[
                                        ["Cases run", "412"],
                                        ["Pass rate", "94.2%"],
                                        ["Failure types", "3, all mapped"],
                                        ["Cost per run", "R 1.84"],
                                        ["Human overrides", "11 (2.7%)"],
                                        ["Silent failures", "0"],
                                    ].map(([k, v]) => (
                                        <div key={k} className="flex justify-between py-3 border-b border-ink/10 last:border-0">
                                            <span className="text-ink/55">{k}</span>
                                            <span className={k === "Silent failures" ? "text-primary font-bold" : "text-ink"}>
                                                {v}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/50 mt-4">
                                Illustrative figures. Every engagement ships this report with its own real numbers.
                            </p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Work */}
            <section id="results" className="px-6 py-28">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="06" title="Deployments" note="Built, shipped, running" />
                    {featured.map((d, i) => (
                        <Reveal key={d.slug} delay={Math.min(i * 0.04, 0.12)}>
                            <Link
                                href={`/work/${d.slug}`}
                                className="group grid md:grid-cols-[1fr_auto] gap-8 py-10 border-b border-ink/10 items-center"
                            >
                                <div>
                                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary mb-4">
                                        {d.sector}
                                    </p>
                                    <h3 className="font-display text-3xl md:text-4xl tracking-[0.02em] mb-3 group-hover:text-primary transition-colors">
                                        {d.title}
                                    </h3>
                                    <p className="text-ink/60 leading-relaxed max-w-3xl">{d.summary}</p>
                                </div>
                                <div className="md:text-right md:pl-10 md:border-l border-ink/15 md:min-w-56">
                                    <div className="font-display text-6xl md:text-7xl leading-none">{d.stat}</div>
                                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/55 mt-3">
                                        {d.statLabel}
                                    </div>
                                </div>
                            </Link>
                        </Reveal>
                    ))}
                    <Link
                        href="/work"
                        className="inline-block mt-10 font-mono text-xs uppercase tracking-widest border border-ink/30 px-6 py-3 hover:bg-ink hover:text-paper transition-colors"
                    >
                        All {work.length} case studies →
                    </Link>
                </div>
            </section>

            {/* Industries + products */}
            <section className="px-6 py-28 bg-ink text-paper">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
                    <div>
                        <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mb-6">
                            07 / Industries
                        </p>
                        <h2 className="font-display text-5xl leading-none tracking-[0.02em] mb-8">Where we work</h2>
                        <div className="border-t border-paper/20">
                            {industries.map((p) => (
                                <Link
                                    key={p.slug}
                                    href={`/industries/${p.slug}`}
                                    className="group flex justify-between gap-6 py-5 border-b border-paper/15 hover:text-primary transition-colors"
                                >
                                    <span>
                                        <span className="block text-xl font-bold">{p.nav}</span>
                                        <span className="block text-paper/55 text-sm mt-1 max-w-md">{p.summary}</span>
                                    </span>
                                    <span className="text-primary text-xl">→</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                    <div>
                        <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mb-6">
                            08 / Products
                        </p>
                        <h2 className="font-display text-5xl leading-none tracking-[0.02em] mb-8">What we have built</h2>
                        <div className="border-t border-paper/20">
                            {products.map((p) => (
                                <Link
                                    key={p.slug}
                                    href={`/products/${p.slug}`}
                                    className="group flex justify-between gap-6 py-5 border-b border-paper/15 hover:text-primary transition-colors"
                                >
                                    <span>
                                        <span className="block text-xl font-bold">
                                            {p.nav}
                                            {p.status && (
                                                <span className="ml-3 align-middle font-mono text-[9px] uppercase tracking-[0.2em] border border-paper/30 px-2 py-0.5 text-paper/60">
                                                    {p.status}
                                                </span>
                                            )}
                                        </span>
                                        <span className="block text-paper/55 text-sm mt-1 max-w-md">{p.summary}</span>
                                    </span>
                                    <span className="text-primary text-xl">→</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Insights */}
            <section className="px-6 py-28">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="09" title="Straight answers" note="From the people who build it" />
                    <div className="grid md:grid-cols-3 border-t border-l border-ink/15">
                        {latest.map((a) => (
                            <Link
                                key={a.slug}
                                href={`/insights/${a.slug}`}
                                className="group border-b border-r border-ink/15 p-8 hover:bg-ink hover:text-paper transition-colors flex flex-col"
                            >
                                <span className="font-mono text-[10px] text-primary tracking-[0.25em] uppercase">
                                    {a.category} / {a.readMins} min
                                </span>
                                <h3 className="text-xl font-bold mt-4 mb-3 leading-snug">{a.title}</h3>
                                <p className="text-ink/60 group-hover:text-paper/65 text-sm leading-relaxed flex-1">
                                    {a.description}
                                </p>
                            </Link>
                        ))}
                    </div>
                    <Link
                        href="/insights"
                        className="inline-block mt-10 font-mono text-xs uppercase tracking-widest border border-ink/30 px-6 py-3 hover:bg-ink hover:text-paper transition-colors"
                    >
                        All insights →
                    </Link>
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="px-6 py-28 border-t border-ink/10">
                <div className="max-w-4xl mx-auto">
                    <SectionHead index="10" title="Questions" />
                    {faqs.map((f) => (
                        <details key={f.q} className="ledger group border-b border-ink/10">
                            <summary className="cursor-pointer list-none flex justify-between items-center gap-6 py-6 hover:text-primary transition-colors">
                                <h3 className="text-lg font-bold">{f.q}</h3>
                                <span className="font-mono text-primary text-xl group-open:rotate-45 transition-transform shrink-0">
                                    +
                                </span>
                            </summary>
                            <p className="text-ink/65 leading-relaxed pb-8 max-w-3xl">{f.a}</p>
                        </details>
                    ))}
                </div>
            </section>

            {/* Book */}
            <section id="book" className="px-6 py-28 blueprint-light border-t border-ink/10">
                <div className="max-w-3xl mx-auto text-center">
                    <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mb-6">11 / The ask</p>
                    <h2 className="font-display text-7xl md:text-8xl leading-[0.9] tracking-[0.02em] mb-6">
                        Ten minutes<span className="text-primary">.</span>
                    </h2>
                    <p className="text-ink/60 mb-12 max-w-xl mx-auto leading-relaxed">
                        One call. We find the workflow that costs you the most, and you get a one-page audit whether
                        or not we ever work together.
                    </p>
                    <AuditForm />
                </div>
            </section>
        </div>
    );
}
