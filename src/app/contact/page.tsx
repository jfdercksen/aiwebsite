import type { Metadata } from "next";
import AuditForm from "@/components/AuditForm";
import JsonLd from "@/components/site/JsonLd";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
    title: "Contact Us: Book a Free 10-Minute AI Audit",
    description:
        "Talk to Ai Dynamic Advisory in Randburg, Johannesburg. Book a free 10-minute audit call and get a one-page plan for the workflow that costs you the most.",
    alternates: { canonical: "/contact" },
};

const trail = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
];

export default function ContactPage() {
    const a = site.address;
    return (
        <div className="bg-paper text-ink">
            <JsonLd data={breadcrumbSchema(trail)} />
            <section className="blueprint-light px-6 pt-32 md:pt-40 pb-24">
                <div className="max-w-7xl mx-auto">
                    <Breadcrumbs trail={trail} />
                    <div className="grid lg:grid-cols-[1fr_1.1fr] gap-14 mt-8 items-start">
                        <div>
                            <p className="font-mono text-primary text-[11px] uppercase tracking-[0.3em] mb-6">Contact</p>
                            <h1 className="font-display leading-[0.92] tracking-[0.01em] text-[clamp(3.2rem,7vw,6rem)]">
                                Book a free
                                <br />
                                10-minute audit
                            </h1>
                            <p className="text-ink/70 text-lg leading-relaxed mt-8 max-w-lg">
                                Tell us which workflow eats the most time or money. Within one business day you get a
                                one-page audit: what we would automate first, roughly what it saves, and how we would
                                prove it works. No deck and no obligation.
                            </p>
                            <dl className="mt-12 border-t border-ink/20 font-mono text-sm">
                                {[
                                    ["Email", <a key="e" href={`mailto:${site.email}`} className="hover:text-primary">{site.email}</a>],
                                    ["Phone", <a key="p" href={`tel:${site.phoneIntl}`} className="hover:text-primary">{site.phone}</a>],
                                    ["Office", `${a.street}, ${a.locality}, ${a.region}, ${a.postalCode}`],
                                    ["Hours", "Monday to Friday, 08:00 to 17:00"],
                                    ["We work", "On site in Gauteng, remote across South Africa"],
                                ].map(([k, v]) => (
                                    <div key={k as string} className="grid grid-cols-[110px_1fr] gap-4 py-4 border-b border-ink/10">
                                        <dt className="text-[10px] uppercase tracking-[0.25em] text-ink/45 pt-0.5">{k}</dt>
                                        <dd className="text-ink/80">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                        <div id="book">
                            <AuditForm />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
