import Link from "next/link";

export default function NotFound() {
    return (
        <div className="bg-paper text-ink blueprint-light min-h-[80vh] px-6 pt-40 pb-24">
            <div className="max-w-3xl mx-auto">
                <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mb-6">Error 404</p>
                <h1 className="font-display text-7xl md:text-8xl leading-[0.9]">This page has moved or never existed</h1>
                <p className="text-ink/65 text-lg mt-8 leading-relaxed">
                    The site was rebuilt recently. Try one of these instead.
                </p>
                <div className="flex flex-wrap gap-3 mt-8">
                    {[
                        ["/", "Home"],
                        ["/services", "Services"],
                        ["/work", "Our work"],
                        ["/insights", "Insights"],
                        ["/contact", "Contact"],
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
        </div>
    );
}
