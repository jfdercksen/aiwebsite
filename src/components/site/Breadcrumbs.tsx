import Link from "next/link";

export default function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
    return (
        <nav aria-label="Breadcrumb" className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">
            <ol className="flex flex-wrap gap-2">
                {trail.map((t, i) => (
                    <li key={t.path} className="flex gap-2">
                        {i < trail.length - 1 ? (
                            <>
                                <Link href={t.path} className="hover:text-primary transition-colors">
                                    {t.name}
                                </Link>
                                <span aria-hidden>/</span>
                            </>
                        ) : (
                            <span aria-current="page" className="text-ink/70">
                                {t.name}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
