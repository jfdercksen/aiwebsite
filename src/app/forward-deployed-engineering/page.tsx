import type { Metadata } from "next";
import Landing from "@/components/site/Landing";
import { fde } from "@/content/fde";

const path = "/forward-deployed-engineering";

export const metadata: Metadata = {
    title: fde.title,
    description: fde.description,
    alternates: { canonical: path },
    openGraph: { title: fde.title, description: fde.description, url: path, type: "website" },
};

export default function Page() {
    return <Landing page={fde} path={path} />;
}
