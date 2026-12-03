import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/site/JsonLd";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import CtaBand from "@/components/site/CtaBand";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { labelFor } from "@/content";
import { articles } from "@/content/articles";

export const dynamicParams = false;

export function generateStaticParams() {
    return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const a = articles.find((x) => x.slug === slug);
    if (!a) return {};
    const path = `/insights/${a.slug}`;
    return {
        title: a.title,
        description: a.description,
        alternates: { canonical: path },
        openGraph: { title: a.title, description: a.description, url: path, type: "article", publishedTime: a.date },
    };
}

const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const a = articles.find((x) => x.slug === slug);
    if (!a) notFound();
    const path = `/insights/${a.slug}`;
    const trail = [
        { name: "Home", path: "/" },
        { name: "Insights", path: "/insights" },
        { name: a.category, path },
    ];
    return (
        <div className="bg-paper text-ink">
            <JsonLd
                data={[
                    breadcrumbSchema(trail),
                    articleSchema({ title: a.title, description: a.description, path, date: a.date }),
                    ...(a.faqs?.length ? [faqSchema(a.faqs)] : []),
                ]}
            />
            <article>
                <header className="blueprint-light px-6 pt-32 md:pt-40 pb-14 border-b border-ink/10">
                    <div className="max-w-4xl mx-auto">
                        <Breadcrumbs trail={trail} />
                        <h1 className="font-display leading-[0.95] tracking-[0.01em] text-[clamp(2.6rem,5.5vw,4.75rem)] mt-8">
                            {a.title}
                        </h1>
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50 mt-6">
                            <time dateTime={a.date}>{fmt(a.date)}</time> / {a.readMins} min read / Ai Dynamic Advisory
                        </p>
                    </div>
                </header>
                <div className="px-6 py-16">
                    <div className="max-w-3xl mx-auto">
                        <div className="border border-ink/25 bg-white p-7 md:p-9 shadow-[8px_8px_0_rgba(23,21,15,0.08)] mb-14">
                            <p className="font-mono text-primary text-[10px] uppercase tracking-[0.3em] mb-3">
                                The short answer
                            </p>
                            <p className="text-lg leading-relaxed text-ink/85">{a.answer}</p>
                        </div>
                        {a.sections.map((s) => (
                            <section key={s.h2} className="mb-12">
                                <h2 className="text-2xl md:text-3xl font-bold mb-5 leading-tight">{s.h2}</h2>
                                {s.paragraphs.map((p) => (
                                    <p key={p} className="text-ink/75 leading-relaxed text-[17px] mb-5">
                                        {p}
                                    </p>
                                ))}
                                {s.bullets && (
                                    <ul className="space-y-3 mb-5">
                                        {s.bullets.map((b) => (
                                            <li key={b} className="flex gap-3 text-ink/75 leading-relaxed text-[17px]">
                                                <span className="text-primary font-mono shrink-0">→</span>
                                                <span>{b}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {s.table && (
                                    <div className="overflow-x-auto border border-ink/20 bg-white mb-5">
                                        <table className="w-full text-sm text-left">
                                            <thead className="bg-ink text-paper font-mono text-[10px] uppercase tracking-[0.15em]">
                                                <tr>
                                                    {s.table.head.map((h) => (
                                                        <th key={h} className="px-4 py-3 font-normal">
                                                            {h}
                                                        </th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {s.table.rows.map((r, i) => (
                                                    <tr key={i} className="border-t border-ink/10">
                                                        {r.map((c, j) => (
                                                            <td key={j} className="px-4 py-3 text-ink/75 align-top">
                                                                {c}
                                                            </td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </section>
                        ))}
                        {a.faqs && a.faqs.length > 0 && (
                            <section className="mb-12">
                                <h2 className="text-2xl md:text-3xl font-bold mb-3">Common questions</h2>
                                {a.faqs.map((f) => (
                                    <div key={f.q} className="py-6 border-b border-ink/10">
                                        <h3 className="text-lg font-bold mb-2">{f.q}</h3>
                                        <p className="text-ink/70 leading-relaxed">{f.a}</p>
                                    </div>
                                ))}
                            </section>
                        )}
                        {a.related.length > 0 && (
                            <div className="flex flex-wrap gap-3 pt-4">
                                {a.related.map((href) => (
                                    <Link
                                        key={href}
                                        href={href}
                                        className="border border-ink/25 px-5 py-3 font-bold text-sm hover:bg-ink hover:text-paper transition-colors"
                                    >
                                        {labelFor(href)} <span className="text-primary">→</span>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </article>
            <CtaBand />
        </div>
    );
}
