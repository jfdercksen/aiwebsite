import type { Metadata } from "next";
import Hub from "@/components/site/Hub";
import CtaBand from "@/components/site/CtaBand";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
    title: "AI Automation by Industry, South Africa",
    description: "AI automation for car dealerships, financial services, property and professional services in South Africa, with real deployments behind each one.",
    alternates: { canonical: "/industries" },
};

export default function Page() {
    return (
        <Hub
            name="Industries"
            path="/industries"
            eyebrow="Industries"
            h1="AI automation by industry"
            lead="The same engineering, shaped around how your industry actually works: the systems you run, the rules you answer to and the places leads and paperwork get stuck."
            items={industries.map((p) => ({ href: `/industries/${p.slug}`, title: p.nav, body: p.summary, tag: p.status }))}
        >
            <CtaBand />
        </Hub>
    );
}
