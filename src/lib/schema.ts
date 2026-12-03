import { site, abs } from "./site";
import type { Faq } from "@/content/types";

const orgId = `${site.url}/#organization`;

export function organizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": orgId,
        name: site.name,
        alternateName: site.shortName,
        url: site.url,
        logo: abs("/icon.png"),
        image: abs("/opengraph-image"),
        description: site.description,
        email: site.email,
        telephone: site.phoneIntl,
        priceRange: "$$",
        address: {
            "@type": "PostalAddress",
            streetAddress: site.address.street,
            addressLocality: site.address.locality,
            addressRegion: site.address.region,
            postalCode: site.address.postalCode,
            addressCountry: site.address.country,
        },
        openingHours: site.hours,
        areaServed: site.areasServed.map((name) => ({ "@type": "Place", name })),
        sameAs: site.social,
        knowsAbout: [
            "AI automation",
            "Forward deployed engineering",
            "AI agents",
            "Business process automation",
            "WhatsApp automation",
            "CRM automation",
            "Document AI",
            "POPIA compliant AI",
        ],
    };
}

export function websiteSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": orgId },
        inLanguage: "en-ZA",
    };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: trail.map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: t.name,
            item: abs(t.path),
        })),
    };
}

export function serviceSchema(p: { name: string; description: string; path: string; type?: string }) {
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        name: p.name,
        serviceType: p.type ?? p.name,
        description: p.description,
        url: abs(p.path),
        provider: { "@id": orgId },
        areaServed: { "@type": "Country", name: "South Africa" },
    };
}

export function faqSchema(faqs: Faq[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
    };
}

export function articleSchema(a: { title: string; description: string; path: string; date: string }) {
    return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: a.title,
        description: a.description,
        datePublished: a.date,
        dateModified: a.date,
        mainEntityOfPage: abs(a.path),
        author: { "@id": orgId },
        publisher: { "@id": orgId },
        inLanguage: "en-ZA",
    };
}
