export default function SectionHead({
    index,
    title,
    note,
}: {
    index: string;
    title: string;
    note?: string;
}) {
    return (
        <div className="flex items-end justify-between gap-6 border-b border-ink/20 pb-5 mb-14">
            <div className="flex items-baseline gap-4">
                <span className="font-mono text-primary text-xs tracking-widest">{index} /</span>
                <h2 className="font-display text-4xl md:text-5xl tracking-[0.03em] text-ink leading-none">
                    {title}
                </h2>
            </div>
            {note && (
                <span className="hidden md:block font-mono text-[10px] uppercase tracking-[0.25em] text-ink/40 pb-1">
                    {note}
                </span>
            )}
        </div>
    );
}
