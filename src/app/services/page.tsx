import type { Metadata } from "next";
import Hub from "@/components/site/Hub";
import CtaBand from "@/components/site/CtaBand";
import { services } from "@/content/services";

export const metadata: Metadata = {
    title: "AI Automation Services South Africa",
    description: "AI automation, AI agents, WhatsApp, CRM, n8n and Make, document AI and custom software. Built, connected and run for South African businesses.",
    alternates: { canonical: "/services" },
};

export default function Page() {
    return (
        <Hub
            name="Services"
            path="/services"
            eyebrow="Services / South Africa"
            h1="AI automation services, built and run for you"
            lead="Every service below is delivered the same way: one engineer inside your business who audits the workflow, builds the system, connects it to what you already use, and keeps it running. Pick the problem that sounds like yours."
            items={services.map((p) => ({ href: `/services/${p.slug}`, title: p.nav, body: p.summary, tag: p.status }))}
        >
            <CtaBand />
        </Hub>
    );
}
