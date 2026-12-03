import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Landing from "@/components/site/Landing";
import { products } from "@/content/products";

export const dynamicParams = false;

export function generateStaticParams() {
    return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const page = products.find((p) => p.slug === slug);
    if (!page) return {};
    const path = `/products/${page.slug}`;
    return {
        title: page.title,
        description: page.description,
        alternates: { canonical: path },
        openGraph: { title: page.title, description: page.description, url: path, type: "website" },
    };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const page = products.find((p) => p.slug === slug);
    if (!page) notFound();
    return <Landing page={page} />;
}
