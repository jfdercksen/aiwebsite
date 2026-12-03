import type { Metadata } from "next";
import Hub from "@/components/site/Hub";
import CtaBand from "@/components/site/CtaBand";
import { work } from "@/content/work";

export const metadata: Metadata = {
    title: "AI Automation Case Studies, South Africa",
    description:
        "Real AI automation and software deployments for South African businesses, with the numbers: what was built, how it runs and what it changed.",
    alternates: { canonical: "/work" },
};

export default function Page() {
    return (
        <Hub
            name="Work"
            path="/work"
            eyebrow="Case studies"
            h1="Built, shipped, running"
            lead="We do not publish client names without permission, so most of these are described by sector. The numbers are real and come from the run logs and handover records of each deployment."
            items={work.map((w) => ({ href: `/work/${w.slug}`, title: w.title, body: w.summary, tag: w.sector }))}
        >
            <CtaBand />
        </Hub>
    );
}
