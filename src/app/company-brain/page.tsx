import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/site/JsonLd";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import SectionHead from "@/components/fde/SectionHead";
import Reveal from "@/components/fde/Reveal";
import CtaBand from "@/components/site/CtaBand";
import BrainGraph from "@/components/brain/BrainGraph";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { brainFacts, brainGroups, type BrainGroup } from "@/content/brain";

const path = "/company-brain";
const title = "Company Brain: One Connected Memory for Your Business";
const description =
    "A company brain links your clients, projects, systems, decisions and rules in one memory that our engineer and your AI agents work from. See ours, live.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
};

const trail = [
    { name: "Home", path: "/" },
    { name: "The company brain", path },
];

const problems = [
    {
        title: "The business lives in a few heads",
        body: "Why a client is billed differently, who signs off, what was promised last month. It is all known, by someone, until that person is on leave or gone.",
    },
    {
        title: "Every AI tool starts from zero",
        body: "A chatbot that does not know your clients, your rules or your history gives generic answers. Staff retype the same background into it every day.",
    },
    {
        title: "Systems that do not know each other",
        body: "The CRM, the inbox, accounting and WhatsApp each hold a piece. Nobody sees the whole picture without opening five tabs and asking two people.",
    },
    {
        title: "The same mistake, twice",
        body: "A lesson learned on one client is forgotten on the next, because it was never written anywhere a person or a system would read it again.",
    },
];

const stages = [
    {
        index: "01",
        title: "Audit and baseline",
        body: "The brain starts here. Everything we learn about how your work really flows, who decides and what it costs is written down once, as linked facts, not as a report.",
    },
    {
        index: "02",
        title: "Roadmap",
        body: "The roadmap is read straight from the brain: which workflow hurts most, which systems it crosses and who must approve each step.",
    },
    {
        index: "03",
        title: "Build and connect",
        body: "Each system we build is connected to the brain and writes back to it. A new rule from you is recorded once and applies everywhere from then on.",
    },
    {
        index: "04",
        title: "Operate and prove",
        body: "Daily briefings, open work and results come out of the brain. Month four is as well informed as week one, whoever is at the desk.",
    },
];

const day = [
    {
        title: "A briefing before you start",
        body: "Calendar, the inbox sorted by urgency, open work per client and a suggested plan for the day, waiting when you sit down.",
    },
    {
        title: "Drafts that sound like you",
        body: "Replies, status updates and reports are drafted with your rules and the client's history already applied. You approve, correct or bin them.",
    },
    {
        title: "Answers with the source",
        body: "Ask what was agreed with a client, where a project stands or when an invoice is due, and get the answer with where it came from.",
    },
    {
        title: "The same brain on your phone",
        body: "Send a message from anywhere to log time, add a task or ask a question. The same guardrails apply as at the desk.",
    },
];

const guardrails = [
    ["Nothing sends without a yes", "Every outbound mail, message and system change is drafted and shown to a named person first, one item at a time."],
    ["Secrets stay in a vault", "The brain can use a key to do its work. It cannot print, quote or send one."],
    ["No deletes", "The AI proposes. A person disposes. Destructive actions are blocked, not discouraged."],
    ["Your data, your rules", "The facts in the brain are your data. They sit in your environment or in our private hosting, under your access rules."],
    ["Everything is logged", "Each action leaves a record, so the work can be checked afterwards."],
];

