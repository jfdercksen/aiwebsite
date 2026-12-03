import type { Metadata } from "next";
import Hub from "@/components/site/Hub";
import CtaBand from "@/components/site/CtaBand";
import { articles } from "@/content/articles";

export const metadata: Metadata = {
    title: "AI Automation Insights for SA Businesses",
    description:
        "Straight answers for South African business owners: what AI automation costs, what to automate first, POPIA, lead ads, n8n and Make.",
    alternates: { canonical: "/insights" },
};

export default function Page() {
    const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
    return (
        <Hub
            name="Insights"
            path="/insights"
            eyebrow="Insights"
            h1="Straight answers about AI in your business"
            lead="Written by the people who build the systems. Each article answers one question a South African business owner actually asks, with the short answer first."
            items={sorted.map((a) => ({
                href: `/insights/${a.slug}`,
                title: a.title,
                body: a.description,
                tag: `${a.category} / ${a.readMins} min`,
            }))}
        >
            <CtaBand />
        </Hub>
    );
}
