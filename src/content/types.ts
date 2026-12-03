// Content model for the site. Every page under /services, /industries and /products
// is one LandingPage object; /work items are WorkItem; /insights articles are Article.
// Copy rules: South African English, plain and specific, no em dashes, no invented
// numbers, no client names unless the entry says the name is cleared.

export type Faq = { q: string; a: string };

export type Card = { title: string; body: string };

export type Proof = {
    stat: string; // short, e.g. "117 423" or "58/58"
    label: string; // what the number counts
    body: string; // one or two sentences of context
    workSlug?: string; // links to /work/<slug> when set
};

export type LandingPage = {
    slug: string;
    kind: "service" | "industry" | "product";
    nav: string; // short label for menus and cards (2-4 words)
    title: string; // <title>, max 58 chars, primary keyword first, no brand suffix
    description: string; // meta description, 120-155 chars
    keywords: string[]; // primary first, then secondaries (used for internal reference)
    eyebrow: string; // mono label above the h1
    h1: string; // contains the primary keyword, reads naturally
    lead: string; // answer-first paragraph, 40-70 words: what it is, who for, outcome
    summary: string; // one sentence for cards and hub pages
    problemsTitle: string;
    problems: Card[]; // 3-4 pains in the buyer's words
    deliverTitle: string;
    deliverables: Card[]; // 4-6 concrete things we build or do
    steps: Card[]; // 3-4 steps, how the work runs
    proof: Proof[]; // 1-3 real results from /work
    tools?: string[]; // systems we connect, plain names
    pricing?: string; // optional honest pricing paragraph
    status?: string; // products only: "Live", "Pilot", "In build"
    faqs: Faq[]; // 4-6, phrased as real search questions, answers 40-80 words
    related: string[]; // 2-4 site paths, e.g. "/services/whatsapp-automation"
};

export type WorkItem = {
    slug: string;
    sector: string;
    title: string; // headline, doubles as h1
    metaTitle: string; // max 58 chars
    description: string; // meta description
    summary: string; // 1-2 sentences for cards
    stat: string;
    statLabel: string;
    challenge: string[]; // paragraphs
    built: Card[]; // what we built
    results: string[]; // bullet lines, facts only
    stack: string[];
    services: string[]; // related /services slugs
};

export type ArticleSection = {
    h2: string;
    paragraphs: string[];
    bullets?: string[];
    table?: { head: string[]; rows: string[][] };
};

export type Article = {
    slug: string;
    title: string; // h1 and <title>, max 60 chars
    description: string; // meta description
    date: string; // ISO yyyy-mm-dd
    readMins: number;
    category: string;
    answer: string; // 40-60 word direct answer shown at the top
    sections: ArticleSection[];
    faqs?: Faq[];
    related: string[]; // site paths
};
