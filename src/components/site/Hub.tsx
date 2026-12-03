import Link from "next/link";
import JsonLd from "@/components/site/JsonLd";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { breadcrumbSchema } from "@/lib/schema";

export type HubItem = { href: string; title: string; body: string; tag?: string };

export default function Hub({
    name,
    path,
    eyebrow,
    h1,
    lead,
    items,
    children,
}: {
    name: string;
    path: string;
    eyebrow: string;
    h1: string;
    lead: string;
    items: HubItem[];
    children?: React.ReactNode;
}) {
    const trail = [
        { name: "Home", path: "/" },
        { name, path },
    ];
    return (
        <div className="bg-paper text-ink">
            <JsonLd data={breadcrumbSchema(trail)} />
            <section className="blueprint-light px-6 pt-32 md:pt-40 pb-16 border-b border-ink/10">
                <div className="max-w-7xl mx-auto">
                    <Breadcrumbs trail={trail} />
                    <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mt-8 mb-6">{eyebrow}</p>
                    <h1 className="font-display leading-[0.95] tracking-[0.01em] text-[clamp(3rem,7vw,6rem)] max-w-5xl">
                        {h1}
                    </h1>
                    <p className="text-ink/70 text-lg leading-relaxed max-w-2xl mt-8">{lead}</p>
                </div>
            </section>
            <section className="px-6 py-20">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-ink/15">
                    {items.map((it, i) => (
                        <Link
                            key={it.href}
                            href={it.href}
                            className="group border-b border-r border-ink/15 p-8 md:p-10 hover:bg-ink hover:text-paper transition-colors flex flex-col"
                        >
                            <span className="font-mono text-[10px] text-primary tracking-[0.25em] uppercase">
                                {it.tag ?? String(i + 1).padStart(2, "0")}
                            </span>
                            <h2 className="text-2xl font-bold mt-4 mb-3">{it.title}</h2>
                            <p className="text-ink/60 group-hover:text-paper/65 leading-relaxed text-sm flex-1">{it.body}</p>
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] mt-6 text-primary">
                                Read more →
                            </span>
                        </Link>
                    ))}
                </div>
            </section>
            {children}
        </div>
    );
}
