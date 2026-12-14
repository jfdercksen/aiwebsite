import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, LayoutDashboard, MessageCircle, PhoneCall, ShieldCheck, Smartphone } from "lucide-react";
import KeyTapForm from "@/components/KeyTapForm";
import { site } from "@/lib/site";

// Ad landing page for KeyTap. The full product page is /products/keytap, so this one stays out of
// search results and the sitemap to avoid two pages competing for the same search.
export const metadata: Metadata = {
    title: "KeyTap: your dealership on every client's keyring",
    description:
        "A small tag on the car keys. Your client taps it with a phone and gets roadside help, service booking and warranty details with your dealership. See the demo.",
    alternates: { canonical: "/products/keytap" },
    robots: { index: false, follow: true },
};

// A made-up dealership on the live KeyTap platform, safe to show anyone.
const demoUrl = "https://tap.aiautomations.co.za/k/keytapdemo";

const clientGets = [
    {
        icon: PhoneCall,
        title: "Roadside help",
        body: "If they break down, your roadside number is one tap away. No searching next to the road.",
    },
    {
        icon: CalendarCheck,
        title: "Book a service",
        body: "The booking request comes to your workshop, not to whoever shows up first in a search.",
    },
    {
        icon: ShieldCheck,
        title: "Warranty and service history",
        body: "When the next service is due and how long the warranty still runs, for that specific car.",
    },
    {
        icon: MessageCircle,
        title: "Reach you directly",
        body: "Your numbers and a WhatsApp button, on the keys they carry every day.",
    },
];

const steps = [
    {
        n: "01",
        title: "We make the tags for you",
        body: "Each tag is 3D printed with a chip inside and linked to one client's car.",
    },
    {
        n: "02",
        title: "You hand it over with the keys",
        body: "Your client taps it on their phone and their own page opens. No app, nothing to download.",
    },
    {
        n: "03",
        title: "You see every client and car",
        body: "Log in to see every client, every car's history and the bookings coming in.",
    },
];

const cta =
    "inline-flex items-center justify-center gap-2 bg-primary text-white font-mono font-bold text-sm uppercase tracking-widest px-7 py-4 hover:bg-ink transition-colors";
const ctaGhost =
    "inline-flex items-center justify-center gap-2 border border-ink/30 text-ink font-mono font-bold text-sm uppercase tracking-widest px-7 py-4 hover:border-primary hover:text-primary transition-colors";

