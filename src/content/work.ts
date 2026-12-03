import type { WorkItem } from "./types";

export const work: WorkItem[] = [
    {
        slug: "compliance-platform-financial-services",
        sector: "RegTech / Financial services",
        title: "One automation engine running compliance for every tenant",
        metaTitle: "Financial services compliance automation case study",
        description:
            "Case study: a multi-tenant compliance platform for SA financial services, with FICA onboarding, sanctions screening and FAIS billing on one engine.",
        summary:
            "A multi-tenant compliance platform for South African financial services, where one automation engine runs every tenant's scheduled jobs across 12 domains.",
        stat: "12",
        statLabel: "automation domains, one engine",
        challenge: [
            "The platform serves several financial services firms at once, and each one carries the same heavy load: FICA onboarding, sanctions screening, FAIS compliance and billing, municipal payment processing and board packs. Every one of those jobs runs on a schedule, and every one has to run for every tenant without mixing their data.",
            "Building a separate set of scripts per tenant would have meant a growing pile of jobs to watch, each with its own secrets and its own way of failing. Deployments also had to be safe to repeat, because a bad release in a compliance product is not a small problem.",
        ],
        built: [
            {
                title: "A single automation engine",
                body: "One engine runs the scheduled jobs for every tenant across 12 automation domains, so a new tenant gets the same proven jobs rather than a fresh copy to maintain.",
            },
            {
                title: "Compliance workflows",
                body: "FICA onboarding and sanctions screening, FAIS compliance and billing, municipal payment processing and board pack preparation, each as a defined domain in the engine.",
            },
            {
                title: "Signed zero-touch deployments",
                body: "Releases are signed and deploy without anyone logging in to a server by hand, so every environment gets the same verified build.",
            },
            {
                title: "Secrets in a vault",
                body: "Connection strings, keys and credentials live in Azure Key Vault, not in code or configuration files.",
            },
        ],
        results: [
            "12 automation domains running on one engine for every tenant.",
            "Tenant data kept separate inside a shared platform.",
            "Deployments signed and run without manual server access.",
            "No secrets stored in code or configuration files.",
        ],
        stack: [".NET", "Blazor", "Dataverse", "Postgres", "Azure Key Vault", "Docker"],
        services: ["custom-software-development", "ai-automation", "popia-compliant-ai"],
    },
    {
        slug: "legal-mailbox-consolidation",
        sector: "Legal / E-discovery",
        title: "117 423 mailbox items consolidated for a legal archive, with nothing lost",
        metaTitle: "Legal mailbox consolidation case study: 117 423 items",
        description:
            "Case study: 117 423 mailbox items moved into one legal archive, timestamps preserved for e-discovery and every item accounted for in a run log.",
        summary:
            "We consolidated 117 423 mailbox items into a single legal archive, preserving original timestamps for e-discovery and logging every item.",
        stat: "117 423",
        statLabel: "items migrated, fully logged",
        challenge: [
            "A legal archive needed years of email from several mailboxes brought together in one place. For e-discovery, the copies had to keep their original timestamps, because a message that suddenly looks like it was sent today is no use as evidence.",
            "A job this size runs for hours. Connections drop, rate limits kick in and machines restart. A normal copy tool either starts again from scratch or quietly skips what failed, and in a legal setting a silent gap is the worst possible outcome.",
        ],
        built: [
            {
                title: "Resumable migration",
                body: "The run is checkpointed per message, so after any interruption it picks up exactly where it stopped instead of starting over or copying twice.",
            },
            {
                title: "Timestamp-preserving copies",
                body: "Every copied item keeps its original dates, so the archive stands up for e-discovery.",
            },
            {
                title: "A ledger of every item",
                body: "A SQLite ledger records each message as copied, skipped or failed, with the reason, and that ledger becomes the run log handed over at the end.",
            },
        ],
        results: [
            "117 423 mailbox items consolidated into one archive.",
            "Original timestamps preserved on every copy.",
            "Every copied, skipped or failed item recorded in the run log.",
            "0 silent losses: nothing went missing without a record.",
        ],
        stack: ["TypeScript", "Microsoft Graph", "SQLite"],
        services: ["custom-software-development", "document-ai", "ai-automation"],
    },
    {
        slug: "email-archive-search",
        sector: "Knowledge / Search",
        title: "A company's whole email history, searchable in plain English",
        metaTitle: "AI email archive search case study: answers with sources",
        description:
            "Case study: an AI search over a company's full email history. Ask in plain English, get answers with sources. 58/58 tests passing at handover.",
        summary:
            "A plain-English search over a company's entire email history that answers with sources, built on infrastructure the client already ran.",
        stat: "58/58",
        statLabel: "tests passing at handover",
        challenge: [
            "Years of decisions, quotes and agreements sat in email, and finding one meant knowing who sent it, roughly when, and which words they used. Staff who joined later had no way in at all.",
            "The client did not want another subscription holding their mail somewhere else. Whatever we built had to run on the infrastructure they already had, and every answer had to point back to the actual emails so people could check it.",
        ],
        built: [
            {
                title: "Hybrid search",
                body: "Semantic search finds messages by meaning, keyword search catches exact names, numbers and reference codes, and the two are combined so neither kind of question falls through.",
            },
            {
                title: "Answers with sources",
                body: "Claude writes the answer from the retrieved emails and lists the messages it used, so every answer can be checked against the original.",
            },
            {
                title: "Department classification on ingestion",
                body: "Each email is classified by department as it comes in, so searches can be narrowed to the part of the business that matters.",
            },
            {
                title: "Built on what they already ran",
                body: "Supabase with pgvector stores the index, n8n runs ingestion and Microsoft Graph reads the mail, all inside the client's existing setup.",
            },
        ],
        results: [
            "Whole email history searchable in plain English.",
            "Every answer returned with the source emails it came from.",
            "Emails classified by department as they are ingested.",
            "58/58 tests passing at handover.",
        ],
        stack: ["Claude", "pgvector", "Supabase", "n8n", "Microsoft Graph"],
        services: ["document-ai", "ai-agents", "n8n-make-automation"],
    },
    {
        slug: "ai-marketing-operating-system",
        sector: "Marketing operations",
        title: "An AI marketing operating system with a human approving every post",
        metaTitle: "AI marketing operating system case study: Vibe Marketing",
        description:
            "Case study: our Vibe Marketing platform. 19 expert skills, per-client agents on Telegram, approval before anything publishes, and daily ad-spend reports.",
        summary:
            "Our own product, Vibe Marketing: per-client AI agents with 19 encoded expert skills, human approval before anything publishes, and daily reporting.",
        stat: "19",
        statLabel: "expert skills in production",
        challenge: [
            "Running marketing for several businesses means the same work over and over: briefs, posts for each channel, quotes, invoices and spend reports. Generic AI tools write something, but not in the client's voice, and nothing stops a half-finished post going out.",
            "We wanted the knowledge of a good marketer written down once and used every time, with a person still deciding what goes public.",
        ],
        built: [
            {
                title: "19 encoded expert skills",
                body: "Proven marketing methods written as skills the agents follow, so the work is done the same careful way every time.",
            },
            {
                title: "Per-client agents on Telegram",
                body: "Each client has its own agent with its own brain of brand and context, reachable by a Telegram message.",
            },
            {
                title: "Approval gates and publishing",
                body: "Nothing publishes until a human approves it. Approved content goes out to seven channels.",
            },
            {
                title: "Quotes, invoices and reports",
                body: "Agents create CRM quotes and invoices with VAT, and deliver a daily ad-spend report at 07:00.",
            },
        ],
        results: [
            "19 expert skills encoded and in production.",
            "Human approval required before anything publishes.",
            "Publishing to seven channels from one place.",
            "CRM quotes and invoices with VAT created by agents.",
            "Daily ad-spend report delivered at 07:00.",
        ],
        stack: ["Claude", "Telegram", "Meta business APIs", "CRM integration"],
        services: ["ai-agents", "ai-automation", "crm-automation"],
    },
    {
        slug: "regulatory-alert-monitor",
        sector: "Regulatory intelligence",
        title: "4 117 regulatory alerts parsed and traced to their government sources",
        metaTitle: "Regulatory alert monitoring case study: 4 117 alerts",
        description:
            "Case study: a compliance team's regulatory alerts parsed, traced to Gazette, SARS, FSCA, SARB and FIC sources, and monitored with a daily digest.",
        summary:
            "We parsed a compliance team's regulatory alert corpus, traced every category to its primary government source and set up monitors with a daily digest.",
        stat: "4 117",
        statLabel: "alerts parsed, zero failures",
        challenge: [
            "A compliance team relied on regulatory alerts arriving by email: 976 emails holding 4 117 separate alerts. Knowing what had changed meant reading them, and knowing where a change came from meant going back to the original publication.",
            "They wanted to go to the source directly: watch the government publications themselves, see each day what had changed, and know straight away when a source stopped responding.",
        ],
        built: [
            {
                title: "Alert corpus parser",
                body: "Every alert in 976 emails extracted into structured records, with zero parse failures.",
            },
            {
                title: "Source tracing",
                body: "174 alert categories traced back to primary government sources, including the Gazette, SARS, FSCA, SARB and FIC.",
            },
            {
                title: "Source monitors and daily digest",
                body: "18 monitors watch those sources and feed a daily digest of what changed.",
            },
            {
                title: "Per-source health dashboard",
                body: "A dashboard shows the state of each monitor, so a source that goes quiet is noticed, not missed.",
            },
        ],
        results: [
            "4 117 alerts parsed from 976 emails, with zero parse failures.",
            "174 alert categories traced to primary government sources.",
            "18 source monitors feeding a daily digest.",
            "Health of every source visible on one dashboard.",
        ],
        stack: ["Node.js", "SQLite"],
        services: ["document-ai", "ai-automation", "custom-software-development"],
    },
    {
        slug: "ai-bookkeeping-saas",
        sector: "Accounting / SaaS",
        title: "Bank statement to VAT201: AI bookkeeping for South African businesses",
        metaTitle: "AI bookkeeping software case study: Z-Books",
        description:
            "Case study: Z-Books, our SA bookkeeping product in build. AI reads PDF bank statements, the bookkeeper reviews, and it prepares P&L, cash flow and VAT201.",
        summary:
            "Z-Books, our own product in build: AI captures every transaction from a PDF bank statement for review, then produces P&L, cash flow, VAT201 and payroll.",
        stat: "VAT201",
        statLabel: "statutory reporting, automated",
        challenge: [
            "Most small business bookkeeping still starts with someone typing bank statement lines into a system. It is slow, error-prone and the least valuable part of a bookkeeper's day.",
            "Overseas tools rarely fit South African requirements out of the box. A bookkeeper needs VAT201 and payroll that follows SARS tables, and needs to stay in control of every number that goes to SARS.",
        ],
        built: [
            {
                title: "AI bank statement capture",
                body: "Upload a PDF bank statement and the AI extracts every transaction into a review screen.",
            },
            {
                title: "Bookkeeper review",
                body: "The bookkeeper checks and confirms the captured transactions before anything flows into reports.",
            },
            {
                title: "Reports and VAT201",
                body: "From the reviewed transactions the system generates a P&L, a cash flow statement and the VAT201.",
            },
            {
                title: "Payroll and multi-tenancy",
                body: "Payroll is calculated against SARS tables, and the product is multi-tenant so one practice can run many clients.",
            },
        ],
        results: [
            "PDF bank statements turned into transactions for review.",
            "P&L, cash flow and VAT201 generated from reviewed data.",
            "Payroll calculated against SARS tables.",
            "Multi-tenant, with the product currently in build.",
        ],
        stack: ["AI document extraction", "Multi-tenant web app", "SARS tax tables"],
        services: ["document-ai", "custom-software-development", "ai-automation"],
    },
    {
        slug: "dealership-lead-routing",
        sector: "Motor retail",
        title: "Every Facebook lead captured and routed to the right salesperson in seconds",
        metaTitle: "Dealership lead routing case study: Meta lead ads to CRM",
        description:
            "Case study: Meta lead-ad flows for SA motor dealerships. Every lead archived first, then routed to the right dealership's CRM and salesperson in seconds.",
        summary:
            "Meta lead-ad flows for motor dealerships and dealer groups: every lead archived first, then routed to the right branch's CRM and salesperson within seconds.",
        stat: "106",
        statLabel: "lead automations built",
        challenge: [
            "Dealer groups run Facebook and Instagram lead ads across several vehicle brands and branches. Left in Ads Manager, those leads wait for someone to download a spreadsheet, and by then the buyer has often spoken to another dealer.",
            "Routing is not simple either. A lead for one brand at one branch must reach that branch's CRM and the right salesperson, and if a connection fails, the lead cannot just disappear.",
        ],
        built: [
            {
                title: "Archive-first lead capture",
                body: "Every lead is stored the moment it arrives, before any routing, so a failure downstream never loses a lead.",
            },
            {
                title: "Routing by brand and branch",
                body: "Rules send each lead to the right dealership's CRM and salesperson within seconds.",
            },
            {
                title: "Flows that grow with the group",
                body: "106 automation scenarios built over time as brands, branches and campaigns changed, with 13 lead flows live today.",
            },
        ],
        results: [
            "106 automation scenarios built over time.",
            "13 lead flows live today.",
            "Every lead archived before it is routed.",
            "Leads delivered to the right dealership CRM and salesperson within seconds.",
        ],
        stack: ["Meta lead ads", "Lead Router", "Dealership CRMs"],
        services: ["crm-automation", "n8n-make-automation", "ai-automation"],
    },
    {
        slug: "coaching-platform-consolidation",
        sector: "Coaching / E-commerce",
        title: "About 20 separate services consolidated into one owned stack",
        metaTitle: "Coaching platform consolidation case study",
        description:
            "Case study: an executive coaching practice's website, store, membership, community, scheduling, CRM and accounting rebuilt as one owned stack.",
        summary:
            "An executive coaching practice's website, store, membership, community, scheduling, CRM and accounting, about 20 services, consolidated into one owned stack.",
        stat: "~20",
        statLabel: "services consolidated into one stack",
        challenge: [
            "The practice had grown one tool at a time: a website here, a store there, separate membership, community, scheduling, CRM and accounting services. About 20 in all, each with its own login, its own bill and its own copy of the customer.",
            "Nothing talked to anything else properly, so a single client could look different in every system, and the practice did not truly own the platform its business ran on.",
        ],
        built: [
            {
                title: "One website and store",
                body: "The public site and the online store rebuilt as one owned platform.",
            },
            {
                title: "Membership and community",
                body: "Members, content access and community brought into the same stack, with one record per person.",
            },
            {
                title: "Scheduling, CRM and accounting",
                body: "Bookings, client records and accounting connected so a sale, a booking and an invoice refer to the same client.",
            },
        ],
        results: [
            "About 20 separate services replaced by one owned stack.",
            "One customer record across store, membership, scheduling and CRM.",
            "Built and in final acceptance testing before go-live.",
        ],
        stack: ["Website and store", "Membership and community", "Scheduling", "CRM", "Accounting"],
        services: ["custom-software-development", "crm-automation", "ai-automation"],
    },
    {
        slug: "odoo-to-vtiger-crm-migration",
        sector: "Distribution / CRM",
        title: "Odoo to Vtiger CRM, with years of history intact",
        metaTitle: "Odoo to Vtiger CRM migration case study",
        description:
            "Case study: a distribution business moved from Odoo to Vtiger CRM with years of customers, products, quotes and invoices, and their links repaired.",
        summary:
            "A distribution business moved from Odoo to Vtiger CRM, bringing years of customers, products, quotes and invoices across with their links repaired.",
        stat: "1",
        statLabel: "CRM, years of history intact",
        challenge: [
            "A distribution business was moving from Odoo to Vtiger CRM. Its history was the valuable part: years of customers, products, quotes and invoices that sales relied on every day.",
            "A plain export and import would have broken the links between records, leaving quotes with no customer and invoices pointing at products that no longer matched. Some of those links were already broken in the old system.",
        ],
        built: [
            {
                title: "Customer and product migration",
                body: "Years of customer accounts and the product catalogue moved from Odoo into Vtiger CRM.",
            },
            {
                title: "Quote and invoice history",
                body: "Past quotes and invoices brought across, so sales can still see what each customer bought and was offered.",
            },
            {
                title: "Relational integrity repair",
                body: "Links between customers, products, quotes and invoices rebuilt and checked, including ones that were broken before the move.",
            },
        ],
        results: [
            "Years of customers, products, quotes and invoices moved to Vtiger CRM.",
            "Relationships between records repaired and intact.",
            "One CRM for the business to work from.",
        ],
        stack: ["Odoo", "Vtiger CRM"],
        services: ["crm-automation", "custom-software-development"],
    },
];
