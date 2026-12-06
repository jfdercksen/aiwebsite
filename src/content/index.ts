import { services } from "./services";
import { industries } from "./industries";
import { products } from "./products";
import { work } from "./work";
import { articles } from "./articles";

export { services, industries, products, work, articles };

const fixed: Record<string, string> = {
    "/": "Home",
    "/services": "All services",
    "/industries": "Industries",
    "/products": "Products",
    "/work": "Our work",
    "/insights": "Insights",
    "/forward-deployed-engineering": "Forward deployed engineering",
    "/company-brain": "The company brain",
    "/audit": "The 30-day deployment",
    "/about": "About us",
    "/contact": "Contact",
};

// Human label for an internal path, used by related-link blocks.
export function labelFor(path: string): string {
    if (fixed[path]) return fixed[path];
    const [, section, slug] = path.split("/");
    const pools = { services, industries, products } as const;
    if (section in pools) {
        const hit = pools[section as keyof typeof pools].find((p) => p.slug === slug);
        if (hit) return hit.nav;
    }
    if (section === "work") return work.find((w) => w.slug === slug)?.title ?? path;
    if (section === "insights") return articles.find((a) => a.slug === slug)?.title ?? path;
    return path;
}
