import Link from "next/link";
import Reveal from "@/components/fde/Reveal";
import SectionHead from "@/components/fde/SectionHead";
import AuditForm from "@/components/AuditForm";
import JsonLd from "@/components/site/JsonLd";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { labelFor } from "@/content";
import type { LandingPage } from "@/content/types";

const hubs = {
    service: { name: "Services", path: "/services" },
    industry: { name: "Industries", path: "/industries" },
    product: { name: "Products", path: "/products" },
} as const;

export default function Landing({ page, path }: { page: LandingPage; path?: string }) {
    const hub = hubs[page.kind];
    const self = path ?? `${hub.path}/${page.slug}`;
    const trail = [
        { name: "Home", path: "/" },
        ...(path ? [] : [hub]),
        { name: page.nav, path: self },
    ];
    let n = 0;
    const idx = () => String(++n).padStart(2, "0");

    return (
        <div className="bg-paper text-ink">
            <JsonLd
                data={[
                    breadcrumbSchema(trail),
                    serviceSchema({ name: page.nav, description: page.description, path: self }),
                    faqSchema(page.faqs),
                ]}
            />

            {/* Hero */}
            <section className="blueprint-light px-6 pt-32 md:pt-40 pb-20 border-b border-ink/10">
                <div className="max-w-7xl mx-auto">
                    <Breadcrumbs trail={trail} />
                    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-12 items-end mt-8">
                        <div>
                            <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mb-6">
                                {page.eyebrow}
                                {page.status && (
                                    <span className="ml-4 border border-primary/50 px-2 py-1">{page.status}</span>
                                )}
                            </p>
                            <h1 className="font-display leading-[0.95] tracking-[0.01em] text-[clamp(2.9rem,6.5vw,5.75rem)]">
                                {page.h1}
                            </h1>
                        </div>
                        <div>
                            <p className="text-ink/70 text-lg leading-relaxed">{page.lead}</p>
                            <div className="flex flex-col sm:flex-row gap-4 mt-8">
                                <Link
                                    href="#book"
                                    className="bg-primary text-white font-mono font-bold text-xs uppercase tracking-widest px-7 py-4 text-center hover:bg-ink transition-colors"
                                >
                                    Book a free 10-minute audit
                                </Link>
                                <Link
                                    href="/work"
                                    className="border border-ink/30 font-mono text-xs uppercase tracking-widest px-7 py-4 text-center text-ink/70 hover:border-ink hover:text-ink transition-colors"
                                >
                                    See our work
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Problems */}
            <section className="px-6 py-24">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index={idx()} title={page.problemsTitle} />
                    <div className="grid md:grid-cols-2 border-t border-l border-ink/15">
                        {page.problems.map((c) => (
                            <div key={c.title} className="border-b border-r border-ink/15 p-8 md:p-10">
                                <h3 className="text-xl font-bold mb-3">{c.title}</h3>
                                <p className="text-ink/60 leading-relaxed">{c.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Deliverables */}
            <section className="px-6 py-24 bg-ink text-paper">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-baseline gap-4 border-b border-paper/20 pb-5 mb-14">
                        <span className="font-mono text-primary text-xs tracking-widest">{idx()} /</span>
                        <h2 className="font-display text-4xl md:text-5xl tracking-[0.03em] leading-none">
                            {page.deliverTitle}
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
                        {page.deliverables.map((c, i) => (
                            <Reveal key={c.title} delay={Math.min(i * 0.04, 0.2)}>
                                <span className="font-mono text-primary text-xs tracking-widest">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <h3 className="text-xl font-bold mt-3 mb-3">{c.title}</h3>
                                <p className="text-paper/60 leading-relaxed">{c.body}</p>
                            </Reveal>
                        ))}
                    </div>
                    {page.tools && page.tools.length > 0 && (
                        <div className="mt-16 pt-8 border-t border-paper/15">
                            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/45 mb-5">
                                Systems we connect
                            </p>
                            <ul className="flex flex-wrap gap-2">
                                {page.tools.map((t) => (
                                    <li key={t} className="font-mono text-xs border border-paper/25 px-3 py-2 text-paper/75">
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </section>

            {/* Steps */}
            <section className="px-6 py-24">
                <div className="max-w-7xl mx-auto">
                    <SectionHead index={idx()} title="How it works" />
                    {page.steps.map((s, i) => (
                        <Reveal key={s.title} delay={i * 0.05}>
                            <div className="group grid md:grid-cols-[110px_1fr] gap-4 md:gap-10 py-9 border-b border-ink/10 items-start">
                                <span className="font-display text-6xl text-ink/15 group-hover:text-primary transition-colors leading-none">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <div className="max-w-3xl">
                                    <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                                    <p className="text-ink/60 leading-relaxed">{s.body}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                    {page.pricing && (
                        <div className="mt-14 border border-ink/25 bg-white p-8 md:p-10 shadow-[8px_8px_0_rgba(23,21,15,0.08)] max-w-4xl">
                            <p className="font-mono text-primary text-[10px] uppercase tracking-[0.3em] mb-4">
                                What it costs
                            </p>
                            <p className="text-ink/75 leading-relaxed text-lg">{page.pricing}</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Proof */}
            {page.proof.length > 0 && (
                <section className="px-6 py-24 border-t border-ink/10">
                    <div className="max-w-7xl mx-auto">
                        <SectionHead index={idx()} title="Proof" note="Real deployments, real numbers" />
                        <div className="grid md:grid-cols-3 border-t border-l border-ink/15">
                            {page.proof.map((p) => {
                                const inner = (
                                    <>
                                        <div className="font-display text-6xl leading-none">{p.stat}</div>
                                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mt-3 mb-5">
                                            {p.label}
                                        </div>
                                        <p className="text-ink/60 leading-relaxed text-sm">{p.body}</p>
                                        {p.workSlug && (
                                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70 mt-5 inline-block">
                                                Read the case study →
                                            </span>
                                        )}
                                    </>
                                );
                                return p.workSlug ? (
                                    <Link
                                        key={p.label}
                                        href={`/work/${p.workSlug}`}
                                        className="border-b border-r border-ink/15 p-8 md:p-10 hover:bg-ink/[0.04] transition-colors block"
                                    >
                                        {inner}
                                    </Link>
                                ) : (
                                    <div key={p.label} className="border-b border-r border-ink/15 p-8 md:p-10">
                                        {inner}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* FAQ */}
            <section className="px-6 py-24">
                <div className="max-w-4xl mx-auto">
                    <SectionHead index={idx()} title="Questions" />
                    {page.faqs.map((f) => (
                        <details key={f.q} className="ledger group border-b border-ink/10">
                            <summary className="cursor-pointer list-none flex justify-between items-center gap-6 py-6 text-lg font-bold hover:text-primary transition-colors">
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

            {/* Related */}
            {page.related.length > 0 && (
                <section className="px-6 pb-24">
                    <div className="max-w-7xl mx-auto">
                        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-5">Related</p>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/15">
                            {page.related.map((href) => (
                                <Link
                                    key={href}
                                    href={href}
                                    className="border-b border-r border-ink/15 p-6 font-bold hover:bg-ink hover:text-paper transition-colors flex justify-between gap-4"
                                >
                                    {labelFor(href)}
                                    <span className="text-primary">→</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Book */}
            <section id="book" className="px-6 py-24 blueprint-light border-t border-ink/10">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="font-display text-6xl md:text-7xl leading-[0.9] tracking-[0.02em] mb-6">
                        Ten minutes<span className="text-primary">.</span>
                    </h2>
                    <p className="text-ink/60 mb-12 max-w-xl mx-auto leading-relaxed">
                        One call. We find the workflow that costs you the most, and you get a one-page audit
                        whether or not we ever work together.
                    </p>
                    <AuditForm />
                </div>
            </section>
        </div>
    );
}
