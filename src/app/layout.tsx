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

// Meta (Facebook and Instagram) pixel, so ads can count page views and leads. Public value, visible
// in page source. Off until NEXT_PUBLIC_META_PIXEL_ID is set in Vercel.
const metaPixelId = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").replace(/\D/g, "");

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
                {metaPixelId && (
                    <Script id="meta-pixel" strategy="afterInteractive">
                        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`}
                    </Script>
                )}
            </body>
        </html>
    );
}
