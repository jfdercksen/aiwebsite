import type { Metadata } from "next";
import Hub from "@/components/site/Hub";
import CtaBand from "@/components/site/CtaBand";
import { products } from "@/content/products";

export const metadata: Metadata = {
    title: "AI Products Built in South Africa",
    description: "Products built and run by Ai Dynamic Advisory: AI marketing, training video, dealership NFC and more. Made in South Africa, in production use.",
    alternates: { canonical: "/products" },
};

export default function Page() {
    return (
        <Hub
            name="Products"
            path="/products"
            eyebrow="Products"
            h1="Products we built and run"
            lead="Tools that started as client work and became products. Each one is in use today, and each one can be deployed for your business as part of an engagement."
            items={products.map((p) => ({ href: `/products/${p.slug}`, title: p.nav, body: p.summary, tag: p.status }))}
        >
            <CtaBand />
        </Hub>
    );
}