const faqs = [
    {
        q: "What is a company brain?",
        a: "A company brain is one connected memory for a business: its clients, projects, systems, decisions, people and rules, written down once and linked to each other. People and AI agents both work from it, so an answer or a draft starts from what the business already knows instead of from a blank page.",
    },
    {
        q: "How is a company brain different from a wiki or knowledge base?",
        a: "A wiki waits for someone to read it and goes stale when nobody updates it. A company brain is used every day by the systems that do the work: the morning briefing, the reply drafts and the reports are all produced from it, and what happens in the work is written back. It stays current because it is in use.",
    },
    {
        q: "Who builds and maintains the brain?",
        a: "We do. The deployed engineer starts it during the audit and keeps it current as part of running your systems. Your team does not have to learn a tool or keep notes up to date. Your part is short: answer questions in the first weeks, then approve or correct what the brain produces.",
    },
    {
        q: "Where is our information kept, and what about POPIA?",
        a: "The contents of the brain are your data. They are kept in your environment or in our private, self-managed hosting, under your access rules. Passwords and keys live in a separate vault, personal information is kept out of logs, and every action is recorded. We build compliance systems for financial-services clients, so this is familiar ground.",
    },
    {
        q: "Can the AI act on its own from the brain?",
        a: "Not on anything that leaves the business or cannot be undone. Emails, messages and changes to your systems are drafted and shown to a named person for a yes, one item at a time. Deletes are blocked. The AI reads, drafts, sorts and reports on its own. A person approves.",
    },
    {
        q: "How do we get a company brain?",
        a: "It comes as the first part of a forward deployed engineering engagement. Book the free 10-minute audit call. If there is a fit, the audit itself becomes the start of your brain, and the first workflow we automate is built on top of it.",
    },
];