export default function KeyTapLandingPage() {
    return (
        <div className="bg-paper text-ink">
            {/* Minimal top bar, no nav: this page has one job */}
            <header className="border-b border-ink/15">
                <div className="px-5 py-4 flex justify-between items-center max-w-6xl mx-auto gap-4">
                    <Link href="/" className="font-display text-xl md:text-2xl tracking-[0.06em] leading-none">
                        AI DYNAMIC <span className="text-primary">ADVISORY</span>
                    </Link>
                    <a
                        href="#demo"
                        className="shrink-0 bg-primary text-white font-mono font-bold text-[11px] uppercase tracking-widest px-4 py-2.5 hover:bg-ink transition-colors"
                    >
                        Get the demo
                    </a>
                </div>
            </header>

            {/* Hero */}
            <section className="blueprint-light px-5 pt-12 md:pt-20 pb-16">
                <div className="max-w-6xl mx-auto grid md:grid-cols-[1.2fr_0.8fr] gap-10 md:gap-14 items-center">
                    <div>
                        <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mb-6">
                            KeyTap // for dealerships and workshops
                        </p>
                        <h1 className="font-display leading-[0.92] tracking-[0.01em] text-[clamp(3.2rem,9vw,6.5rem)]">
                            Your dealership
                            <br />
                            on every client&apos;s
                            <br />
                            <span className="text-primary">keyring.</span>
                        </h1>
                        <p className="text-ink/65 text-lg max-w-xl mt-7 mb-9 leading-relaxed">
                            KeyTap is a small tag that goes on the car keys. Your client taps it on their
                            phone and gets roadside help, service booking and their warranty details, all
                            with your dealership.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <a href="#demo" className={cta}>
                                Send me the demo
                                <ArrowRight className="w-5 h-5" />
                            </a>
                            <a href={demoUrl} target="_blank" rel="noopener" className={ctaGhost}>
                                <Smartphone className="w-5 h-5" />
                                Try the demo now
                            </a>
                        </div>
                        <p className="font-mono text-ink/45 text-[11px] uppercase tracking-[0.15em] mt-5">
                            A free pilot is available for dealerships.
                        </p>
                    </div>
                    <div className="mx-auto w-full max-w-[320px]">
                        <video
                            className="w-full aspect-[9/16] bg-ink border border-ink/25 shadow-[8px_8px_0_rgba(23,21,15,0.12)]"
                            controls
                            playsInline
                            preload="none"
                            poster="/keytap/poster-theko.jpg"
                        >
                            <source src="/keytap/keytap-theko-v2.mp4" type="video/mp4" />
                        </video>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45 mt-3 text-center">
                            40 seconds: what a tap does
                        </p>
                    </div>
                </div>
            </section>

            {/* What the client gets */}
            <section className="px-5 py-16 md:py-20 border-t border-ink/10">
                <div className="max-w-6xl mx-auto">
                    <h2 className="font-display text-5xl md:text-6xl leading-[0.95] tracking-[0.02em] mb-10">
                        What one tap gives your client<span className="text-primary">.</span>
                    </h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/15 border border-ink/15">
                        {clientGets.map(({ icon: Icon, title, body }) => (
                            <div key={title} className="bg-paper p-6">
                                <Icon className="w-7 h-7 text-primary mb-4" />
                                <h3 className="font-bold text-lg mb-2">{title}</h3>
                                <p className="text-ink/60 text-sm leading-relaxed">{body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What the dealer gets */}
            <section className="px-5 py-16 md:py-20 border-t border-ink/10 bg-ink text-paper">
                <div className="max-w-6xl mx-auto grid md:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
                    <div>
                        <LayoutDashboard className="w-9 h-9 text-primary mb-5" />
                        <h2 className="font-display text-5xl md:text-6xl leading-[0.95] tracking-[0.02em]">
                            And what it gives you<span className="text-primary">.</span>
                        </h2>
                    </div>
                    <div className="space-y-5 text-paper/75 leading-relaxed">
                        <p>
                            After the sale, most clients drift to whichever workshop they find first.
                            KeyTap keeps your dealership in their hand for the whole life of the car.
                        </p>
                        <p>
                            On your side you log in and see every client, every car&apos;s service history,
                            the bookings coming in and how often the tags are used. If a client loses a
                            keyring, you switch that tag off and link a new one.
                        </p>
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section className="px-5 py-16 md:py-20 border-t border-ink/10">
                <div className="max-w-6xl mx-auto">
                    <h2 className="font-display text-5xl md:text-6xl leading-[0.95] tracking-[0.02em] mb-10">
                        How it works<span className="text-primary">.</span>
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {steps.map((step) => (
                            <div key={step.n} className="border-t-2 border-ink pt-5">
                                <p className="font-mono text-primary text-sm tracking-[0.2em] mb-3">{step.n}</p>
                                <h3 className="font-bold text-xl mb-2">{step.title}</h3>
                                <p className="text-ink/60 leading-relaxed">{step.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lead form */}
            <section id="demo" className="px-5 py-16 md:py-24 blueprint-light border-t border-ink/10 scroll-mt-4">
                <div className="max-w-xl mx-auto text-center">
                    <h2 className="font-display text-6xl md:text-7xl leading-[0.9] tracking-[0.02em] mb-5">
                        See it on your phone<span className="text-primary">.</span>
                    </h2>
                    <p className="text-ink/60 mb-9 leading-relaxed">
                        Leave your details and we will WhatsApp you the demo and show you how it would
                        look with your dealership&apos;s name, numbers and colours.
                    </p>
                    <KeyTapForm demoUrl={demoUrl} />
                </div>
            </section>

            <footer className="border-t border-ink/15 px-5 py-8">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-3 justify-between text-sm text-ink/55">
                    <p>
                        KeyTap is a product of {site.name}, {site.address.locality}.
                    </p>
                    <p className="flex flex-wrap gap-x-5 gap-y-1">
                        <a href={`tel:${site.phoneIntl}`} className="hover:text-primary">
                            {site.phone}
                        </a>
                        <a href={`mailto:${site.email}`} className="hover:text-primary">
                            {site.email}
                        </a>
                        <Link href="/products/keytap" className="hover:text-primary">
                            More about KeyTap
                        </Link>
                        <Link href="/privacy" className="hover:text-primary">
                            Privacy
                        </Link>
                    </p>
                </div>
            </footer>
        </div>
    );
}
