// The company brain graph shown on /company-brain and the home page.
// Modelled on the brain AiDa runs its own business on. Rules: no client names, no people's
// names, no figures that are not real. Projects are the published /work case studies.

export type BrainGroup = "core" | "client" | "project" | "system" | "memory" | "people" | "routine" | "guard";

export type BrainNode = {
    id: string;
    label: string;
    group: BrainGroup;
    note: string; // one plain sentence shown when the node is selected
    href?: string;
};

export const brainGroups: Record<BrainGroup, { label: string; color: string; blurb: string }> = {
    core: { label: "The brain", color: "#ff4d00", blurb: "One connected memory for the whole business." },
    client: { label: "Clients", color: "#f5f4ef", blurb: "Who you serve, what was agreed, what is open." },
    project: { label: "Projects", color: "#ffb347", blurb: "Every piece of work, its status and where it lives." },
    system: { label: "Systems", color: "#6fb7ff", blurb: "The tools the business already runs on." },
    memory: { label: "Decisions and rules", color: "#b6e36b", blurb: "What was decided, and why, written down once." },
    people: { label: "People", color: "#e79cff", blurb: "Who decides, who approves, who to ask." },
    routine: { label: "Routines", color: "#5ce1e6", blurb: "The work that repeats, run the same way every time." },
    guard: { label: "Guardrails", color: "#ff7a7a", blurb: "What the AI may never do without a person." },
};

const n = (id: string, label: string, group: BrainGroup, note: string, href?: string): BrainNode => ({
    id,
    label,
    group,
    note,
    href,
});

export const brainNodes: BrainNode[] = [
    n("brain", "Company brain", "core", "The layer above every system: one place that knows the clients, the work, the rules and the people."),

    // Clients (anonymised by sector)
    n("c-legal", "Client / Legal", "client", "Engagement terms, open work and every decision made with a legal client."),
    n("c-fin", "Client / Financial services", "client", "A regulated client: what was agreed, who signs off and what compliance requires."),
    n("c-motor", "Client / Motor retail", "client", "Brands, branches and lead rules for a dealership group."),
    n("c-coach", "Client / Coaching", "client", "A founder-led business: platform, store, bookings and how the founder likes to be updated."),
    n("c-dist", "Client / Distribution", "client", "A distributor's sales process and the CRM it moved to."),
    n("c-own", "Our own business", "client", "We run our own company from the same brain, so every routine is tested on us first."),

    // Projects (published case studies)
    n("p-mailbox", "Mailbox consolidation", "project", "117 423 mailbox items moved for a legal archive, every item logged.", "/work/legal-mailbox-consolidation"),
    n("p-search", "Email archive search", "project", "A company's whole email history, searchable in plain English with sources.", "/work/email-archive-search"),
    n("p-compliance", "Compliance platform", "project", "One automation engine running compliance for every tenant.", "/work/compliance-platform-financial-services"),
    n("p-alerts", "Regulatory alert monitor", "project", "4 117 regulatory alerts parsed and traced to their government sources.", "/work/regulatory-alert-monitor"),
    n("p-leads", "Lead routing", "project", "Every Facebook lead captured and routed to the right salesperson in seconds.", "/work/dealership-lead-routing"),
    n("p-coach", "Platform consolidation", "project", "Website, store, membership, bookings and accounts brought into one system.", "/work/coaching-platform-consolidation"),
    n("p-crm", "CRM migration", "project", "A distributor moved from Odoo to Vtiger with its history intact.", "/work/odoo-to-vtiger-crm-migration"),
    n("p-marketing", "AI marketing system", "project", "An AI marketing operating system with a person approving every post.", "/work/ai-marketing-operating-system"),
    n("p-books", "AI bookkeeping", "project", "Bank statement to VAT201 for South African businesses.", "/work/ai-bookkeeping-saas"),

    // Systems
    n("s-m365", "Microsoft 365", "system", "Mail, calendar and files. The brain reads them so nobody has to retype what is already there."),
    n("s-crm", "CRM", "system", "Contacts, deals, tickets and invoices. Work is logged where the team already looks."),
    n("s-wa", "WhatsApp Business", "system", "Where customers actually talk, connected to the same record as everything else."),
    n("s-meta", "Meta lead ads", "system", "Leads and ad spend, read every morning."),
    n("s-acc", "Accounting", "system", "Invoices, payments and month-end figures."),
    n("s-auto", "Automation engine", "system", "The workflows that move data between systems, each with a run log."),
    n("s-vault", "Secrets vault", "system", "Every password and key in one vault. The brain knows what exists, never the values."),
    n("s-host", "Private hosting", "system", "Self-managed servers in our control, where client databases and agents run."),
    n("s-chat", "Phone chat", "system", "The owner talks to the brain from a phone, with the same rules as at the desk."),

    // Decisions and rules (memory)
    n("m-invoice", "Invoice before the last Friday", "memory", "A standing rule: every client is invoiced before the last Friday of the month."),
    n("m-plain", "Client mails: plain and standalone", "memory", "One mail a day per thread, in the client's own words, readable cold."),
    n("m-data", "Answer from data first", "memory", "Read the client's own systems before asking the client a question."),
    n("m-site", "Check which site first", "memory", "Confirm the exact domain before changing any contact detail. Learned from one mix-up."),
    n("m-value", "Value by street, not suburb", "memory", "A pricing rule one owner gave once. It now applies to every estimate."),
    n("m-dns", "Mail DNS for one client", "memory", "How one client's sending domain is set up, so nobody breaks it later."),
    n("m-bill", "Billing cycle per client", "memory", "Which client bills 25th to 25th and which runs on the calendar month."),
    n("m-voice", "How we write", "memory", "Tone, banned phrases and layout, applied to every draft without being asked."),
    n("m-nohours", "Who is not billed by the hour", "memory", "An exception the owner decided once, so it is never chased again."),
    n("m-signoff", "Never contradict a sign-off", "memory", "A draft may not walk back a status the owner already gave the client."),

    // People (roles only)
    n("h-owner", "Owner", "people", "Sets priorities and approves anything that leaves the building."),
    n("h-eng", "Deployed engineer", "people", "One engineer who advises, builds and runs the systems."),
    n("h-ops", "Operations lead", "people", "Owns the shared work queue with the engineer."),
    n("h-dec", "Client decision-maker", "people", "The named person on the client side who signs off roadmaps and go-live."),
    n("h-fin", "Finance contact", "people", "Who receives invoices and answers payment queries."),

    // Routines
    n("r-brief", "Morning brief", "routine", "Calendar, triaged inbox, open tasks and a suggested plan, ready before the day starts."),
    n("r-inbox", "Inbox triage", "routine", "Every mail sorted by urgency, with reply drafts waiting for a yes."),
    n("r-eod", "End-of-day wrap", "routine", "What moved, what did not, and what tomorrow starts with."),
    n("r-month", "Month-end invoice report", "routine", "Hours per client and project, ready for invoicing."),
    n("r-sync", "Project sync", "routine", "Every project card refreshed from the real state of the work."),
    n("r-time", "Timesheet log", "routine", "Hours logged against a project in one line, from desk or phone."),
    n("r-spend", "Ad spend check", "routine", "Yesterday's spend and leads per campaign, every morning."),

    // Guardrails
    n("g-approve", "Nothing sends without a yes", "guard", "Every outbound mail, message or CRM write is drafted and shown first, one item at a time."),
    n("g-secret", "Secrets stay in the vault", "guard", "The brain can use a key. It can never print, quote or send one."),
    n("g-delete", "No deletes, ever", "guard", "The AI proposes. A person disposes."),
    n("g-conf", "Client confidentiality", "guard", "Client documents are read to do the work and never quoted into another channel."),
    n("g-log", "Everything is logged", "guard", "Each action leaves a record, so the work can be checked afterwards."),
];