export default function CompanyBrainPage() {
    return (
        <div className="bg-paper text-ink">
            <JsonLd
                data={[
                    breadcrumbSchema(trail),
                    serviceSchema({ name: "Company brain", description, path, type: "AI knowledge system" }),
                    faqSchema(faqs),
                ]}
            />

            {/* Hero */}
            <section className="blueprint-light px-6 pt-32 md:pt-40 pb-16">
                <div className="max-w-7xl mx-auto">
                    <Breadcrumbs trail={trail} />
                    <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mt-8 mb-6">
                        Forward deployed engineering / The company brain
                    </p>
                    <h1 className="font-display leading-[0.92] tracking-[0.01em] text-[clamp(3rem,7vw,6.25rem)] max-w-5xl">
                        A company brain<span className="text-primary">.</span>
                        <br />
                        Everything your business knows,{" "}
                        <span className="text-ink/35">connected.</span>
                    </h1>
                    <p className="text-ink/65 text-lg max-w-3xl mt-8 mb-10 leading-relaxed">
                        A company brain is one connected memory for your business: clients, projects, systems,
                        decisions, people and rules, written down once and linked together. Our engineer builds it
                        from the first day of an engagement, and every AI agent and automation we run for you works
                        from it. This is what forward deployed engineering leaves behind.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href="#book"
                            className="bg-primary text-white font-mono font-bold text-sm uppercase tracking-widest px-8 py-4 text-center hover:bg-ink transition-colors"
                        >
                            Get a brain for your business
                        </Link>
                        <Link
                            href="/forward-deployed-engineering"
                            className="border border-ink/30 font-mono text-sm uppercase tracking-widest px-8 py-4 text-center text-ink/70 hover:border-ink hover:text-ink transition-colors"
                        >
                            How the engagement runs
                        </Link>
                    </div>
                </div>
            </section>

            {/* Graph */}
            <section className="px-6 pb-20 blueprint-light border-b border-ink/10">
                <div className="max-w-7xl mx-auto">
                    <BrainGraph />
                    <div className="flex flex-col md:flex-row md:justify-between gap-2 mt-3">
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/45">
                            Drag a node. Click one to see what it holds and what it links to.
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/45">
                            Modelled on the brain we run our own business on. Client names removed.
                        </p>
                    </div>

                    <div className="mt-14 grid grid-cols-2 md:grid-cols-4 border-y border-ink/20 md:divide-x divide-ink/20 bg-paper/80">
                        {brainFacts.stats.map((s) => (
                            <div key={s.label} className="py-8 px-6 border-b md:border-b-0 border-ink/10">
                                <div className="font-display text-5xl">{s.value}</div>
                                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/55 mt-2">
                                    {s.label}
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/45 mt-3">
                        Counts from our own brain, {brainFacts.asAt}.
                    </p>
                </div>
            </section>

            {/* Problems */}
            <section className="px-6 py-28">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="01" title="Why a business needs one" note="What goes wrong without it" />
                    <div className="grid md:grid-cols-2 border-t border-l border-ink/15">
                        {problems.map((p) => (
                            <div key={p.title} className="border-b border-r border-ink/15 p-8">
                                <h3 className="text-xl font-bold mb-3">{p.title}</h3>
                                <p className="text-ink/60 leading-relaxed">{p.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What it holds */}
            <section className="px-6 py-28 bg-ink text-paper">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.4fr] gap-14">
                    <Reveal>
                        <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mb-6">
                            02 / What it holds
                        </p>
                        <h2 className="font-display text-5xl md:text-6xl leading-[0.95] tracking-[0.02em]">
                            Seven kinds
                            <br />
                            of knowledge.
                            <br />
                            One graph.
                        </h2>
                        <p className="text-paper/60 mt-6 max-w-md leading-relaxed">
                            The value is in the links. A rule is attached to the client it applies to, the routine
                            that uses it and the person who decided it, so nothing has to be remembered or explained
                            twice.
                        </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="border-t border-paper/20">
                            {(Object.keys(brainGroups) as BrainGroup[])
                                .filter((g) => g !== "core")
                                .map((g) => (
                                    <div
                                        key={g}
                                        className="grid grid-cols-[auto_1fr] md:grid-cols-[220px_1fr] gap-4 py-5 border-b border-paper/10 items-baseline"
                                    >
                                        <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider">
                                            <span
                                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                                style={{ background: brainGroups[g].color }}
                                            />
                                            {brainGroups[g].label}
                                        </span>
                                        <span className="text-paper/70 text-sm col-span-2 md:col-span-1">
                                            {brainGroups[g].blurb}
                                        </span>
                                    </div>
                                ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* How it is built */}
            <section className="px-6 py-28">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="03" title="How it gets built" note="Inside the four stages of an engagement" />
                    {stages.map((m, i) => (
                        <Reveal key={m.index} delay={i * 0.05}>
                            <div className="group grid md:grid-cols-[110px_1fr] gap-6 md:gap-10 py-10 border-b border-ink/10 items-start">
                                <span className="font-display text-6xl md:text-7xl text-ink/15 group-hover:text-primary transition-colors leading-none">
                                    {m.index}
                                </span>
                                <div className="max-w-2xl">
                                    <h3 className="text-2xl font-bold mb-3">{m.title}</h3>
                                    <p className="text-ink/60 leading-relaxed">{m.body}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                    <Link
                        href="/forward-deployed-engineering"
                        className="inline-block mt-10 font-mono text-xs uppercase tracking-widest border border-ink/30 px-6 py-3 hover:bg-ink hover:text-paper transition-colors"
                    >
                        What is forward deployed engineering? →
                    </Link>
                </div>
            </section>

            {/* A day with it */}
            <section className="px-6 py-28 border-t border-ink/10">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="04" title="What changes for you" note="A working day with a brain" />
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/15">
                        {day.map((d, i) => (
                            <div key={d.title} className="border-b border-r border-ink/15 p-8">
                                <span className="font-mono text-[10px] text-primary tracking-[0.25em]">
                                    B-{String(i + 1).padStart(2, "0")}
                                </span>
                                <h3 className="text-xl font-bold mt-4 mb-3">{d.title}</h3>
                                <p className="text-ink/60 text-sm leading-relaxed">{d.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Guardrails */}
            <section className="px-6 py-28 bg-ink text-paper">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.4fr] gap-14">
                    <Reveal>
                        <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mb-6">
                            05 / Who is in control
                        </p>
                        <h2 className="font-display text-5xl md:text-6xl leading-[0.95] tracking-[0.02em]">
                            It drafts.
                            <br />
                            You approve.
                        </h2>
                        <p className="text-paper/60 mt-6 max-w-md leading-relaxed">
                            A brain that knows this much needs hard limits. These are built in as rules the system
                            cannot step over, not as good intentions.
                        </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="border-t border-paper/20">
                            {guardrails.map(([k, v]) => (
                                <div
                                    key={k}
                                    className="grid md:grid-cols-[240px_1fr] gap-2 md:gap-6 py-5 border-b border-paper/10 text-sm"
                                >
                                    <span className="font-bold text-paper">{k}</span>
                                    <span className="text-paper/65">{v}</span>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="px-6 py-28">
                <div className="max-w-4xl mx-auto">
                    <SectionHead index="06" title="Questions" />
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

            <CtaBand text="One call. We find the workflow that costs you the most and show you what a brain for your business would hold. You get a one-page audit whether or not we ever work together." />
        </div>
    );
}
