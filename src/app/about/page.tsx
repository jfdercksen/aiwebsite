import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/site/JsonLd";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import SectionHead from "@/components/fde/SectionHead";
import CtaBand from "@/components/site/CtaBand";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
    title: "About Ai Dynamic Advisory, Johannesburg",
    description:
        "Ai Dynamic Advisory is a forward deployed engineering company in Randburg, Johannesburg. We build, connect and run AI automation for South African businesses.",
    alternates: { canonical: "/about" },
};

const trail = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
];

const hats = [
    {
        title: "Consultant",
        body: "We sit with the people who do the work, map what really happens, cost it, and pick the workflow where automation pays back first.",
    },
    {
        title: "Product manager",
        body: "We turn that into a roadmap with a baseline, a scope per sprint and a number we both agree counts as success.",
    },
    {
        title: "Engineer",
        body: "We build it, connect it to the systems you already run, and stay on to operate it. The person who advised you is the person who ships it.",
    },
];

const ownership = [
    ["Your data", "You", "It stays in your environment or in our private hosting, under your access rules."],
    ["Your brand and results", "You", "Everything we produce for you, and every number it moves, is yours."],
    ["The engine", "Us", "The automation platform, hosting, secrets vault and monitoring. We run it so you do not have to."],
    ["Approvals", "You", "Sensitive steps wait for a short yes from a named person on your side."],
];

const estate = [
    ["5", "servers we own and run"],
    ["7", "hosted CRM instances"],
    ["106", "lead automations built"],
    ["9", "case studies published"],
];

export default function AboutPage() {
    return (
        <div className="bg-paper text-ink">
            <JsonLd data={breadcrumbSchema(trail)} />
            <section className="blueprint-light px-6 pt-32 md:pt-40 pb-20 border-b border-ink/10">
                <div className="max-w-7xl mx-auto">
                    <Breadcrumbs trail={trail} />
                    <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mt-8 mb-6">
                        About / Randburg, Johannesburg
                    </p>
                    <h1 className="font-display leading-[0.92] tracking-[0.01em] text-[clamp(3rem,7vw,6.25rem)] max-w-5xl">
                        Your engineer, deployed inside your business
                    </h1>
                    <p className="text-ink/70 text-lg leading-relaxed max-w-2xl mt-8">
                        Ai Dynamic Advisory is a forward deployed engineering company. We do not hand over a report
                        and leave. One engineer works inside your business, builds the AI automation, connects it to
                        your systems, runs it as a managed service, and proves the result in numbers.
                    </p>
                </div>
            </section>

            <section className="px-6 py-24">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="01" title="One person, three hats" />
                    <div className="grid md:grid-cols-3 border-t border-l border-ink/15">
                        {hats.map((h, i) => (
                            <div key={h.title} className="border-b border-r border-ink/15 p-8 md:p-10">
                                <span className="font-mono text-primary text-xs tracking-widest">0{i + 1}</span>
                                <h3 className="text-2xl font-bold mt-4 mb-3">{h.title}</h3>
                                <p className="text-ink/60 leading-relaxed">{h.body}</p>
                            </div>
                        ))}
                    </div>
                    <p className="mt-10 text-ink/65 max-w-3xl leading-relaxed">
                        Advice is part of what we do. The difference is that we stay until the system is trusted in
                        production. Read more about{" "}
                        <Link href="/forward-deployed-engineering" className="text-primary font-bold hover:underline">
                            forward deployed engineering
                        </Link>{" "}
                        and how the{" "}
                        <Link href="/audit" className="text-primary font-bold hover:underline">
                            30-day deployment
                        </Link>{" "}
                        works.
                    </p>
                </div>
            </section>

            <section className="px-6 py-24 bg-ink text-paper">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-baseline gap-4 border-b border-paper/20 pb-5 mb-10">
                        <span className="font-mono text-primary text-xs tracking-widest">02 /</span>
                        <h2 className="font-display text-4xl md:text-5xl tracking-[0.03em] leading-none">Who owns what</h2>
                    </div>
                    {ownership.map(([what, who, note]) => (
                        <div key={what} className="grid md:grid-cols-[1fr_120px_2fr] gap-2 md:gap-8 py-6 border-b border-paper/15">
                            <span className="text-xl font-bold">{what}</span>
                            <span className="font-mono text-primary text-sm uppercase tracking-widest pt-1">{who}</span>
                            <span className="text-paper/60 leading-relaxed">{note}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="px-6 py-24">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index="03" title="What we run" note="Our own infrastructure, in numbers" />
                    <div className="grid grid-cols-2 md:grid-cols-4 border-y border-ink/20 divide-x divide-ink/20">
                        {estate.map(([n, l]) => (
                            <div key={l} className="py-8 px-6">
                                <div className="font-display text-6xl">{n}</div>
                                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50 mt-2">{l}</div>
                            </div>
                        ))}
                    </div>
                    <p className="mt-10 text-ink/65 max-w-3xl leading-relaxed">
                        We host our own automation platform, databases and password vault, with nightly off-site
                        backups. Every build is walked end to end in a real browser against a written journey list
                        before a client sees it. We work on site across Johannesburg, Sandton, Pretoria and the rest
                        of Gauteng, and remotely for clients anywhere in South Africa.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-8">
                        {[
                            ["/services", "What we do"],
                            ["/work", "Our work"],
                            ["/products", "Products we built"],
                        ].map(([href, label]) => (
                            <Link
                                key={href}
                                href={href}
                                className="border border-ink/25 px-5 py-3 font-bold text-sm hover:bg-ink hover:text-paper transition-colors"
                            >
                                {label} <span className="text-primary">→</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            <CtaBand />
        </div>
    );
}
