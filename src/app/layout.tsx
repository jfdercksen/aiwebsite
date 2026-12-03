import type { Metadata, Viewport } from "next";
import { Inter, Bebas_Neue, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import LayoutWrapper from "@/components/LayoutWrapper";
import JsonLd from "@/components/site/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { services, industries, products } from "@/content";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const bebasNeue = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas-neue", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

// Google tag for the "aiautomations.co.za" Analytics property (public value, visible in page source).
const gaId = process.env.NEXT_PUBLIC_GA_ID ?? "GTM-MFGJT9W6";
const isGtm = gaId.startsWith("GTM-");
const tagSrc = `https://www.googletagmanager.com/${isGtm ? "gtm.js" : "gtag/js"}?id=${gaId}`;

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: {
        default: "AI Automation South Africa | Ai Dynamic Advisory",
        template: "%s | Ai Dynamic Advisory",
    },
    description: site.description,
    applicationName: site.name,
    openGraph: {
        type: "website",
        siteName: site.name,
        locale: "en_ZA",
        url: "/",
        title: "AI Automation South Africa | Ai Dynamic Advisory",
        description: site.description,
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
    verification: {
        google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
        // Bing Webmaster Tools site verification (public value, must stay to remain verified).
        other: {
            "msvalidate.01":
                process.env.NEXT_PUBLIC_BING_VERIFICATION ?? "CE36E0E335D9CD619AA0C5E66829581B",
        },
    },
};

export const viewport: Viewport = { themeColor: "#f5f4ef" };

const links = (base: string, list: { slug: string; nav: string }[]) =>
    list.map((p) => ({ name: p.nav, href: `${base}/${p.slug}` }));

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const menu = {
        services: links("/services", services),
        industries: links("/industries", industries),
        products: links("/products", products),
    };
    return (
        <html
            lang="en-ZA"
            className={`${inter.variable} ${bebasNeue.variable} ${jetbrainsMono.variable}`}
            suppressHydrationWarning
        >
            <body className="antialiased" suppressHydrationWarning>
                <JsonLd data={[organizationSchema(), websiteSchema()]} />
                <LayoutWrapper menu={menu}>{children}</LayoutWrapper>
                {gaId && (
                    <>
                        <Script src={tagSrc} strategy="afterInteractive" />
                        <Script id="ga4" strategy="afterInteractive">
                            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${isGtm ? "" : `gtag('config','${gaId}');`}`}
                        </Script>
                    </>
                )}
            </body>
        </html>
    );
}
