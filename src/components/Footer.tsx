import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black text-white">
            {/* Oversized CTA band */}
            <Link
                href="/#book"
                className="group block border-b border-white/10 px-6 py-16 hover:bg-white/[0.02] transition-colors"
            >
                <div className="max-w-7xl mx-auto flex items-baseline justify-between gap-6">
                    <span className="font-display text-[clamp(3rem,8vw,7rem)] leading-none tracking-[0.02em] group-hover:text-primary transition-colors">
                        BOOK THE CALL
                    </span>
                    <span className="font-display text-[clamp(3rem,8vw,7rem)] leading-none text-primary">
                        →
                    </span>
                </div>
            </Link>

            <div className="px-6 py-16">
                <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
                    <div>
                        <Link href="/" className="font-display text-2xl tracking-[0.06em]">
                            AI DYNAMIC <span className="text-primary">ADVISORY</span>
                        </Link>
                        <p className="text-white/40 max-w-sm mt-6 leading-relaxed text-sm">
                            Forward-deployed AI engineering for medium and enterprise businesses.
                            One workflow at a time, from audit to trusted production system.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/35 mb-6">
                            Index
                        </h4>
                        <ul className="space-y-3 font-mono text-sm">
                            <li><Link href="/#why" className="text-white/60 hover:text-primary transition-colors">01 / The Gap</Link></li>
                            <li><Link href="/#process" className="text-white/60 hover:text-primary transition-colors">02 / The Method</Link></li>
                            <li><Link href="/#results" className="text-white/60 hover:text-primary transition-colors">04 / Deployments</Link></li>
                            <li><Link href="/audit" className="text-white/60 hover:text-primary transition-colors">The 30-Day Deployment ↗</Link></li>
                            <li><Link href="/#faq" className="text-white/60 hover:text-primary transition-colors">06 / Questions</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/35 mb-6">
                            Contact
                        </h4>
                        <ul className="space-y-3 font-mono text-sm text-white/60">
                            <li>
                                <a href="mailto:ai@aiautomations.co.za" className="hover:text-primary transition-colors">
                                    ai@aiautomations.co.za
                                </a>
                            </li>
                            <li>
                                <a href="tel:0878083454" className="hover:text-primary transition-colors">
                                    087 808 3454
                                </a>
                            </li>
                            <li className="leading-relaxed">
                                128 Oxford Street, Ferndale,
                                <br />
                                Sandton, Gauteng, 2194
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/25">
                    <div>© 2026 Ai Dynamic Advisory — All rights reserved</div>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-primary transition-colors">Privacy</a>
                        <a href="#" className="hover:text-primary transition-colors">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
