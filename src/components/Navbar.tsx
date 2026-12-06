"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu as MenuIcon, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Menu, MenuLink } from "./LayoutWrapper";

type Group = { name: string; href: string; children?: MenuLink[] };

export default function Navbar({ menu }: { menu: Menu }) {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    const groups: Group[] = [
        { name: "The Brain", href: "/company-brain" },
        { name: "Services", href: "/services", children: menu.services },
        { name: "Industries", href: "/industries", children: menu.industries },
        { name: "Products", href: "/products", children: menu.products },
        { name: "Work", href: "/work" },
        { name: "Insights", href: "/insights" },
        { name: "About", href: "/about" },
    ];

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => setIsOpen(false), [pathname]);

    const top =
        "text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-ink/60 hover:text-primary transition-colors whitespace-nowrap";

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 border-b",
                scrolled ? "bg-paper/92 backdrop-blur-md border-ink/15 py-3" : "bg-paper border-transparent py-4"
            )}
        >
            <nav aria-label="Main" className="max-w-7xl mx-auto flex justify-between items-center">
                <Link href="/" className="font-display text-2xl tracking-[0.06em] text-ink" aria-label="Ai Dynamic Advisory home">
                    AI DYNAMIC <span className="text-primary">ADVISORY</span>
                </Link>

                <ul className="hidden lg:flex items-center gap-5 xl:gap-7">
                    {groups.map((g) => (
                        <li key={g.name} className="relative group">
                            <Link href={g.href} className={cn(top, "flex items-center gap-1 py-2")}>
                                {g.name}
                                {g.children && <ChevronDown size={12} aria-hidden />}
                            </Link>
                            {g.children && (
                                <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity absolute left-0 top-full pt-2 w-72">
                                    <ul className="bg-paper border border-ink/20 shadow-[8px_8px_0_rgba(23,21,15,0.08)] py-2">
                                        {g.children.map((c) => (
                                            <li key={c.href}>
                                                <Link
                                                    href={c.href}
                                                    className="block px-5 py-2.5 text-sm font-medium text-ink/75 hover:bg-ink hover:text-paper transition-colors"
                                                >
                                                    {c.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </li>
                    ))}
                    <li>
                        <Link
                            href="/contact"
                            className="bg-primary text-white font-mono font-bold text-xs uppercase tracking-widest px-5 xl:px-6 py-2.5 hover:bg-ink transition-colors whitespace-nowrap"
                        >
                            Free 10-min audit
                        </Link>
                    </li>
                </ul>

                <button
                    className="lg:hidden text-ink"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
                </button>
            </nav>

            {isOpen && (
                <div className="lg:hidden absolute top-full left-0 right-0 bg-paper border-t border-b border-ink/15 px-6 py-6 shadow-xl max-h-[80vh] overflow-y-auto">
                    <ul className="flex flex-col">
                        {groups.map((g) => (
                            <li key={g.name} className="border-b border-ink/10 py-3">
                                <Link href={g.href} className="text-lg font-bold text-ink block py-1">
                                    {g.name}
                                </Link>
                                {g.children && (
                                    <ul className="mt-1 mb-2">
                                        {g.children.map((c) => (
                                            <li key={c.href}>
                                                <Link href={c.href} className="block py-2 pl-3 text-ink/65">
                                                    {c.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                    <Link
                        href="/contact"
                        className="mt-6 block px-6 py-4 bg-primary text-white font-mono font-bold uppercase tracking-widest text-center"
                    >
                        Free 10-min audit
                    </Link>
                </div>
            )}
        </header>
    );
}
