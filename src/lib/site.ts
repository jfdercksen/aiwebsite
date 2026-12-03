// Single source of truth for company details used in metadata, schema and the footer.
export const site = {
    name: "Ai Dynamic Advisory",
    shortName: "AiDa",
    url: "https://www.aiautomations.co.za",
    tagline: "AI automation and forward deployed engineering for South African businesses",
    description:
        "Ai Dynamic Advisory builds, connects and runs AI automation for South African businesses. One embedded engineer takes a workflow from audit to a production system, and proves the result in numbers.",
    email: "ai@aiautomations.co.za",
    phone: "087 808 3454",
    phoneIntl: "+27878083454",
    address: {
        street: "128 Oxford Street, Ferndale",
        locality: "Randburg",
        region: "Gauteng",
        postalCode: "2194",
        country: "ZA",
    },
    hours: "Mo-Fr 08:00-17:00",
    social: [
        "https://www.linkedin.com/company/ai-consulting-za",
        "https://www.facebook.com/aidynamicadvisory",
        "https://www.instagram.com/aidynamicadvisory",
        "https://www.youtube.com/@Aidynamicadvisory",
        "https://www.tiktok.com/@aida_aiautomations",
    ],
    areasServed: ["Johannesburg", "Randburg", "Sandton", "Pretoria", "Gauteng", "South Africa"],
} as const;

export const abs = (path = "/") => `${site.url}${path === "/" ? "" : path}`;
