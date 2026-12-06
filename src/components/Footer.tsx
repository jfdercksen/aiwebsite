import Link from "next/link";
import { site } from "@/lib/site";
import type { Menu, MenuLink } from "./LayoutWrapper";

function Col({ title, href, links }: { title: string; href: string; links: MenuLink[] }) {
    return (
        <div>
            <Link href={href} className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 hover:text-primary">
                {title}
            </Link>
            <ul className="space-y-2.5 text-sm mt-5">
                {links.map((l) => (
                    <li key={l.href}>
                        <Link href={l.href} className="text-ink/70 hover:text-primary transition-colors">
                            {l.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Footer({ menu }: { menu: Menu }) {
    const a = site.address;
    return (
        <footer className="border-t border-ink/15 bg-paper text-ink">
            <Link
                href="/contact"
                className="group block border-b border-ink/15 px-6 py-14 hover:bg-ink hover:text-paper transition-colors"
            >
                <div className="max-w-7xl mx-auto flex items-baseline justify-between gap-6">
                    <span className="font-display text-[clamp(3rem,8vw,7rem)] leading-none tracking-[0.02em]">
                        BOOK THE CALL
                    </span>
                    <span className="font-display text-[clamp(3rem,8vw,7rem)] leading-none text-primary">→</span>
                </div>
            </Link>

            <div className="px-6 py-16">
                <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] gap-10">
                    <div className="col-span-2 lg:col-span-1">
                        <Link href="/" className="font-display text-2xl tracking-[0.06em]">
                            AI DYNAMIC <span className="text-primary">ADVISORY</span>
                        </Link>
                        <p className="text-ink/60 max-w-xs mt-5 leading-relaxed text-sm">
                            AI automation and forward deployed engineering for South African businesses. We build,
                            connect and run your AI, and prove it in numbers.
                        </p>
                        <address className="not-italic font-mono text-sm text-ink/65 mt-6 space-y-2">
                            <a href={`mailto:${site.email}`} className="block hover:text-primary">
                                {site.email}
                            </a>
                            <a href={`tel:${site.phoneIntl}`} className="block hover:text-primary">
                                {site.phone}
                            </a>
                            <span className="block leading-relaxed">
                                {a.street},
                                <br />
                                {a.locality}, {a.region}, {a.postalCode}
                            </span>
                        </address>
                    </div>
                    <Col title="Services" href="/services" links={menu.services} />
                    <Col title="Industries" href="/industries" links={menu.industries} />
                    <Col title="Products" href="/products" links={menu.products} />
                    <Col
                        title="Company"
                        href="/about"
                        links={[
                            { name: "About us", href: "/about" },
                            { name: "Our work", href: "/work" },
                            { name: "The company brain", href: "/company-brain" },
                            { name: "Forward deployed engineering", href: "/forward-deployed-engineering" },
                            { name: "The 30-day deployment", href: "/audit" },
                            { name: "Insights", href: "/insights" },
                            { name: "Contact", href: "/contact" },
                        ]}
                    />
                </div>
                <div className="max-w-7xl mx-auto mt-14 pt-8 border-t border-ink/15 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">
                    <div>© {new Date().getFullYear()} Ai Dynamic Advisory. All rights reserved.</div>
                    <div className="flex flex-wrap gap-6 justify-center">
                        <a href={site.social[0]} rel="noopener" className="hover:text-primary">LinkedIn</a>
                        <a href={site.social[1]} rel="noopener" className="hover:text-primary">Facebook</a>
                        <a href={site.social[3]} rel="noopener" className="hover:text-primary">YouTube</a>
                        <Link href="/privacy" className="hover:text-primary">Privacy</Link>
                        <Link href="/terms" className="hover:text-primary">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
