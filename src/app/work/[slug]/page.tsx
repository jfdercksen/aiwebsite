import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/site/JsonLd";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import CtaBand from "@/components/site/CtaBand";
import SectionHead from "@/components/fde/SectionHead";
import { breadcrumbSchema } from "@/lib/schema";
import { labelFor } from "@/content";
import { work } from "@/content/work";

export const dynamicParams = false;

export function generateStaticParams() {
    return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const w = work.find((x) => x.slug === slug);
    if (!w) return {};
    const path = `/work/${w.slug}`;
    return {
        title: w.metaTitle,
        description: w.description,
        alternates: { canonical: path },
        openGraph: { title: w.metaTitle, description: w.description, url: path, type: "article" },
    };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const w = work.find((x) => x.slug === slug);
    if (!w) notFound();
    const path = `/work/${w.slug}`;
    const trail = [
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
        { name: w.sector, path },
    ];
    return (
        <div className="bg-paper text-ink">
            <JsonLd data={[breadcrumbSchema(trail)]} />
            <section className="blueprint-light px-6 pt-32 md:pt-40 pb-16 border-b border-ink/10">
                <div className="max-w-7xl mx-auto">
                    <Breadcrumbs trail={trail} />
                    <div className="grid lg:grid-cols-[1.6fr_auto] gap-12 items-end mt-8">
                        <div>
                            <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mb-6">
                                Case study / {w.sector}
                            </p>
                            <h1 className="font-display leading-[0.95] tracking-[0.01em] text-[clamp(2.6rem,5.5vw,5rem)]">
                                {w.title}
                            </h1>
                        </div>
                        <div className="lg:text-right lg:pl-10 lg:border-l border-ink/20">
                            <div className="font-display text-7xl md:text-8xl leading-none">{w.stat}</div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mt-3">
                                {w.statLabel}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 py-20">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.6fr] gap-12">
                    <SectionHead index="01" title="The problem" />
                    <div className="space-y-5 text-lg text-ink/70 leading-relaxed max-w-3xl">
                        {w.challenge.map((p) => (
                            <p key={p}>{p}</p>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 py-20 bg-ink text-paper">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-baseline gap-4 border-b border-paper/20 pb-5 mb-14">
                        <span className="font-mono text-primary text-xs tracking-widest">02 /</span>
                        <h2 className="font-display text-4xl md:text-5xl tracking-[0.03em] leading-none">What we built</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-12">
                        {w.built.map((c, i) => (
                            <div key={c.title}>
                                <span className="font-mono text-primary text-xs tracking-widest">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <h3 className="text-xl font-bold mt-3 mb-3">{c.title}</h3>
                                <p className="text-paper/60 leading-relaxed">{c.body}</p>
                            </div>
                        ))}
                    </div>
                    <ul className="flex flex-wrap gap-2 mt-16 pt-8 border-t border-paper/15">
                        {w.stack.map((t) => (
                            <li key={t} className="font-mono text-xs border border-paper/25 px-3 py-2 text-paper/75">
                                {t}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="px-6 py-20">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.6fr] gap-12">
                    <SectionHead index="03" title="The result" />
                    <ul className="max-w-3xl">
                        {w.results.map((r) => (
                            <li key={r} className="flex gap-4 py-5 border-b border-ink/10 text-lg text-ink/75 leading-relaxed">
                                <span className="text-primary font-mono">→</span>
                                {r}
                            </li>
                        ))}
                    </ul>
                </div>
                {w.services.length > 0 && (
                    <div className="max-w-7xl mx-auto mt-16">
                        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-5">
                            Services behind this work
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {w.services.map((s) => (
                                <Link
                                    key={s}
                                    href={`/services/${s}`}
                                    className="border border-ink/25 px-5 py-3 font-bold text-sm hover:bg-ink hover:text-paper transition-colors"
                                >
                                    {labelFor(`/services/${s}`)} <span className="text-primary">→</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </section>
            <CtaBand text="Have a workflow like this one? Ten minutes on a call and you get a one-page audit of it, free." />
        </div>
    );
}
