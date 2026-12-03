import type { NextConfig } from "next";

const permanent = true;

const nextConfig: NextConfig = {
    async redirects() {
        return [
            // Old site structure, kept alive so existing links and ads do not 404.
            { source: "/blog", destination: "/insights", permanent },
            { source: "/blog/:slug*", destination: "/insights", permanent },
            { source: "/case-studies", destination: "/work", permanent },
            { source: "/services/ai-strategy-consulting", destination: "/services/ai-consulting", permanent },
            { source: "/services/conversational-ai", destination: "/services/whatsapp-automation", permanent },
            { source: "/services/data-intelligence", destination: "/services/document-ai", permanent },
            { source: "/services/digital-transformation", destination: "/services/ai-automation", permanent },
            { source: "/services/predictive-sales-ai", destination: "/services/crm-automation", permanent },
            { source: "/services/process-automation", destination: "/services/ai-automation", permanent },
        ];
    },
};

export default nextConfig;
