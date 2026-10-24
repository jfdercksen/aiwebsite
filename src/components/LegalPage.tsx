export type LegalSection = {
    title: string;
    body: React.ReactNode;
};

export default function LegalPage({
    eyebrow,
    title,
    updated,
    sections,
}: {
    eyebrow: string;
    title: string;
    updated: string;
    sections: LegalSection[];
}) {
    return (
        <div className="min-h-screen bg-paper text-ink pt-32 pb-24 px-6">
            <article className="max-w-3xl mx-auto">
                <div className="border-b border-ink/20 pb-8 mb-12">
                    <span className="font-mono text-primary text-xs tracking-widest uppercase">{eyebrow}</span>
                    <h1 className="font-display! text-6xl md:text-7xl tracking-[0.03em] leading-none mt-4">{title}</h1>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/45 mt-6">
                        Last updated {updated}
                    </p>
                </div>

                <div className="space-y-12">
                    {sections.map((section, i) => (
                        <section key={section.title}>
                            <h2 className="flex items-baseline gap-4 font-display! text-3xl tracking-[0.03em] leading-none mb-5">
                                <span className="font-mono text-primary text-xs tracking-widest">
                                    {String(i + 1).padStart(2, "0")} /
                                </span>
                                {section.title}
                            </h2>
                            <div className="space-y-4 text-ink/75 leading-relaxed [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
                                {section.body}
                            </div>
                        </section>
                    ))}
                </div>
            </article>
        </div>
    );
}
