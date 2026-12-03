import AuditForm from "@/components/AuditForm";

export default function CtaBand({ text }: { text?: string }) {
    return (
        <section id="book" className="px-6 py-24 blueprint-light border-t border-ink/10">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className="font-display text-6xl md:text-7xl leading-[0.9] tracking-[0.02em] mb-6">
                    Ten minutes<span className="text-primary">.</span>
                </h2>
                <p className="text-ink/60 mb-12 max-w-xl mx-auto leading-relaxed">
                    {text ??
                        "One call. We find the workflow that costs you the most, and you get a one-page audit whether or not we ever work together."}
                </p>
                <AuditForm />
            </div>
        </section>
    );
}
