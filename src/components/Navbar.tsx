"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Why FDE", href: "/#why" },
    { name: "Process", href: "/#process" },
    { name: "Results", href: "/#results" },
    { name: "30-Day Deployment", href: "/audit" },
    { name: "FAQ", href: "/#faq" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 border-b",
                scrolled
                    ? "bg-paper/90 backdrop-blur-md border-ink/15 py-3"
                    : "bg-paper border-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link href="/" className="flex items-baseline gap-3">
                    <span className="font-display text-2xl tracking-[0.06em] text-ink">
                        AI DYNAMIC <span className="text-primary">ADVISORY</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-ink/50 hover:text-primary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="/#book"
                        className="bg-primary text-white font-mono font-bold text-xs uppercase tracking-widest px-6 py-2.5 hover:bg-ink transition-colors"
                    >
                        Book 10-Min Audit
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-ink" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-paper border-t border-b border-ink/15 p-8 md:hidden shadow-xl"
                    >
                        <div className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-lg font-medium py-2 border-b border-ink/10 text-ink"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                href="/#book"
                                className="mt-4 px-6 py-3 bg-primary text-white font-mono font-bold uppercase tracking-widest text-center"
                                onClick={() => setIsOpen(false)}
                            >
                                Book 10-Min Audit
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
