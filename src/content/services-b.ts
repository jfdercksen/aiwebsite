import type { LandingPage } from "./types";

export const servicesB: LandingPage[] = [
    // 1. CRM automation
    {
        slug: "crm-automation",
        kind: "service",
        nav: "CRM automation",
        title: "CRM Automation South Africa: Lead to Invoice",
        description:
            "CRM automation in South Africa: leads land in your CRM, get assigned and followed up, quotes and invoices are generated and you get a daily report.",
        keywords: [
            "CRM automation South Africa",
            "lead automation",
            "Vtiger CRM",
            "CRM integration",
            "sales follow-up automation",
        ],
        eyebrow: "Service / CRM automation",
        h1: "CRM automation in South Africa, from first enquiry to paid invoice",
        lead:
            "CRM automation in South Africa should mean your sales team stops typing and starts selling. We make every lead land in the CRM on its own, assign it to the right person, chase the follow-up, generate quotes and invoices with VAT, and send you a daily report. We host and manage Vtiger, or connect the CRM you already run.",
        summary:
            "Leads captured, assigned and followed up automatically, with quotes, invoices and daily reporting coming out of the CRM instead of spreadsheets.",
        problemsTitle: "Where the CRM is letting sales down",
        problems: [
            {
                title: "Leads arrive from everywhere",
                body:
                    "Facebook forms, the website, WhatsApp, a shared inbox and a salesperson's cellphone. Someone copies them into the CRM when they have time, so some never get there and the rest arrive a day late.",
            },
            {
                title: "Nobody knows who owns a lead",
                body:
                    "Leads sit unassigned until a manager hands them out. By the time the salesperson calls, the buyer has spoken to a competitor who answered first.",
            },
            {
                title: "Quotes and invoices are built by hand",
                body:
                    "The deal is agreed in the CRM, then retyped into a quote template and again into the accounting system. Prices drift, VAT gets miscalculated and the same customer exists three times.",
            },
            {
                title: "The pipeline report takes a morning",
                body:
                    "Every Monday someone exports to Excel to work out what came in, who followed up and what closed. The numbers are stale before the meeting starts and nobody trusts them.",
            },
        ],
        deliverTitle: "What we build into your CRM",
        deliverables: [
            {
                title: "Automatic lead capture",
                body:
                    "Meta lead ads, website forms, WhatsApp and email enquiries go straight into the CRM as records. Every lead is archived first, so even if a system is down nothing is lost and it can be replayed.",
            },
            {
                title: "Assignment and routing rules",
                body:
                    "Leads go to the right branch, team or salesperson by area, product, source or round robin, within seconds. The salesperson gets a notification with the details they need to call.",
            },
            {
                title: "Follow-up that does not depend on memory",
                body:
                    "Tasks and reminders are created when a lead arrives and escalate when they are ignored. Untouched leads are flagged to a manager instead of quietly going cold.",
            },
            {
                title: "Quotes and invoices with VAT",
                body:
                    "Quotes and invoices are generated from the CRM record with the correct products, prices and VAT, then handed to a person to approve before they go out.",
            },
            {
                title: "Hosted and managed Vtiger",
                body:
                    "We set up, host, back up and maintain Vtiger CRM on our own private servers. If you already run Odoo, Sage or Microsoft tools, we integrate with those instead of replacing them.",
            },
            {
                title: "Daily pipeline and spend reports",
                body:
                    "A short report every morning: new leads by source, response times, open quotes and what closed. Delivered to email or Telegram, built from the CRM data, not a spreadsheet.",
            },
        ],
        steps: [
            {
                title: "Map the lead journey",
                body:
                    "We trace every route a lead takes today, from the ad or form to the invoice, and count where they are dropped or delayed. That becomes the baseline we measure against.",
            },
            {
                title: "Clean the data",
                body:
                    "Duplicates merged, products and price lists checked, users and teams set up. If you are moving CRMs, we migrate customers, quotes and invoices with the links between them intact.",
            },
            {
                title: "Connect and automate, one flow at a time",
                body:
                    "Capture first, then routing, then follow-up, then quotes and invoices. Each flow is tested end to end with real leads before your team relies on it.",
            },
            {
                title: "Run it and report",
                body:
                    "We monitor every flow, fix failures before your team notices and show you the before and after: leads captured, time to first contact and quotes sent.",
            },
        ],
        proof: [
            {
                stat: "13",
                label: "lead flows live for motor dealerships",
                body:
                    "Meta lead ads for dealerships and dealer groups, archived first and routed to the right dealership's CRM and salesperson within seconds. 106 automation scenarios built over time.",
                workSlug: "dealership-lead-routing",
            },
            {
                stat: "Odoo to Vtiger",
                label: "full CRM migration",
                body:
                    "A distribution business moved years of customers, products, quotes and invoices from Odoo to Vtiger, with the relationships between records repaired along the way.",
                workSlug: "odoo-to-vtiger-crm-migration",
            },
            {
                stat: "07:00",
                label: "daily ad-spend report, every day",
                body:
                    "Agents in our marketing operating system create CRM quotes and invoices with VAT and deliver a daily ad-spend report at 07:00, with human approval before anything goes out.",
                workSlug: "ai-marketing-operating-system",
            },
        ],
        tools: [
            "Vtiger CRM",
            "Odoo",
            "Sage",
            "Microsoft 365",
            "Meta lead ads",
            "WhatsApp Business",
            "n8n",
            "Make",
            "Telegram",
        ],
        pricing:
            "CRM automation is scoped after the free 10-minute audit call. We price it against what the manual work costs you today: the hours spent capturing, chasing and retyping, and the leads lost along the way. Each sprint has a fixed scope and a fixed price agreed before it starts. Once the flows are live, a monthly managed-service fee covers hosting, monitoring, fixes and the daily reporting.",
        faqs: [
            {
                q: "How much does CRM automation cost in South Africa?",
                a:
                    "It depends on how many lead sources, flows and systems are involved, so we price after a free 10-minute audit call rather than from a rate card. The build is quoted per sprint with a fixed scope, measured against the cost of the manual work it replaces. After go-live there is a monthly fee for hosting, monitoring and support. You see the scope and price before anything starts.",
            },
            {
                q: "Can you automate Facebook lead ads into my CRM?",
                a:
                    "Yes. We connect Meta lead ads directly to the CRM, so each lead is archived, created as a record and assigned to a salesperson within seconds of the form being submitted. This is the same archive-first approach we run for motor dealerships, where every lead is kept even if the CRM is briefly unavailable, then replayed when it is back.",
            },
            {
                q: "Do I have to switch to Vtiger?",
                a:
                    "No. We host and manage Vtiger for clients who want a CRM they control without licence fees per user, but we also automate around Odoo, Sage and Microsoft systems. If your current CRM does the job, we connect to it. If it is the problem, we can migrate your data across and keep the history intact.",
            },
            {
                q: "Can the CRM create quotes and invoices automatically?",
                a:
                    "Yes. Quotes and invoices can be generated from the deal or contact record with the right products, prices and VAT. We keep a human approval step before anything is sent to a customer, so a person checks the document and the automation does the typing. Invoices can also be pushed to your accounting system so nothing is captured twice.",
            },
            {
                q: "How do you migrate from one CRM to another without losing data?",
                a:
                    "We export everything, map each field and relationship, load it into the new CRM and then check record counts and links against the original. Customers stay linked to their quotes, invoices and products. We did this for a distribution business moving from Odoo to Vtiger, repairing broken relationships in the old data as part of the move.",
            },
            {
                q: "Will my sales team actually use an automated CRM?",
                a:
                    "They use it more, because it stops asking them to capture data. Leads arrive already in the CRM and assigned, reminders appear on their own and quotes are built for them. The work left for the salesperson is calling the customer and approving the quote, which is the part they wanted to do anyway.",
            },
        ],
        related: [
            "/products/hosted-crm",
            "/products/lead-router",
            "/industries/car-dealerships",
            "/insights/meta-lead-ads-to-crm",
        ],
    },

    // 2. Document AI
    {
        slug: "document-ai",
        kind: "service",
        nav: "Document AI",
        title: "Document Processing Automation with AI",
        description:
            "Document processing automation for SA businesses: invoices, bank statements and emails extracted, checked and filed by AI, people review the exceptions.",
        keywords: [
            "document processing automation",
            "invoice data extraction South Africa",
            "AI data extraction",
            "bank statement processing",
            "email archive search",
        ],
        eyebrow: "Service / Document AI",
        h1: "Document processing automation that accounts for every page",
        lead:
            "Document processing automation takes the invoices, bank statements, alerts and emails your team reads and retypes, and turns them into checked data in the right system. AI extracts and classifies, rules check the result, and a person reviews only the exceptions. Every document is logged as processed, skipped or flagged, so nothing disappears between the inbox and the ledger.",
        summary:
            "AI extracts, checks and files invoices, statements and emails, a person reviews the exceptions, and the run log accounts for every item.",
        problemsTitle: "What paperwork is costing you",
        problems: [
            {
                title: "Skilled people doing data capture",
                body:
                    "Your bookkeeper or administrator spends hours keying in supplier invoices and bank statement lines. It is slow, it is boring and it is where the expensive mistakes come from.",
            },
            {
                title: "Documents arrive in every format",
                body:
                    "Scanned PDFs, emailed attachments, photos from a phone, statements from every bank. Templates and macros break every time a supplier changes their layout.",
            },
            {
                title: "You cannot prove nothing was missed",
                body:
                    "When an auditor or a client asks whether every document was handled, the honest answer is that you think so. There is no record of what came in, what was captured and what was skipped.",
            },
            {
                title: "Years of email nobody can search",
                body:
                    "The answer to a client query or a dispute is somewhere in years of mailboxes. Finding it means asking whoever was there at the time, if they still work for you.",
            },
        ],
        deliverTitle: "What we build",
        deliverables: [
            {
                title: "Extraction from real documents",
                body:
                    "AI reads invoices, bank statements, alerts and forms in the formats you actually receive, and pulls out the fields you need: dates, amounts, VAT, references, counterparties.",
            },
            {
                title: "Checks before anything is filed",
                body:
                    "Totals must add up, VAT must reconcile, dates must make sense and duplicates are caught. Anything that fails a check is held for a person instead of being written to your system.",
            },
            {
                title: "A review queue for exceptions",
                body:
                    "Your team sees only the items that need judgement, with the source document next to the extracted values. They approve or correct, and the correction is recorded.",
            },
            {
                title: "A run log for every item",
                body:
                    "Each document is logged as processed, skipped or flagged, with the reason. You can answer exactly what happened to any file, which is what auditors and e-discovery need.",
            },
            {
                title: "Plain-English email archive search",
                body:
                    "Your email history becomes searchable by asking a question. Answers come back with links to the source messages, so people can check the evidence rather than trust a summary.",
            },
            {
                title: "Delivery into your systems",
                body:
                    "Clean data lands where it belongs: your accounting package, CRM, a database or a daily digest. We connect to Microsoft 365, Sage, Supabase and Postgres among others.",
            },
        ],
        steps: [
            {
                title: "Collect a real sample",
                body:
                    "We gather a representative batch of your documents, including the ugly ones, and count how long they take to process by hand today.",
            },
            {
                title: "Build and measure the pass rate",
                body:
                    "We build extraction and checks, then test them against the real sample. You see the pass rate and the failure categories before anything touches your live systems.",
            },
            {
                title: "Run with a human checkpoint",
                body:
                    "The automation goes live with your team reviewing exceptions. The review queue shrinks as the rules improve, but the checkpoint stays for anything uncertain.",
            },
            {
                title: "Operate and prove",
                body:
                    "We monitor every run, fix new document layouts as they appear and report volumes, exceptions and cost per run against the manual baseline.",
            },
        ],
        proof: [
            {
                stat: "117 423",
                label: "mailbox items consolidated, 0 silent losses",
                body:
                    "A legal archive consolidated over multi-hour, resumable runs. Original timestamps preserved for e-discovery and every copied, skipped or failed item recorded in the run log.",
                workSlug: "legal-mailbox-consolidation",
            },
            {
                stat: "4 117",
                label: "regulatory alerts parsed from 976 emails",
                body:
                    "A compliance team's alert corpus parsed with zero parse failures, 174 alert categories traced to primary government sources and a daily digest from 18 source monitors.",
                workSlug: "regulatory-alert-monitor",
            },
            {
                stat: "58/58",
                label: "tests passing at handover",
                body:
                    "A company's whole email history made searchable in plain English, with answers that cite their sources, built on infrastructure the client already ran.",
                workSlug: "email-archive-search",
            },
        ],
        tools: [
            "Claude and other LLMs",
            "Microsoft 365 and Microsoft Graph",
            "Sage",
            "Supabase and Postgres",
            "pgvector",
            "n8n",
            "SQLite",
        ],
        pricing:
            "Document AI is priced after the free audit, once we have seen a sample of your documents and the volume you handle. The yardstick is what manual capture costs you now in hours and errors. The build runs in fixed-scope sprints, each priced before it starts. Running costs, including AI processing per document, are shown as cost per run, and a monthly managed-service fee covers hosting, monitoring and new layouts.",
        faqs: [
            {
                q: "Is document processing automation accurate enough to trust?",
                a:
                    "It is accurate enough when it is measured and checked, which is how we build it. We test against your real documents and show you the pass rate before go-live. Every extraction passes rule checks such as totals and VAT, and anything uncertain goes to a person. You trust the process because the run log shows what happened to every item.",
            },
            {
                q: "Can AI extract data from South African bank statements?",
                a:
                    "Yes. AI can read PDF bank statements from the major South African banks and extract each transaction with its date, description and amount, ready for a bookkeeper to review and categorise. We are building this into Z-Books, our bookkeeping product, where the extracted transactions feed the P&L, cash flow and VAT201.",
            },
            {
                q: "How does invoice data extraction work in South Africa?",
                a:
                    "Supplier invoices arrive by email or upload, AI reads the supplier, invoice number, dates, line items, VAT and total, and rules check that the numbers reconcile and the invoice is not a duplicate. Clean invoices go to your accounting system. Anything that fails a check waits in a review queue with the original document beside it.",
            },
            {
                q: "What happens when the AI gets something wrong?",
                a:
                    "It is caught by a check or by a person before it reaches your books. Low-confidence or failed items are held for review, not filed. When your team corrects one, the correction is logged and the failure category is tracked, so recurring problems get fixed in the rules rather than corrected by hand forever.",
            },
            {
                q: "Can you make our old emails searchable?",
                a:
                    "Yes. We index your mailboxes so people can ask questions in plain English and get answers with links to the original emails. Search combines meaning and keywords, so it finds the right thread even when the wording differs. We have built this on infrastructure a client already ran, handed over with 58 of 58 tests passing.",
            },
            {
                q: "Where are our documents stored and processed?",
                a:
                    "In your own environment or on our private, self-managed servers, not in a consumer AI app. Access is limited to named people, secrets are kept in a vault and personal information is kept out of the logs. If the documents contain customer data, read our POPIA and AI page for how we handle it.",
            },
        ],
        related: [
            "/products/z-books",
            "/services/popia-compliant-ai",
            "/industries/professional-services",
            "/work/legal-mailbox-consolidation",
        ],
    },

    // 3. Custom software development
    {
        slug: "custom-software-development",
        kind: "service",
        nav: "Custom software",
        title: "Custom Software Development Johannesburg",
        description:
            "Custom software development in Johannesburg for when off-the-shelf does not fit: built and run by one engineer, tested end to end, your data stays yours.",
        keywords: [
            "custom software development Johannesburg",
            "bespoke business software South Africa",
            "system integration",
            "web app development",
        ],
        eyebrow: "Service / Custom software",
        h1: "Custom software development in Johannesburg, built by the engineer who runs it",
        lead:
            "Custom software development in Johannesburg for businesses that have outgrown spreadsheets and off-the-shelf tools. We build web apps, portals and integrations around how you actually work, test every journey end to end before you see it, and then run the system ourselves as a managed service. You own your data; you are not left holding code nobody supports.",
        summary:
            "Bespoke web apps and integrations, acceptance-tested end to end, then run by the same engineer who built them, with your data kept yours.",
        problemsTitle: "Why businesses end up needing custom software",
        problems: [
            {
                title: "Paying for tools that do not talk",
                body:
                    "A store here, a booking tool there, a CRM, an accounting package, a membership site. Each has a subscription and a login, and your staff are the integration layer.",
            },
            {
                title: "The package almost fits",
                body:
                    "Off-the-shelf software handles the common case. Your regulated process, your pricing rules or your multi-branch setup is the part it cannot do, so it lives in spreadsheets next to it.",
            },
            {
                title: "The last developer left",
                body:
                    "A system was built, the developer moved on and nobody knows how it is hosted, where the passwords are or what breaks if it is changed. You are afraid to touch it.",
            },
            {
                title: "Launches that fail in front of customers",
                body:
                    "The software was signed off on a demo, then the first real customer found the broken checkout. Testing was left to you, and you found out in production.",
            },
        ],
        deliverTitle: "What we deliver",
        deliverables: [
            {
                title: "Web apps and client portals",
                body:
                    "Browser-based systems for your staff and customers: onboarding, bookings, approvals, dashboards, billing. Built on Next.js, .NET or the stack that suits the job.",
            },
            {
                title: "System integration",
                body:
                    "Your CRM, accounting, Microsoft 365, payment and messaging systems connected so data is entered once. We use APIs where they exist and careful automation where they do not.",
            },
            {
                title: "Multi-tenant platforms",
                body:
                    "One system serving many branches, entities or clients, each with their own data, users and scheduled jobs, managed from one place instead of many copies.",
            },
            {
                title: "Acceptance testing before you see it",
                body:
                    "Every build is walked end to end in a real browser against a journey matrix: every role, every path, every edge case we know of. You review a working system, not a demo.",
            },
            {
                title: "Hosting, vault and monitoring",
                body:
                    "We deploy to our own private servers or your cloud, keep secrets in a vault, back up nightly off-site and monitor the system so problems are fixed before users report them.",
            },
            {
                title: "Your data, exportable",
                body:
                    "Your data sits in standard databases such as Postgres, documented and exportable. You are never locked out of your own customer records or transaction history.",
            },
        ],
        steps: [
            {
                title: "Audit what you have",
                body:
                    "We map the tools, processes and data you run today, what each costs and where the work falls through the gaps. Sometimes the answer is an integration, not new software.",
            },
            {
                title: "Agree a roadmap",
                body:
                    "A ranked list of what to build, in what order, with the measure of success for each piece. Small, useful releases first, not a year-long project with one big reveal.",
            },
            {
                title: "Build in sprints",
                body:
                    "Fixed-scope sprints, each ending in software you can use, tested end to end against the journey matrix before you are asked to look at it.",
            },
            {
                title: "Operate as a managed service",
                body:
                    "The engineer who built it runs it: hosting, updates, monitoring, fixes and small changes, with the numbers showing what changed for your business.",
            },
        ],
        proof: [
            {
                stat: "12",
                label: "automation domains on one platform",
                body:
                    "A multi-tenant compliance platform for SA financial services: FICA onboarding, sanctions screening, FAIS compliance and billing, payments and board packs, with signed zero-touch deployments.",
                workSlug: "compliance-platform-financial-services",
            },
            {
                stat: "About 20",
                label: "services consolidated into one stack",
                body:
                    "An executive coaching practice's website, store, membership, community, scheduling, CRM and accounting rebuilt as one owned stack, replacing a tangle of separate subscriptions.",
                workSlug: "coaching-platform-consolidation",
            },
            {
                stat: "VAT201",
                label: "generated from uploaded statements",
                body:
                    "Z-Books, our bookkeeping product in build: AI extracts bank statement transactions for review, then the system produces P&L, cash flow, VAT201 and payroll against SARS tables.",
                workSlug: "ai-bookkeeping-saas",
            },
        ],
        tools: [
            "Next.js",
            ".NET and Blazor",
            "Supabase and Postgres",
            "Dataverse",
            "Microsoft 365 and Microsoft Graph",
            "Docker",
            "Cloudflare Workers",
            "n8n",
        ],
        pricing:
            "We do not quote software off a feature list. After the free audit call we scope the first release, and price it against what the current workaround costs you in staff time, subscriptions and errors. Work runs in fixed-scope sprints, each priced up front, so you can stop after any sprint with working software. Hosting, monitoring, updates and support are then a monthly managed-service fee.",
        faqs: [
            {
                q: "How much does custom software development cost in Johannesburg?",
                a:
                    "It depends on what the software has to do, so we scope it after a free 10-minute audit call instead of quoting blind. Each sprint has a fixed scope and price agreed up front, and we size the work against what your current manual process costs. Once live, a monthly managed-service fee covers hosting, monitoring and support.",
            },
            {
                q: "Should I buy off-the-shelf software or build custom?",
                a:
                    "Buy off-the-shelf when it covers your process with small compromises, because it is cheaper to start. Build custom when the part it cannot do is the part that makes you money or keeps you compliant, or when you are paying for many tools that do not connect. Often the right answer is to keep the package and build the integration around it.",
            },
            {
                q: "Who owns the code and the data?",
                a:
                    "You own your data, your brand and your results. Your data lives in standard, documented databases and can be exported at any time. We own and run the engine underneath, the hosting, automation platform and vault, as part of the managed service, which is how we keep it monitored, backed up and working after launch.",
            },
            {
                q: "Can you integrate our existing systems instead of replacing them?",
                a:
                    "Yes, and that is often the better first step. We connect CRMs, accounting packages, Microsoft 365, Dataverse, payment providers and messaging channels through their APIs or careful automation. Data is captured once and flows to where it is needed, and the systems you have already paid for keep doing the jobs they do well.",
            },
            {
                q: "How do you test custom software before launch?",
                a:
                    "Every build is walked end to end in a real browser against a journey matrix before you see it. That means every user role and every path through the system, including the error cases, not just the happy demo. You review software that already works, and you get the test results with it.",
            },
            {
                q: "What happens after the software goes live?",
                a:
                    "The engineer who built it keeps running it. We host it, apply updates, back it up nightly off-site, monitor for errors and make small changes as your business changes. You are not handed a codebase and a goodbye email; the system stays supported by someone who knows exactly how it works.",
            },
        ],
        related: [
            "/forward-deployed-engineering",
            "/services/ai-automation",
            "/industries/financial-services",
            "/work/coaching-platform-consolidation",
        ],
    },

    // 4. AI readiness audit
    {
        slug: "ai-readiness-audit",
        kind: "service",
        nav: "AI readiness audit",
        title: "AI Readiness Audit South Africa: Where AI Pays",
        description:
            "An AI readiness audit for South African businesses: map workflows, cost the manual effort, baseline the numbers and rank automations by return.",
        keywords: [
            "AI readiness audit South Africa",
            "AI audit for business",
            "AI opportunity assessment",
            "process audit",
        ],
        eyebrow: "Service / AI readiness audit",
        h1: "An AI readiness audit for South African businesses that want numbers, not hype",
        lead:
            "An AI readiness audit in South Africa should tell you where AI will pay for itself in your business and where it will not. We map your workflows, cost the manual effort, baseline the numbers and check the systems underneath. You get a ranked roadmap of automations by return, with a baseline to measure every one of them against.",
        summary:
            "Workflows mapped, manual effort costed, numbers baselined and systems checked, ending in a ranked roadmap you can measure results against.",
        problemsTitle: "Why most AI plans stall",
        problems: [
            {
                title: "Everyone has an AI idea, nobody has a priority",
                body:
                    "Sales wants a chatbot, finance wants invoice capture, the MD read about agents. Without a way to compare them, the loudest idea wins, or nothing happens at all.",
            },
            {
                title: "No one knows what the manual work costs",
                body:
                    "You suspect your team spends too long capturing and chasing, but there is no number. Without a baseline, you cannot tell whether an automation saved anything.",
            },
            {
                title: "The systems underneath are a mystery",
                body:
                    "Domains registered by a former employee, hosting nobody has logged into in years, data in places IT never approved. AI built on that foundation inherits every problem.",
            },
            {
                title: "Audit reports that end in a slide deck",
                body:
                    "You have paid for advice before and received a document full of possibilities, then nobody to build any of it. The report aged in a shared drive.",
            },
        ],
        deliverTitle: "What the audit covers",
        deliverables: [
            {
                title: "Workflow map",
                body:
                    "We sit with the people doing the work and map the processes that matter: how leads, documents, approvals and reports actually move, including the workarounds nobody wrote down.",
            },
            {
                title: "Manual effort, costed",
                body:
                    "For each workflow we measure the volume, time per item and error rate, and turn it into a monthly cost. This is what every later automation is priced and judged against.",
            },
            {
                title: "Baseline numbers",
                body:
                    "Response times, items processed, backlog, rework. Recorded before anything changes, so the before and after comparison at the end is honest.",
            },
            {
                title: "Automations ranked by return",
                body:
                    "Every candidate scored on saving, effort, risk and dependency. Some ideas are dropped here, and we will tell you plainly when a process is not worth automating.",
            },
            {
                title: "Estate check",
                body:
                    "Systems, hosting, domains, DNS, email setup, data locations and who holds the passwords. We have audited a 75-domain hosting and DNS estate for a motor group, so we know where things hide.",
            },
            {
                title: "Ranked roadmap",
                body:
                    "The output: what to automate first, second and third, the expected saving, how each will be measured, and the risks to manage. Written so you could hand it to anyone to build.",
            },
        ],
        steps: [
            {
                title: "Free 10-minute call",
                body:
                    "A short call about where time goes in your business. Afterwards you get a one-page audit: what to automate first, the rough saving and how we would prove it.",
            },
            {
                title: "Full audit and baseline",
                body:
                    "Stage 1 of the engagement. We map the workflows, cost the effort, record the baseline and check the estate, working alongside your team rather than sending a survey.",
            },
            {
                title: "Roadmap",
                body:
                    "We present the ranked roadmap, agree what goes first and define how success will be measured for each item. You decide what to do with it.",
            },
            {
                title: "Build and prove",
                body:
                    "If you want us to deliver it, the same engineer builds the first automation, sprint by sprint, and reports the results against the baseline from step two.",
            },
        ],
        proof: [
            {
                stat: "75",
                label: "domains audited in one estate check",
                body:
                    "A hosting and DNS estate audit for a motor group: every domain, host and mail setup mapped, so decisions about consolidation were made on facts rather than guesses.",
            },
            {
                stat: "106",
                label: "automation scenarios built over time",
                body:
                    "Lead flows for motor dealerships that started with one workflow and grew as each one proved itself. 13 lead flows are live today, routing Meta leads within seconds.",
                workSlug: "dealership-lead-routing",
            },
            {
                stat: "174",
                label: "alert categories traced to their sources",
                body:
                    "A compliance team's alert corpus analysed before anything was automated, mapping 4 117 alerts back to primary government sources so the monitor watched the right things.",
                workSlug: "regulatory-alert-monitor",
            },
        ],
        tools: [
            "Microsoft 365",
            "Vtiger CRM",
            "Odoo",
            "Sage",
            "Meta business APIs",
            "WhatsApp Business",
            "Cloudflare",
            "n8n",
        ],
        pricing:
            "The 10-minute call and the one-page audit are free. The full audit is stage 1 of the engagement, scoped after that call to the number of workflows and systems involved, with a fixed price agreed up front. Automations that follow are priced against the manual cost the audit measured, built in fixed-scope sprints, then run for a monthly managed-service fee.",
        faqs: [
            {
                q: "What is an AI readiness audit?",
                a:
                    "An AI readiness audit is a structured look at your business to find where AI and automation will save money and where they will not. It maps your workflows, measures the time and cost of manual work, checks your systems and data, and ends with a ranked roadmap. The point is a decision you can act on, not a list of possibilities.",
            },
            {
                q: "How much does an AI readiness audit cost in South Africa?",
                a:
                    "Ours starts free: a 10-minute call and a one-page audit of what to automate first. The full audit is priced after that call, based on how many workflows and systems need mapping, and agreed as a fixed price before we start. There are no open-ended consulting hours, and the audit feeds directly into the build if you go ahead.",
            },
            {
                q: "How long does an AI audit for a business take?",
                a:
                    "The free call is 10 minutes and the one-page audit follows shortly after. The full audit depends on the size of the business and how many workflows are in scope; we agree the timeline when we scope it. For a first workflow, our 30-day deployment runs from day 0 checkpoint to live in production in 30 days.",
            },
            {
                q: "Do we need clean data before we can use AI?",
                a:
                    "Not perfectly clean, but you need to know where your data is and how bad it is. The audit checks that. Many useful automations, such as lead capture and document extraction, actually create clean data going forward. Where a cleanup or migration is needed first, it goes on the roadmap with its own cost and priority.",
            },
            {
                q: "What is included in the estate check?",
                a:
                    "Your systems, hosting, domains, DNS, email setup, where your data is stored and who controls access. Neglected estates are common: domains that renew on someone's personal card, servers nobody logs into, duplicate services. We have audited a 75-domain hosting and DNS estate for a motor group, and the findings shaped what was safe to build on.",
            },
            {
                q: "Are we obliged to use you to build what the audit recommends?",
                a:
                    "No. The roadmap is yours and is written so any competent team could deliver it. Most clients continue with us because the engineer who did the audit already understands the business, and builds against the baseline the audit recorded. But the decision is yours once you have the roadmap.",
            },
        ],
        related: [
            "/audit",
            "/services/ai-consulting",
            "/insights/what-to-automate-first",
            "/insights/ai-automation-cost-south-africa",
        ],
    },

    // 5. POPIA compliant AI
    {
        slug: "popia-compliant-ai",
        kind: "service",
        nav: "POPIA and AI",
        title: "POPIA Compliant AI for South African Businesses",
        description:
            "POPIA compliant AI in practice: where customer data lives, who can access it, logging, human checkpoints, operator agreements and private hosting.",
        keywords: [
            "POPIA compliant AI",
            "AI data privacy South Africa",
            "using ChatGPT with customer data",
            "private AI hosting",
        ],
        eyebrow: "Service / POPIA and AI",
        h1: "POPIA compliant AI: using customer data without losing control of it",
        lead:
            "POPIA compliant AI is about how you build and run it, not which tool you pick. We design AI systems so you know where customer data lives, who can see it, what is logged and where a person must approve. Data stays in your environment or our private hosting, and personal information stays out of logs. We build compliance systems for financial services.",
        summary:
            "AI built so customer data stays in a known place, access is controlled, actions are logged and people approve what matters.",
        problemsTitle: "The questions keeping you from using AI",
        problems: [
            {
                title: "Staff are already pasting customer data into ChatGPT",
                body:
                    "Someone is summarising a client email or a CV in a consumer chatbot right now. You have no record of what went where, and no policy that anyone follows.",
            },
            {
                title: "Nobody can say where the data goes",
                body:
                    "An automation tool sends records to an AI service, which sends results to another app. Ask which country the data sits in, or who at the vendor can see it, and the answer is a shrug.",
            },
            {
                title: "The AI acts with no one checking",
                body:
                    "An automated email goes to the wrong client or a decision is made on a hallucinated fact, and there is no approval step and no trail showing why it happened.",
            },
            {
                title: "Logs full of personal information",
                body:
                    "Debug logs, error reports and automation histories quietly store ID numbers, phone numbers and account details, in systems with weaker access controls than your main database.",
            },
        ],
        deliverTitle: "How we build AI that respects POPIA",
        deliverables: [
            {
                title: "A data map for every AI flow",
                body:
                    "For each automation: what personal information it touches, why, where it is stored, which services process it and for how long it is kept. Written down, so you can answer a regulator or a client.",
            },
            {
                title: "Private hosting",
                body:
                    "Automations, databases and vaults run in your own environment or on our private, self-managed servers, with nightly off-site backups, not scattered across consumer apps.",
            },
            {
                title: "Access control and a secrets vault",
                body:
                    "Named users with the least access they need, credentials held in a vault rather than in scripts or spreadsheets, and access removed when people leave.",
            },
            {
                title: "Logging without personal information",
                body:
                    "Run logs record what happened to every item, using references instead of names, ID numbers or contact details, so the audit trail is not itself a data leak.",
            },
            {
                title: "Human checkpoints",
                body:
                    "A person approves before anything consequential goes out: a message to a customer, a financial document, a decision about a person. The approval is recorded.",
            },
            {
                title: "Operator agreement support",
                body:
                    "We identify every third party that processes personal information in the flow, so you can put operator agreements in place with each one, including with us.",
            },
        ],
        steps: [
            {
                title: "Find what is already happening",
                body:
                    "We look at where AI and automation already touch customer data in your business, including the unofficial use, and map the data flows.",
            },
            {
                title: "Design the controls",
                body:
                    "For each flow we decide where data lives, who has access, what is logged, where people approve and which providers are acceptable. Your legal adviser reviews the design.",
            },
            {
                title: "Build it in",
                body:
                    "The controls are part of the system, not a policy on the side: private hosting, vaulted secrets, scrubbed logs and approval steps that cannot be skipped.",
            },
            {
                title: "Operate and evidence",
                body:
                    "We run the system, review access, keep the run logs and hand you the evidence: what was processed, who approved it and what changed.",
            },
        ],
        proof: [
            {
                stat: "12",
                label: "automation domains, secrets in a vault",
                body:
                    "A multi-tenant compliance platform for SA financial services covering FICA onboarding, sanctions screening and FAIS compliance, with signed zero-touch deployments and secrets held in a vault.",
                workSlug: "compliance-platform-financial-services",
            },
            {
                stat: "18",
                label: "regulatory source monitors",
                body:
                    "A regulatory alert monitor traced 174 alert categories to primary sources such as the Gazette, SARS, FSCA, SARB and FIC, with a daily digest and per-source health dashboard.",
                workSlug: "regulatory-alert-monitor",
            },
        ],
        tools: [
            "Self-hosted n8n",
            "Supabase and Postgres",
            "Self-hosted password vault",
            "Azure Key Vault",
            "Microsoft 365",
            "Dataverse",
            "Claude and other LLMs",
        ],
        pricing:
            "Privacy controls are scoped into the work, not sold as an add-on. After the free audit call we look at which flows touch personal information and what it takes to bring them under control, and price that against the manual process or risk being replaced. Each sprint has a fixed scope and price, followed by a monthly managed-service fee for private hosting, monitoring and access reviews.",
        faqs: [
            {
                q: "What does POPIA compliant AI actually require?",
                a:
                    "It requires controls around the AI, because no tool is POPIA compliant on its own. Compliance depends on how you use it: a lawful purpose, minimal personal information, known storage locations, security safeguards, operator agreements and the ability to answer data subject requests. We build those controls into the system. This is not legal advice; your legal adviser should confirm your position.",
            },
            {
                q: "Is it legal to use ChatGPT with customer data in South Africa?",
                a:
                    "Pasting customer personal information into a consumer chatbot is risky under POPIA, because you lose control of where the data goes and how it is kept. Business tiers and APIs with proper terms, private hosting and removing personal details first change the picture. Our insight on ChatGPT and POPIA covers the practical options in more detail.",
            },
            {
                q: "Where is our data stored when you build an AI system?",
                a:
                    "In your own environment or on our private, self-managed servers, and we document exactly where. When a flow needs an external AI model, we send only what the task needs, remove personal details where possible and record which provider processed it. You get a data map for each automation so the question always has a written answer.",
            },
            {
                q: "What is private AI hosting?",
                a:
                    "Private AI hosting means the automation platform, databases and logs run on servers controlled by you or your provider, not shared consumer apps. We run our own servers with self-hosted n8n, self-hosted databases, a password vault and nightly off-site backups. Access is restricted to named people and every run is logged.",
            },
            {
                q: "Do we need an operator agreement with an AI provider?",
                a:
                    "Under POPIA, a party that processes personal information on your behalf is an operator, and you need a written agreement covering security measures. That can include your automation provider, your hosting provider and the AI model provider. We list every operator in each flow so you know which agreements to put in place, including one with us.",
            },
            {
                q: "How do you stop AI from sending something it should not?",
                a:
                    "With human checkpoints. Anything consequential, such as a message to a customer, a financial document or a decision about a person, waits for a named person to approve it. The approval is logged with the item. Automations handle the volume, and people keep the decisions that carry risk.",
            },
        ],
        related: [
            "/insights/chatgpt-popia-customer-data",
            "/industries/financial-services",
            "/services/document-ai",
            "/work/compliance-platform-financial-services",
        ],
    },
];
