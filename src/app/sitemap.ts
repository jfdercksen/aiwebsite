import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { products } from "@/content/products";
import { work } from "@/content/work";
import { articles } from "@/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();
    const page = (path: string, priority: number, lastModified: Date = now) => ({
        url: abs(path),
        lastModified,
        changeFrequency: "monthly" as const,
        priority,
    });
    return [
        page("/", 1),
        page("/services", 0.9),
        ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
        page("/company-brain", 0.9),
        page("/forward-deployed-engineering", 0.8),
        page("/industries", 0.7),
        ...industries.map((s) => page(`/industries/${s.slug}`, 0.8)),
        page("/products", 0.7),
        ...products.map((s) => page(`/products/${s.slug}`, 0.7)),
        page("/work", 0.8),
        ...work.map((w) => page(`/work/${w.slug}`, 0.7)),
        page("/insights", 0.7),
        ...articles.map((a) => page(`/insights/${a.slug}`, 0.6, new Date(a.date))),
        page("/audit", 0.8),
        page("/about", 0.6),
        page("/contact", 0.6),
        page("/privacy", 0.2),
        page("/terms", 0.2),
    ];
}
