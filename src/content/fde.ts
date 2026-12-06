import type { LandingPage } from "./types";

export const fde: LandingPage = {
    slug: "forward-deployed-engineering",
    kind: "service",
    nav: "Forward deployed engineering",
    title: "Forward Deployed Engineering in South Africa",
    description:
        "Forward deployed engineering: one engineer embedded in your business who advises, plans, builds and runs working AI systems, and proves them in numbers.",
    keywords: [
        "forward deployed engineering",
        "forward deployed engineer South Africa",
        "what is a forward deployed engineer",
        "FDE as a service",
        "embedded AI engineer",
    ],
    eyebrow: "How we work / FDE",
    h1: "Forward deployed engineering: an engineer inside your business, shipping working systems",
    lead: "Forward deployed engineering means an engineer works inside your business, close to the real workflow, and ships working systems rather than recommendations. AiDa brings that model to mid-sized South African businesses: one engineer who advises, plans and builds, then runs what was built and proves it in numbers. It all rests on a company brain, one connected memory of how your business runs. You keep your data, brand and results.",
    summary:
        "One embedded engineer who advises, plans, builds and runs your AI systems, and proves the result in numbers.",
    problemsTitle: "Why AI projects stall in mid-sized businesses",
    problems: [
        {
            title: "Hiring an AI engineer is hard to justify",
            body: "Good engineers who understand both AI and business operations are scarce and expensive, and a single hire has nobody to review their work, cover leave or run the infrastructure.",
        },
        {
            title: "Good advice with nobody to build it",
            body: "A strategy or readiness report can be exactly right and still sit in a folder, because the business has no one with the time and skills to turn it into running systems.",
        },
        {
            title: "Tools bought, workflow unchanged",
            body: "Licences for AI tools arrive, a few people try them, and the actual process, with its hand-offs, approvals and exceptions, stays the same.",
        },
        {
            title: "Pilots that never reach production",
            body: "A demo works on clean examples, then meets real data, real exceptions and real security questions, and quietly stops. Nobody can say what it saved.",
        },
    ],
    deliverTitle: "Three hats, one engineer, clear ownership",
    deliverables: [
        {
            title: "Consultant hat",
            body: "Advice is part of the job: we look at how work actually flows, find what is worth automating first, and tell you plainly when something is not worth doing.",
        },
        {
            title: "Product manager hat",
            body: "We turn the findings into a roadmap with priorities, approval points and success measures, agreed with the people who do the work and the people who sign off.",
        },
        {
            title: "Engineer hat",
            body: "The same person builds and connects the systems: automations, AI agents, integrations with Microsoft 365, CRMs, accounting and messaging, tested against real cases.",
        },
        {
            title: "Who owns what",
            body: "You own your data, brand and results. We own and run the engine: the automation platform, private self-managed hosting, a vault for secrets and monitoring. Your time is mostly short approval messages.",
        },
        {
            title: "Evidence handed over",
            body: "Run logs of every item processed, skipped or flagged, pass rates against real cases, mapped failure categories, cost per run, human approval checkpoints and a rollback plan.",
        },
        {
            title: "Operated, not abandoned",
            body: "After go-live we keep running and improving the system as a managed service, with before and after numbers instead of a handover document and a goodbye.",
        },
    ],
    steps: [
        {
            title: "Audit and baseline",
            body: "We sit with the workflow, measure how long it takes, how often it fails and what it costs, and agree the baseline we will be judged against. What we learn is written into your company brain, which every later stage works from.",
        },
        {
            title: "Roadmap",
            body: "A short, prioritised plan: which workflows first, where a person must approve, where data lives and how each result will be proven.",
        },
        {
            title: "Build and connect, sprint by sprint",
            body: "Each sprint ships a working piece into production, walked end to end in a real browser before you see it, with a rollback plan.",
        },
        {
            title: "Operate and prove",
            body: "We run it as a managed service on our infrastructure and report before and after numbers from the run logs, not from estimates.",
        },
    ],
    proof: [
        {
            stat: "117 423",
            label: "mailbox items moved with 0 silent losses",
            body: "A legal archive consolidated over resumable multi-hour runs, checkpointed per message, with every copied, skipped or failed item in the run log.",
            workSlug: "legal-mailbox-consolidation",
        },
        {
            stat: "58/58",
            label: "tests passing at handover",
            body: "A company's whole email history made searchable in plain English with sourced answers, built on infrastructure the client already ran.",
            workSlug: "email-archive-search",
        },
        {
            stat: "4 117",
            label: "regulatory alerts parsed, zero parse failures",
            body: "A compliance team's alert corpus traced to primary government sources and turned into 18 source monitors with a daily digest.",
            workSlug: "regulatory-alert-monitor",
        },
    ],
    tools: [
        "n8n",
        "Make",
        "Microsoft 365 and Microsoft Graph",
        "Vtiger CRM",
        "Odoo",
        "Sage",
        "WhatsApp Business",
        "Meta business APIs",
        "Supabase and Postgres",
        "Claude and other LLMs",
    ],
    pricing:
        "Every engagement starts with a free 10-minute audit call and a one-page audit. The first build is usually The 30-day deployment: one workflow, live in production with run logs and an evidence pack. After that, work is scoped and priced against the manual cost of the workflow being replaced, with a fixed scope per sprint and a monthly managed-service fee for running it. We do not publish rand amounts.",
    faqs: [
        {
            q: "What is the company brain in a forward deployed engagement?",
            a: "The company brain is the connected memory our engineer builds from the first day: your clients, projects, systems, decisions, people and rules, written down once and linked together. The roadmap is read from it, each system we build writes back to it, and the daily briefings and reports come out of it. It is why month four is as well informed as week one.",
        },
        {
            q: "What is a forward deployed engineer?",
            a: "A forward deployed engineer is an engineer who works inside the customer's business, close to the real workflow, and ships working systems rather than recommendations. They talk to the people doing the work, decide what to build with the business, then build, connect and run it. The role combines consulting, product management and engineering in one person.",
        },
        {
            q: "How is a forward deployed engineer different from a consultant?",
            a: "Advice is part of what a forward deployed engineer does, and good consultants give valuable advice. The difference is that we stay and build. The same person who recommends a change also builds it, puts it into production, runs it and reports the numbers, so nothing is lost between the recommendation and the working system.",
        },
        {
            q: "Do I need to hire a forward deployed engineer full time?",
            a: "Usually not, for a business of 10 to 500 people. Forward deployed engineering as a service gives you the engineer, the infrastructure, the monitoring and the evidence without a permanent hire. You get the work done sprint by sprint, then a managed service, and you are not left with one person who holds all the knowledge.",
        },
        {
            q: "What does forward deployed engineering cost in South Africa?",
            a: "It is priced against the manual cost of the workflow being replaced, not by the hour. After a free audit we scope a first deployment, usually one workflow in 30 days, as a fixed scope. Further sprints are fixed scope too, and running the systems is a monthly managed-service fee.",
        },
        {
            q: "What does a forward deployed engineer need from my team?",
            a: "Access to the people who do the work, a decision-maker who can approve priorities, and access to the systems involved. After that, your team's time is mostly short approval messages: signing off a roadmap, approving a test result, confirming go-live. We bring the platform, hosting, vault and monitoring ourselves.",
        },
    ],
    related: [
        "/company-brain",
        "/audit",
        "/work",
        "/insights/what-is-a-forward-deployed-engineer",
    ],
};