const l = (a: string, ...bs: string[]): [string, string][] => bs.map((b) => [a, b]);

export const brainLinks: [string, string][] = [
    ...l("brain", "c-legal", "c-fin", "c-motor", "c-coach", "c-dist", "c-own", "h-owner", "h-eng", "r-brief", "g-approve", "s-vault", "m-voice"),

    ...l("c-legal", "p-mailbox", "p-search", "h-dec", "m-bill"),
    ...l("c-fin", "p-compliance", "p-alerts", "h-dec", "g-conf"),
    ...l("c-motor", "p-leads", "r-spend", "h-fin"),
    ...l("c-coach", "p-coach", "m-plain", "m-dns", "m-nohours", "m-site"),
    ...l("c-dist", "p-crm", "h-fin"),
    ...l("c-own", "p-marketing", "p-books", "m-value", "h-ops"),

    ...l("p-mailbox", "s-m365", "g-log"),
    ...l("p-search", "s-m365", "s-auto", "s-host"),
    ...l("p-compliance", "s-vault", "s-host", "g-log"),
    ...l("p-alerts", "s-auto", "r-brief"),
    ...l("p-leads", "s-meta", "s-crm", "s-auto"),
    ...l("p-coach", "s-crm", "s-acc", "s-wa"),
    ...l("p-crm", "s-crm"),
    ...l("p-marketing", "s-meta", "s-chat", "g-approve"),
    ...l("p-books", "s-acc"),

    ...l("r-brief", "s-m365", "s-crm", "r-inbox", "r-eod"),
    ...l("r-inbox", "s-m365", "g-approve", "m-plain", "m-data"),
    ...l("r-month", "s-acc", "s-crm", "m-invoice", "m-bill", "m-nohours", "r-time"),
    ...l("r-sync", "h-eng", "p-search", "p-leads"),
    ...l("r-time", "h-eng"),
    ...l("r-spend", "s-meta"),
    ...l("r-eod", "h-owner"),

    ...l("h-owner", "g-approve", "s-chat", "m-signoff", "h-ops"),
    ...l("h-eng", "h-ops", "s-auto", "s-host", "g-secret"),
    ...l("g-secret", "s-vault"),
    ...l("g-delete", "g-approve", "s-crm"),
    ...l("g-conf", "m-plain"),
    ...l("m-voice", "m-plain", "m-signoff"),
    ...l("m-data", "s-crm"),
    ...l("m-dns", "s-m365"),
];

// Real counts from our own brain. Update the date when the figures are refreshed.
export const brainFacts = {
    asAt: "December 2026",
    stats: [
        { value: 82, label: "daily briefings written" },
        { value: 46, label: "decisions and rules on file" },
        { value: 17, label: "project cards kept current" },
        { value: 10, label: "routines run on command" },
    ],
};
