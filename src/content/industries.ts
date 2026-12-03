import type { LandingPage } from "./types";

export const industries: LandingPage[] = [
    {
        slug: "car-dealerships",
        kind: "industry",
        nav: "Car dealerships",
        title: "AI for Car Dealerships South Africa: Lead Automation",
        description:
            "Meta leads routed to the right branch and salesperson in seconds, plus dealer CRM, websites and aftersales tools for South African dealer groups.",
        keywords: [
            "AI for car dealerships South Africa",
            "dealership lead automation",
            "car dealer CRM",
            "lead response time",
        ],
        eyebrow: "Industries / Motor retail",
        h1: "AI for car dealerships in South Africa that gets every lead to the right salesperson",
        lead: "AI for car dealerships in South Africa starts with the lead: every Meta lead is captured, archived first, then routed to the right dealership, CRM and salesperson within seconds. Around that we build and run dealer websites, CRM, aftersales tools and marketing content, so a group can see every lead by brand and branch.",
        summary:
            "Archive-first Meta lead routing, dealer CRM, websites and aftersales tools for dealerships and multi-brand dealer groups.",
        problemsTitle: "Where dealerships lose sales they already paid for",
        problems: [
            {
                title: "Leads sit unanswered",
                body: "A Facebook lead arrives on a Friday evening and nobody opens it until Monday. By then the buyer has spoken to two other dealers, and the ad spend that produced the lead is gone.",
            },
            {
                title: "Leads land at the wrong branch or salesperson",
                body: "A group with several brands and branches shares one inbox or one CRM queue. Someone forwards leads by hand, to the wrong branch, or to a salesperson who is on leave.",
            },
            {
                title: "No single view per brand, and OEM reports by hand",
                body: "Each brand has its own pages, forms and campaigns. Answering how many leads each brand and branch received this month, and what happened to them, takes a spreadsheet exercise every time the OEM asks.",
            },
            {
                title: "Aftersales customers drift away",
                body: "Once the car leaves the floor the relationship thins out. Services go to the workshop down the road because the dealership was not the easiest number to find when the warning light came on.",
            },
        ],
        deliverTitle: "What we build and run for dealerships",
        deliverables: [
            {
                title: "Archive-first lead capture",
                body: "Every Meta lead is stored the moment it arrives, before any routing happens. A CRM outage, a changed form or a broken integration never means a lost lead, because the original is always on record.",
            },
            {
                title: "Routing by brand, branch and salesperson",
                body: "Rules per brand, branch, model and working hours decide where each lead goes. It lands in the right CRM and the salesperson is notified by email or WhatsApp within seconds.",
            },
            {
                title: "Dealer CRM, hosted and set up",
                body: "Vtiger CRM configured for dealership pipelines, users and branches, hosted on our own servers with nightly off-site backups, or delivery into the CRM your group already runs.",
            },
            {
                title: "Lead reporting per brand and branch",
                body: "One view of leads by brand, branch, campaign and outcome, with exports shaped for the OEM reporting you already submit, instead of a monthly copy-and-paste exercise.",
            },
            {
                title: "Dealer websites and domain estates",
                body: "Fast dealer websites served on the edge with Cloudflare Workers, sending enquiries into the same routing, plus audits of the hosting and DNS estate behind a group's domains.",
            },
            {
                title: "Aftersales and content tools",
                body: "KeyTap NFC keyrings put service booking and roadside help on the customer's keys, and Vibe Marketing produces brand content with your approval before anything is posted.",
            },
        ],
        steps: [
            {
                title: "Free 10-minute audit call",
                body: "Tell us where leads come from today and where they end up. You get a one-page audit: what to fix first, the rough saving and how we would prove it.",
            },
            {
                title: "Map and baseline every lead source",
                body: "We list every page, form, ad account and CRM per brand and branch, send test leads end to end, and measure how long real leads take to reach a person today.",
            },
            {
                title: "Switch over flow by flow",
                body: "One brand or branch at a time moves onto the new routing. The old route stays as a fallback until the new one has passed with real leads.",
            },
            {
                title: "Run it and report",
                body: "We monitor every flow, keep run logs of each lead received and delivered, and report before and after numbers as a managed service.",
            },
        ],
        proof: [
            {
                stat: "106",
                label: "automation scenarios built for dealership leads",
                body: "Built over time for motor dealerships and dealer groups across multiple vehicle brands, covering capture, archiving, routing and notification.",
                workSlug: "dealership-lead-routing",
            },
            {
                stat: "13",
                label: "lead flows live today",
                body: "Meta lead-ad flows running in production, each archiving the lead first and then delivering it to the right dealership's CRM and salesperson.",
                workSlug: "dealership-lead-routing",
            },
            {
                stat: "75",
                label: "domains audited for a motor group",
                body: "A hosting and DNS estate audit across a motor group's websites and email domains: who owns what, what renews when, and where the risks sit.",
            },
        ],
        tools: [
            "Meta lead ads",
            "Meta business APIs",
            "WhatsApp Business",
            "Vtiger CRM",
            "n8n",
            "Make",
            "Cloudflare Workers",
            "Microsoft 365",
            "NFC hardware",
        ],
        pricing:
            "We scope the work after the free audit and price it against what the current manual handling costs you, including leads that go cold. Build work is a fixed scope per sprint. Once flows are live, a monthly managed-service fee covers hosting, monitoring, fixes and reporting. We do not publish rand amounts because a single dealership and a multi-brand group are very different jobs.",
        faqs: [
            {
                q: "What does AI for car dealerships in South Africa actually do?",
                a: "It mostly removes the delay between a buyer showing interest and a salesperson responding. In practice that means capturing every Meta lead, routing it to the right branch and person within seconds, logging it in the CRM, and reporting per brand. The AI and automation sit behind the scenes. Your salespeople still sell, they just stop waiting for forwarded emails.",
            },
            {
                q: "How fast can a Facebook lead reach a dealership salesperson?",
                a: "Within seconds of the buyer submitting the form. The lead is archived first, matched to a brand, branch and salesperson by your rules, written into the CRM and sent as a notification by email or WhatsApp. Response time then depends on your people, and the run logs show exactly when each lead was delivered.",
            },
            {
                q: "Can dealership lead automation work with our existing CRM?",
                a: "Usually yes. If your CRM accepts data through an API, a web form or email, we can deliver leads into it, and we confirm this on the audit by sending test leads end to end. If the group has no workable CRM, we can host and set up Vtiger CRM for you instead.",
            },
            {
                q: "What happens to our leads if the CRM goes down?",
                a: "Nothing is lost. Every lead is archived the moment Meta sends it, before routing starts. If the CRM or an integration fails, the lead is flagged in the run log and can be delivered once the system is back. That archive-first design is the main difference from a quick Zapier connection.",
            },
            {
                q: "How much does dealership lead automation cost in South Africa?",
                a: "It depends on how many brands, branches, forms and CRMs are involved, so we price after a free audit. The build is a fixed scope per sprint, priced against the cost of leads going cold today. After go-live there is a monthly managed-service fee for hosting, monitoring and reporting.",
            },
        ],
        related: [
            "/products/lead-router",
            "/products/keytap",
            "/insights/ai-for-car-dealerships",
            "/insights/meta-lead-ads-to-crm",
        ],
    },
    {
        slug: "financial-services",
        kind: "industry",
        nav: "Financial services",
        title: "AI Automation for Financial Services in South Africa",
        description:
            "FICA onboarding, sanctions screening, regulatory monitoring and audit-ready records for South African financial services firms, built and run for you.",
        keywords: [
            "AI automation for financial services",
            "FICA automation",
            "compliance automation South Africa",
            "regulatory monitoring",
        ],
        eyebrow: "Industries / Financial services",
        h1: "AI automation for financial services firms that live under FICA, FAIS and the FSCA",
        lead: "AI automation for financial services firms in South Africa has to hold up in front of a regulator, not just save time. We build and run FICA onboarding, sanctions screening, regulatory monitoring and reporting systems with run logs, human approval checkpoints and secrets in a vault, so your compliance team spends its time on judgement calls.",
        summary:
            "FICA onboarding, sanctions screening, regulatory monitoring and board packs for SA financial services firms, with a full audit trail.",
        problemsTitle: "What compliance work looks like before it is automated",
        problems: [
            {
                title: "FICA onboarding runs on email and spreadsheets",
                body: "Clients send ID copies and proof of address in five different emails. Someone checks them, chases what is missing, screens names by hand and files it all where the next auditor may or may not find it.",
            },
            {
                title: "Regulatory updates arrive faster than anyone can read them",
                body: "Notices from the FSCA, FIC, SARB, SARS and the Government Gazette land in shared inboxes. Someone has to read each one, decide if it applies, and remember to act on it.",
            },
            {
                title: "Proving who did what takes days",
                body: "When the regulator or an auditor asks for the history of a client file, the answer is spread across mailboxes, shared drives and memory. Rebuilding the trail is slow and stressful.",
            },
            {
                title: "Board packs and billing are assembled by hand",
                body: "Every month someone pulls figures from several systems, formats them, checks them twice and sends them out. It is skilled work spent on copying, and errors only show up later.",
            },
        ],
        deliverTitle: "What we build for financial services firms",
        deliverables: [
            {
                title: "FICA onboarding and sanctions screening",
                body: "Structured document collection, completeness checks, sanctions screening and a reviewer queue. A person approves every exception, and every decision is recorded against the client file.",
            },
            {
                title: "Regulatory alert monitoring",
                body: "Monitors on primary sources such as the Gazette, SARS, FSCA, SARB and FIC, with each alert classified, traced to its source and summarised in a daily digest for the compliance team.",
            },
            {
                title: "FAIS compliance and billing workflows",
                body: "Scheduled checks, reminders and billing runs that used to live in a spreadsheet, now run by one automation engine with a log of every run.",
            },
            {
                title: "Board packs and management reporting",
                body: "Figures pulled from your systems on schedule and assembled into the pack format your board already uses, ready for a person to review rather than build.",
            },
            {
                title: "Mailbox consolidation and search",
                body: "Legal and compliance mailboxes consolidated into one archive with original timestamps preserved, so a file history can be produced quickly for e-discovery or an audit.",
            },
            {
                title: "Multi-tenant platform with a vault",
                body: "For groups running several entities or client firms: one platform, separate tenants, secrets held in a vault, and signed deployments that nobody has to do by hand.",
            },
        ],
        steps: [
            {
                title: "Audit and baseline",
                body: "We start with the compliance workflow that costs the most hours or carries the most risk, and record how long it takes and where it fails today.",
            },
            {
                title: "Roadmap with your compliance officer",
                body: "We agree what is automated, where a person must approve, what is logged and where data lives, before any build starts.",
            },
            {
                title: "Build and connect in sprints",
                body: "Each sprint delivers a working piece, tested against real past cases, with a rollback plan and a reviewer checkpoint built in.",
            },
            {
                title: "Operate and prove",
                body: "We run the system as a managed service and hand over run logs, pass rates and mapped failure categories you can show an auditor.",
            },
        ],
        proof: [
            {
                stat: "12",
                label: "automation domains on one compliance platform",
                body: "A multi-tenant platform covering FICA onboarding, sanctions screening, FAIS compliance and billing, municipal payments and board packs, with one engine running every tenant's scheduled jobs.",
                workSlug: "compliance-platform-financial-services",
            },
            {
                stat: "4 117",
                label: "regulatory alerts parsed with zero parse failures",
                body: "Taken from 976 emails, sorted into 174 alert categories traced back to primary government sources, now watched by 18 source monitors.",
                workSlug: "regulatory-alert-monitor",
            },
            {
                stat: "117 423",
                label: "mailbox items consolidated for a legal archive",
                body: "Copied with original timestamps for e-discovery, checkpointed per message, with every copied, skipped or failed item in the run log and no silent losses.",
                workSlug: "legal-mailbox-consolidation",
            },
        ],
        tools: [
            "Microsoft 365",
            "Microsoft Graph",
            "Dataverse",
            "Postgres",
            "Azure Key Vault",
            "Docker",
            "n8n",
            "Claude and other LLMs",
        ],
        pricing:
            "We scope after the free audit and price against the manual cost of the compliance workflow being replaced, including the review hours it takes today. Build work is a fixed scope per sprint, and running the system afterwards is a monthly managed-service fee. No rand amounts here, because a single FICA workflow and a multi-tenant platform are different projects.",
        faqs: [
            {
                q: "Is AI automation for financial services safe under POPIA?",
                a: "It can be, if it is designed that way from the start. We keep client data in your environment or our private hosting, restrict access by role, keep personal information out of logs and put a person at every decision that matters. We do not give legal advice, so your compliance officer signs off the design before we build.",
            },
            {
                q: "Can FICA onboarding be automated in South Africa?",
                a: "The admin around it can, and that is most of the work. Document collection, completeness checks, sanctions screening, reminders and filing can all run automatically. The judgement stays with your people: exceptions and approvals go to a reviewer queue, and every decision is recorded against the client file for your records.",
            },
            {
                q: "How do you monitor regulatory changes from the FSCA, FIC and SARB?",
                a: "We set up monitors on the primary sources, such as the Gazette, SARS, FSCA, SARB and FIC, and classify each new alert into categories your team already uses. A daily digest goes to compliance, and a health dashboard shows whether every source monitor is still working, so a silent failure gets noticed.",
            },
            {
                q: "Where does our client data live when you automate compliance?",
                a: "Either inside your own environment, such as Microsoft 365 or Dataverse, or on our private self-managed servers, agreed in writing before we build. Secrets sit in a vault, access is logged, and backups run nightly off-site. We do not copy client files into public AI tools.",
            },
            {
                q: "How much does compliance automation cost in South Africa?",
                a: "It depends on the workflow, so we price after a free audit rather than from a rate card. The build is a fixed scope per sprint, priced against the hours and risk of the manual process today. Running and monitoring it afterwards is a monthly managed-service fee.",
            },
        ],
        related: [
            "/services/popia-compliant-ai",
            "/services/document-ai",
            "/work/compliance-platform-financial-services",
            "/work/regulatory-alert-monitor",
        ],
    },
    {
        slug: "property",
        kind: "industry",
        nav: "Property",
        title: "AI Automation for Property Companies in South Africa",
        description:
            "Turnover reporting, FICA onboarding, tenant communication, municipal payments and document search, built for property groups in South Africa.",
        keywords: [
            "AI automation for property companies",
            "property management automation",
            "tenant turnover reporting",
            "FICA for property",
        ],
        eyebrow: "Industries / Property",
        h1: "AI automation for property companies: reporting, compliance and documents",
        lead: "AI automation for property companies is mostly about the paperwork behind the buildings: tenant figures, FICA, municipal accounts and years of email. We build reporting, compliance, document and email systems for groups in and around property in South Africa, connected to the systems you already use and run as a managed service.",
        summary:
            "Reporting, FICA onboarding, document handling and email systems for property groups and the firms that serve them.",
        problemsTitle: "Where property teams lose their week",
        problems: [
            {
                title: "Tenant figures arrive in every format",
                body: "Turnover figures come in as PDFs, spreadsheets and email bodies, each tenant in its own layout. Someone retypes them every month before anyone can see how a centre is trading.",
            },
            {
                title: "FICA for buyers, tenants and landlords",
                body: "Each transaction needs the same documents checked and filed, and the chasing happens by email. When a file is audited later, the evidence is spread across inboxes.",
            },
            {
                title: "Municipal accounts eat admin time",
                body: "Accounts per property, per meter, per month. Checking them, paying them and querying the wrong ones is repetitive work that still needs care.",
            },
            {
                title: "Email is the filing system",
                body: "Leases, correspondence and approvals live in personal mailboxes. When someone leaves, or a dispute comes up, finding the right thread takes hours.",
            },
        ],
        deliverTitle: "What we build for property groups",
        deliverables: [
            {
                title: "Turnover and figures reporting",
                body: "We build intake that reads tenant submissions in their different formats, checks them for gaps and builds the monthly report, with a person reviewing anything that does not add up.",
            },
            {
                title: "FICA onboarding",
                body: "Document requests, completeness checks, screening and filing for buyers, tenants and landlords, with every approval recorded. Your compliance person stays the decision-maker.",
            },
            {
                title: "Municipal payment processing",
                body: "Accounts captured and checked against what you expect per property, queued for approval and processed, with a log of what was paid and what was queried.",
            },
            {
                title: "Email archive you can ask questions",
                body: "The company's email history made searchable in plain English, with answers that link to the source messages, so a lease question does not depend on one person's memory.",
            },
            {
                title: "Lead qualification and tenant communication",
                body: "Enquiries from portals, WhatsApp and the website sorted and qualified before an agent calls, and routine tenant notices drafted for a person to approve before sending.",
            },
            {
                title: "Document handling",
                body: "Leases, invoices and compliance documents classified on arrival and filed against the right property and party, so they can be found later without a search party.",
            },
        ],
        steps: [
            {
                title: "Free audit call",
                body: "Ten minutes on the task that costs your team the most time. You get a one-page audit with what to build first and how we would measure it.",
            },
            {
                title: "Baseline the current process",
                body: "We time the work as it happens today and collect real past examples, such as last quarter's turnover submissions, to test against.",
            },
            {
                title: "Build one workflow at a time",
                body: "The first workflow goes live in production with run logs and an approval step, then the next one is added on the same platform.",
            },
            {
                title: "Run it as a managed service",
                body: "We host, monitor and fix it, and report the before and after numbers so you can judge it on results.",
            },
        ],
        proof: [
            {
                stat: "12",
                label: "automation domains, including FICA and municipal payments",
                body: "A multi-tenant compliance platform that runs FICA onboarding, sanctions screening and municipal payment processing on one automation engine.",
                workSlug: "compliance-platform-financial-services",
            },
            {
                stat: "58/58",
                label: "tests passing at handover",
                body: "A company's whole email history made searchable in plain English, with answers that cite their sources, built on infrastructure the client already ran.",
                workSlug: "email-archive-search",
            },
            {
                stat: "117 423",
                label: "mailbox items consolidated with no silent losses",
                body: "Copied with original timestamps preserved, checkpointed per message, with every copied, skipped or failed item listed in the run log.",
                workSlug: "legal-mailbox-consolidation",
            },
        ],
        tools: [
            "Microsoft 365",
            "Microsoft Graph",
            "WhatsApp Business",
            "Vtiger CRM",
            "Sage",
            "n8n",
            "Supabase",
            "Claude and other LLMs",
        ],
        pricing:
            "After the free audit we scope one workflow and price it against the manual cost of doing it today. The build is a fixed scope per sprint, and once it is live a monthly managed-service fee covers hosting, monitoring and changes. We do not quote rand amounts upfront, because a turnover report for one centre and a full FICA flow are different jobs.",
        faqs: [
            {
                q: "What can AI automation for property companies actually do?",
                a: "It takes over the repetitive admin around properties: reading tenant turnover submissions, FICA document checks, municipal account processing, filing leases and searching old email. People still approve payments, exceptions and anything sent to a tenant. The aim is that your team reviews work instead of retyping it.",
            },
            {
                q: "Can tenant turnover reporting be automated?",
                a: "Yes, for most of the work. We build intake that reads submissions in the formats tenants actually send, flags missing or odd figures, and produces the monthly report. A person reviews the exceptions. We test it against past submissions before it goes live, so you can see how it handles your real data.",
            },
            {
                q: "Can AI qualify property enquiries before an agent calls back?",
                a: "Yes. Enquiries from your website, WhatsApp and portals can be captured in one place, asked a few qualifying questions and routed to the right agent with a summary. The agent still makes the call. Nothing is promised to a buyer or tenant without a person approving it.",
            },
            {
                q: "Can you automate FICA for property transactions?",
                a: "We can automate the admin: requesting documents, checking completeness, screening names, reminding parties and filing everything against the transaction. Your compliance person keeps the decisions and approves exceptions. We do not give legal advice on what FICA requires of your business, we build the process your compliance officer signs off.",
            },
            {
                q: "How much does property management automation cost in South Africa?",
                a: "We price per workflow after a free audit, against what the manual process costs you today. Build work is a fixed scope per sprint, and running it afterwards is a monthly managed-service fee. There is no rate card, because property groups differ a lot in systems and volumes.",
            },
        ],
        related: [
            "/services/document-ai",
            "/services/whatsapp-automation",
            "/work/email-archive-search",
            "/audit",
        ],
    },
    {
        slug: "professional-services",
        kind: "industry",
        nav: "Professional services",
        title: "AI Automation for Professional Services Firms",
        description:
            "Client onboarding, bookkeeping capture, marketing and one owned stack for coaches, consultants, bookkeepers and law and advisory practices in South Africa.",
        keywords: [
            "AI automation for professional services",
            "coaching business automation",
            "bookkeeping automation",
            "client onboarding automation",
        ],
        eyebrow: "Industries / Professional services",
        h1: "AI automation for professional services: less admin around the client work",
        lead: "AI automation for professional services practices takes the admin off the people who bill for their expertise. For coaches, consultants, bookkeepers and law and advisory practices we automate client onboarding, bookkeeping capture, marketing and scheduling, and consolidate scattered subscriptions into one stack you own, so partners spend their hours on clients.",
        summary:
            "Client onboarding, bookkeeping capture, marketing and one owned stack for coaches, consultants, bookkeepers and advisory practices.",
        problemsTitle: "The admin that eats a practice's billable hours",
        problems: [
            {
                title: "Every new client starts with the same email chain",
                body: "Intake questions, engagement letter, documents, a meeting time, an invoice. It is the same sequence every time, typed by hand, and something gets missed when the practice is busy.",
            },
            {
                title: "Too many subscriptions that do not talk",
                body: "Website, store, membership, community, scheduling, CRM and accounting each have their own login and bill. Client details are copied between them and nobody is sure which one is correct.",
            },
            {
                title: "Bank statements retyped line by line",
                body: "Bookkeepers spend the first days of every month capturing transactions from PDF statements before any real bookkeeping or advice can start.",
            },
            {
                title: "Marketing stops when client work picks up",
                body: "Posts go out in bursts when there is time and disappear for weeks when there is not, which is exactly when the next pipeline should be filling.",
            },
        ],
        deliverTitle: "What we build for practices",
        deliverables: [
            {
                title: "Client onboarding automation",
                body: "An intake form that creates the CRM record, drafts the engagement letter for approval, requests documents, offers meeting times and raises the first invoice, in one flow.",
            },
            {
                title: "One owned stack instead of many subscriptions",
                body: "Website, store, membership, community, scheduling, CRM and accounting consolidated into a stack the practice owns, with one record per client.",
            },
            {
                title: "Bookkeeping capture",
                body: "PDF bank statements read by AI into transactions for the bookkeeper to review, with P&L, cash flow and VAT201 figures built from the reviewed data, through our Z-Books product.",
            },
            {
                title: "Marketing that keeps going",
                body: "Content drafted in your voice by Vibe Marketing, approved by you from your phone, then published on schedule, so the practice stays visible in busy months.",
            },
            {
                title: "Quotes and invoices from the CRM",
                body: "Quotes and invoices with VAT created from the client record, so proposals and billing are not retyped from email into accounting.",
            },
            {
                title: "Searchable practice knowledge",
                body: "Past advice, templates and correspondence made searchable in plain English with sources, so juniors find the precedent without asking a partner.",
            },
        ],
        steps: [
            {
                title: "Free 10-minute audit call",
                body: "Tell us where your week goes. You get a one-page audit with the first workflow to automate, the rough saving and how we would prove it.",
            },
            {
                title: "Map the client journey",
                body: "We walk through enquiry, onboarding, delivery and billing with you and note every hand-off, login and copy-paste along the way.",
            },
            {
                title: "Build, then walk it like a client",
                body: "Each workflow is built in sprints and walked end to end in a real browser, as a new client would experience it, before anyone outside the practice sees it.",
            },
            {
                title: "Run and improve",
                body: "We host and monitor it as a managed service, and your time is mostly short approval messages rather than admin.",
            },
        ],
        proof: [
            {
                stat: "About 20",
                label: "separate services consolidated into one owned stack",
                body: "An executive coaching practice's website, store, membership, community, scheduling, CRM and accounting, built as one stack the practice owns.",
                workSlug: "coaching-platform-consolidation",
            },
            {
                stat: "19",
                label: "encoded expert marketing skills",
                body: "An AI-first marketing operating system with per-client agents on Telegram, human approval before anything publishes, and publishing to seven channels.",
                workSlug: "ai-marketing-operating-system",
            },
            {
                stat: "VAT201",
                label: "generated from an uploaded bank statement",
                body: "AI extracts every transaction from a PDF bank statement for the bookkeeper to review, then the system produces P&L, cash flow and VAT201 figures.",
                workSlug: "ai-bookkeeping-saas",
            },
        ],
        tools: [
            "Microsoft 365",
            "Vtiger CRM",
            "Sage",
            "Odoo",
            "WhatsApp Business",
            "Telegram",
            "n8n",
            "Next.js",
            "Supabase",
        ],
        pricing:
            "We scope after the free audit and price against the manual cost of the workflow being replaced, usually measured in partner or staff hours. The build is a fixed scope per sprint, and running it is a monthly managed-service fee. No rand amounts here: a solo coach and a multi-partner firm need different things.",
        faqs: [
            {
                q: "What can AI automation for professional services firms do in practice?",
                a: "It handles the repeatable admin around client work: onboarding, document requests, scheduling, quotes and invoices, bookkeeping capture and marketing posts. The advice, the judgement and the client relationship stay with you. You approve anything that goes to a client, and you get the hours back.",
            },
            {
                q: "Can client onboarding be automated for a law or advisory practice?",
                a: "Yes. A single intake can create the client record, draft the engagement letter for your approval, request documents, book the first meeting and raise the invoice. Anything legal in nature is reviewed by a person in the practice before it goes out. We build to your process, not a generic template.",
            },
            {
                q: "Is there bookkeeping automation for South African bookkeepers?",
                a: "Yes, and it is where we are building our own product, Z-Books. You upload a PDF bank statement, AI extracts every transaction for you to review, and the system builds P&L, cash flow and VAT201 figures, with payroll against SARS tables. Z-Books is in build, so we can talk about early access.",
            },
            {
                q: "Can a coaching business run on one system instead of many subscriptions?",
                a: "In most cases, yes. We have consolidated a coaching practice's website, store, membership, community, scheduling, CRM and accounting, about 20 separate services, into one owned stack. The benefit is one record per client and fewer bills, but we only recommend it after mapping what you use today.",
            },
            {
                q: "How much does AI automation cost for a small professional practice?",
                a: "We price after a free audit, against the hours the workflow costs the practice today. The build is a fixed scope per sprint and is usually one workflow at a time. Hosting, monitoring and changes afterwards are a monthly managed-service fee. We do not publish a rate card.",
            },
        ],
        related: [
            "/products/z-books",
            "/products/vibe-marketing",
            "/work/coaching-platform-consolidation",
            "/services/crm-automation",
        ],
    },
];
