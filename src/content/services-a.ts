import type { LandingPage } from "./types";

export const servicesA: LandingPage[] = [
    {
        slug: "ai-automation",
        kind: "service",
        nav: "AI automation",
        title: "AI Automation South Africa: Built, Run and Proven",
        description:
            "AI automation in South Africa, built and run for you: workflows connected to your CRM, inbox and accounts, proven with run logs and real numbers.",
        keywords: [
            "AI automation South Africa",
            "AI workflow automation",
            "business process automation",
            "AI automation agency",
        ],
        eyebrow: "Service / AI automation",
        h1: "AI automation in South Africa that runs in production, not in a slide deck",
        lead: "AI automation in South Africa should mean fewer hours of copying, chasing and checking, not another tool your team has to learn. AiDa embeds one engineer in your business to find the workflow worth automating, build it, connect it to the systems you already use and run it for you, with run logs and before/after numbers that prove it works.",
        summary: "We build, connect and run your AI automation, and prove it in numbers.",
        problemsTitle: "Where the hours go",
        problems: [
            {
                title: "Skilled people doing clerical work",
                body: "Your sales manager retypes leads into the CRM, your accountant downloads statements one by one, and your admin team copies data between two systems that never talk to each other. Expensive people, low-value hours.",
            },
            {
                title: "Pilots that never reach production",
                body: "Someone built a clever prompt or a demo workflow. It impressed in a meeting, then stalled because nobody owned connecting it to real data, real logins and the exceptions that happen every day.",
            },
            {
                title: "Automations nobody watches",
                body: "A Zap or scenario broke weeks ago and nobody noticed until a customer complained. There is no log, no alert and no one whose job it is to check.",
            },
            {
                title: "No way to tell if it is working",
                body: "You were promised time savings but there is no baseline and no figures. When the renewal comes up, you cannot say what the automation actually returned.",
            },
        ],
        deliverTitle: "What an AI automation engagement delivers",
        deliverables: [
            {
                title: "Audit and baseline",
                body: "We map the workflow as it runs today, time it, and record volumes and error rates, so there is a real before number to beat.",
            },
            {
                title: "Production workflows",
                body: "Automations built on n8n, Make or custom code, connected to your CRM, mailbox, accounting system and lead sources through their proper APIs, not screen-scraping.",
            },
            {
                title: "AI where it earns its place",
                body: "Language models that read documents, classify email, draft replies and extract data, with checks on every output and a human approval step wherever a mistake would cost money.",
            },
            {
                title: "Hosting, secrets and monitoring",
                body: "The engine runs on our own private servers with secrets in a vault, nightly off-site backups and alerts when a run fails. You do not need to hire anyone to keep it running.",
            },
            {
                title: "Run logs and an evidence pack",
                body: "Every item processed, skipped or flagged is logged. You get pass rates against real cases, mapped failure categories, cost per run and a rollback plan.",
            },
            {
                title: "Managed service after go-live",
                body: "We keep operating, fixing and extending the workflows each month, and report the numbers against the original baseline.",
            },
        ],
        steps: [
            {
                title: "1. Audit and baseline",
                body: "A free 10-minute call, then a one-page audit: what to automate first, the rough saving and how we would prove it.",
            },
            {
                title: "2. Roadmap",
                body: "We rank the candidate workflows by saving and risk, and agree the first one with a fixed scope and clear acceptance tests.",
            },
            {
                title: "3. Build and connect",
                body: "Sprint by sprint, the workflow goes live against your real systems. Every build is walked end to end in a real browser before you see it.",
            },
            {
                title: "4. Operate and prove",
                body: "We run it as a managed service and report before/after numbers. Your time is mostly spent on short approval messages.",
            },
        ],
        proof: [
            {
                stat: "106",
                label: "automation scenarios built for dealer lead flows",
                body: "Meta lead-ad flows for motor dealerships: every lead archived first, then routed to the right dealership's CRM and salesperson within seconds. 13 flows are live today.",
                workSlug: "dealership-lead-routing",
            },
            {
                stat: "117 423",
                label: "mailbox items consolidated, 0 silent losses",
                body: "A resumable, checkpointed consolidation for a legal archive, with original timestamps preserved. Every copied, skipped or failed item is in the run log.",
                workSlug: "legal-mailbox-consolidation",
            },
            {
                stat: "4 117",
                label: "regulatory alerts parsed from 976 emails",
                body: "A compliance team's alert history traced to 174 categories at primary government sources, now watched by 18 source monitors with zero parse failures.",
                workSlug: "regulatory-alert-monitor",
            },
        ],
        tools: [
            "n8n",
            "Make",
            "Microsoft 365",
            "Vtiger CRM",
            "Odoo",
            "Sage",
            "Meta lead ads",
            "WhatsApp Business",
            "Supabase and Postgres",
            "Claude and other LLMs",
        ],
        pricing:
            "Pricing is scoped after the free audit, never before. We price each workflow against what the manual version costs you today, so the business case is visible up front. Build work runs as fixed-scope sprints, so you know the cost of each stage before it starts. Once a workflow is live, a monthly managed-service fee covers hosting, monitoring, fixes and reporting.",
        faqs: [
            {
                q: "How much does AI automation cost in South Africa?",
                a: "It depends on the workflow, which is why we scope after a free audit rather than sell a package. We compare the build against what the manual process costs you each month in staff hours and errors. Build work is fixed scope per sprint, followed by a monthly managed-service fee for hosting, monitoring and changes. Our guide to AI automation cost in South Africa explains the factors.",
            },
            {
                q: "What should a business automate first with AI?",
                a: "Start with a workflow that is high volume, rule-based and painful: lead capture into the CRM, invoice and statement processing, or email triage are common first picks. It should have a clear before number, such as hours per week or response time, so the saving can be proven. The free audit names your best first candidate and how we would measure it.",
            },
            {
                q: "Do we need to replace our current systems to automate?",
                a: "No. We connect to what you already run, such as Microsoft 365, Vtiger, Odoo, Sage, your website forms and Meta lead ads, through their APIs. Replacing a system only comes up when it has no way to connect, and then we say so plainly and show the options. Most engagements change how data moves between systems, not the systems themselves.",
            },
            {
                q: "Is AI automation safe with customer data under POPIA?",
                a: "It can be, if it is built carefully. Data stays in your environment or our private hosting, access is controlled, secrets sit in a vault, and logs record what happened without storing personal information. Human approval steps cover anything sensitive. We do not give legal advice, so your information officer should still sign off, and we document the data flow to make that easy.",
            },
            {
                q: "What happens if an automation fails?",
                a: "You hear about it from our monitoring, not from a customer. Every run is logged, failures raise an alert, and each workflow has defined failure categories and a rollback plan. Items that cannot be processed are flagged for a person rather than dropped. Under the managed service, fixing it is our job, and the incident shows up in your monthly report.",
            },
            {
                q: "How long does it take to get a first workflow live?",
                a: "Our 30-day deployment takes one workflow from audit to production in a month, with checkpoints at day 0, 7, 14, 21 and 30. At day 30 it is running on your real data with run logs and an evidence pack. Larger programmes follow the same rhythm, one workflow per sprint, so value arrives in steps rather than all at the end.",
            },
        ],
        related: [
            "/audit",
            "/forward-deployed-engineering",
            "/services/ai-agents",
            "/insights/what-to-automate-first",
        ],
    },
    {
        slug: "ai-consulting",
        kind: "service",
        nav: "AI consulting",
        title: "AI Consultant Johannesburg: Advice That Ships",
        description:
            "An AI consultant in Johannesburg whose advice ends in a working system: AI strategy, roadmap and build for Gauteng and South African businesses.",
        keywords: [
            "AI consultant Johannesburg",
            "AI consulting South Africa",
            "AI implementation partner",
            "AI strategy",
        ],
        eyebrow: "Service / AI consulting",
        h1: "An AI consultant in Johannesburg whose advice ends in a working system",
        lead: "As an AI consultant in Johannesburg, AiDa gives you the strategy and then builds it. The same engineer who audits your processes writes the roadmap, connects the systems and runs the result. Based in Randburg, we work on site across Johannesburg, Sandton, Pretoria and the rest of Gauteng, and remotely with businesses anywhere in South Africa.",
        summary: "AI strategy and implementation from one engineer, so the advice and the build never drift apart.",
        problemsTitle: "Why AI advice so often goes nowhere",
        problems: [
            {
                title: "A strategy document with no owner",
                body: "You paid for a report full of sensible recommendations. Months later it sits in a shared folder, because nobody was tasked, or equipped, to build any of it.",
            },
            {
                title: "Advice that ignores your actual systems",
                body: "The recommendations assume clean data and modern software. Your reality is an older CRM, spreadsheets that quietly run the business and a mailbox that holds the institutional memory.",
            },
            {
                title: "Every vendor now sells AI",
                body: "Each software rep says their product has AI built in. You need someone with no licence to sell who can tell you which of them, if any, solves your actual problem.",
            },
            {
                title: "Staff already using AI without rules",
                body: "People are pasting customer emails and contracts into public chat tools. You know it is a risk, but you have no policy and no safer alternative to offer them.",
            },
        ],
        deliverTitle: "What you get from an AI consulting engagement",
        deliverables: [
            {
                title: "Process audit with a baseline",
                body: "We sit with the people who do the work, map the workflows and measure time, volume and error rates, so every recommendation has a number attached.",
            },
            {
                title: "A ranked AI roadmap",
                body: "Opportunities ordered by saving, risk and effort, with the first workflow scoped to fixed acceptance tests. Short enough to read in one sitting.",
            },
            {
                title: "Vendor and tool assessment",
                body: "An honest view of the platforms you are being sold and the ones you already pay for, including when an existing tool is enough and nothing new is needed.",
            },
            {
                title: "A safe AI use policy",
                body: "Practical rules for staff on what may go into AI tools, plus a private alternative where data stays in your environment or our private hosting.",
            },
            {
                title: "The build itself",
                body: "The consultant is the engineer. The first workflow goes live in production with run logs, instead of being handed to a third party to interpret.",
            },
            {
                title: "Board-ready reporting",
                body: "Before/after numbers, cost per run and pass rates you can take to a board or owner, written for people who do not read code.",
            },
        ],
        steps: [
            {
                title: "1. Free audit call",
                body: "Ten minutes to understand the business and where the hours go, followed by a one-page audit that names what to automate first.",
            },
            {
                title: "2. Discovery, on site or remote",
                body: "Time with your team in Randburg, Johannesburg, Sandton, Pretoria or on a video call, mapping the workflows and measuring the baseline.",
            },
            {
                title: "3. Roadmap and first build",
                body: "We agree the roadmap together, then build the first workflow sprint by sprint against your real systems.",
            },
            {
                title: "4. Operate and advise",
                body: "The engagement continues as a managed service: we run what we built, report the numbers and advise on the next step using live data, not assumptions.",
            },
        ],
        proof: [
            {
                stat: "12",
                label: "automation domains on one compliance engine",
                body: "A multi-tenant platform for South African financial services covering FICA onboarding, sanctions screening, FAIS compliance and board packs, scoped and built by the same team.",
                workSlug: "compliance-platform-financial-services",
            },
            {
                stat: "174",
                label: "alert categories traced to primary sources",
                body: "We analysed a compliance team's 4 117 regulatory alerts, then built 18 monitors against the Gazette, SARS, FSCA, SARB and FIC with a daily digest.",
                workSlug: "regulatory-alert-monitor",
            },
            {
                stat: "58/58",
                label: "tests passing at handover",
                body: "A company's whole email history made searchable in plain English with sourced answers, built on infrastructure the client already ran.",
                workSlug: "email-archive-search",
            },
        ],
        tools: [
            "Microsoft 365",
            "Dataverse",
            "Vtiger CRM",
            "Odoo",
            "Sage",
            "n8n",
            "Make",
            "Supabase and Postgres",
            "Claude and other LLMs",
        ],
        pricing:
            "The first conversation and the one-page audit are free. After that, consulting is not sold by the hour in isolation: discovery and roadmap work is scoped as a fixed piece, and the build that follows is priced against the manual cost of the workflow it replaces, in fixed-scope sprints. Once something is live, a monthly managed-service fee covers running it and ongoing advice.",
        faqs: [
            {
                q: "How do I choose an AI consultant in Johannesburg?",
                a: "Ask what they have built and running today, not only what they have advised on. A good AI consultant in Johannesburg should show production systems, run logs and real numbers, and be willing to build and operate what they recommend. Check that they connect to your existing systems rather than sell a new platform, and that they set a baseline before promising savings.",
            },
            {
                q: "How much does AI consulting cost in South Africa?",
                a: "We do not publish rates, because scope drives cost. The audit call and one-page audit are free. Discovery and the roadmap are then scoped as a fixed piece, and any build is priced against what the manual workflow costs you today, in fixed-scope sprints. That way the expected saving and the cost sit side by side before you commit to anything.",
            },
            {
                q: "Do you work on site in Gauteng or only remotely?",
                a: "Both. We are based in Randburg and work on site with clients in Johannesburg, Sandton, Pretoria and the rest of Gauteng, which helps during discovery when we need to see how work is really done. Building and operating happen mostly remotely, and we work entirely remotely with businesses elsewhere in South Africa when that suits them.",
            },
            {
                q: "What is the difference between an AI consultant and an AI implementation partner?",
                a: "A consultant typically advises and leaves; an implementation partner builds. We do both in one engagement, which is the forward deployed engineering model: one engineer acts as consultant, product manager and engineer. The person who recommends a change is accountable for making it work in production and proving it with numbers, so nothing gets lost in a handover.",
            },
            {
                q: "Can you help us write an AI strategy for our board?",
                a: "Yes. The roadmap is written for owners and boards: which processes to automate, in what order, the expected saving, the risks and how each result will be measured. It rests on a baseline taken from your own operations. Because we also build, the strategy carries realistic timelines rather than wishes, and the first item can start straight away.",
            },
            {
                q: "Should our staff be using ChatGPT at work?",
                a: "They probably already are, so the real question is how. We help you set a short, practical policy on what may go into public AI tools, and where needed we set up a private alternative where your data stays in your environment or our private hosting. Our article on ChatGPT and POPIA covers the customer data question in more depth.",
            },
        ],
        related: [
            "/forward-deployed-engineering",
            "/services/ai-readiness-audit",
            "/services/ai-automation",
            "/insights/what-is-a-forward-deployed-engineer",
        ],
    },
    {
        slug: "ai-agents",
        kind: "service",
        nav: "AI agents",
        title: "AI Agents for Business, With Human Approval Gates",
        description:
            "AI agents for business that work inside your CRM, inbox and documents. Custom agents built in South Africa, with human approval gates and a log of each run.",
        keywords: [
            "AI agents for business",
            "custom AI agent development",
            "AI assistant for business",
            "agentic AI South Africa",
        ],
        eyebrow: "Service / AI agents",
        h1: "AI agents for business that do real work, with a person signing off",
        lead: "AI agents for business are software workers that read, decide and act inside your systems: they triage the inbox, draft quotes in the CRM, search your documents and watch for changes. AiDa builds custom agents for South African companies, with approval gates before anything consequential happens and a log of every run, so you can see exactly what they did.",
        summary: "Custom AI agents that work inside your CRM, inbox and documents, with approvals and run logs.",
        problemsTitle: "What stops businesses trusting AI agents",
        problems: [
            {
                title: "A chatbot is not an employee",
                body: "Off-the-shelf assistants answer questions, but they cannot open your CRM, find the right customer, create the quote and file it. The actual work still lands on a person.",
            },
            {
                title: "Fear of an agent acting on its own",
                body: "You do not want software emailing clients, publishing posts or changing prices without someone seeing it first. Most agent demos skip that part entirely.",
            },
            {
                title: "Knowledge trapped in inboxes and files",
                body: "The answer to most questions is somewhere in years of email, contracts and PDFs, and finding it means interrupting the one person who remembers.",
            },
            {
                title: "No record of what the AI did",
                body: "When something goes wrong, nobody can say what the agent saw, what it decided or why. Without a log there is no fixing it and no defending it.",
            },
        ],
        deliverTitle: "What our AI agents actually do",
        deliverables: [
            {
                title: "CRM agents",
                body: "Agents that create and update records, draft quotes and invoices with VAT, and log activity in Vtiger or your CRM, waiting for approval before anything reaches a customer.",
            },
            {
                title: "Inbox and document agents",
                body: "Agents that classify incoming email by department, extract data from PDFs and answer questions over your archive with links back to the source.",
            },
            {
                title: "Monitoring agents",
                body: "Agents that check websites, regulators or feeds on a schedule and send a daily digest of what changed, with a health check per source.",
            },
            {
                title: "Chat access from a phone",
                body: "Agents reachable by Telegram or WhatsApp, so a manager can ask for a report or approve a draft without logging in to anything.",
            },
            {
                title: "Approval gates and run logs",
                body: "Every consequential action passes a human checkpoint. Every run records the input, the decision, the output and the cost.",
            },
            {
                title: "Encoded expertise",
                body: "Your best people's methods written into the agent as step-by-step skills, so quality does not depend on who is on leave this week.",
            },
        ],
        steps: [
            {
                title: "1. Pick the job",
                body: "We choose one job an agent should do, with clear inputs and a clear definition of done, using the free audit as the starting point.",
            },
            {
                title: "2. Build against real cases",
                body: "We collect real examples from your business and test the agent against them, reporting the pass rate and the failure categories honestly.",
            },
            {
                title: "3. Connect with guardrails",
                body: "The agent gets only the access it needs. Approval points, limits and a rollback plan are agreed before it touches a live system.",
            },
            {
                title: "4. Run and widen",
                body: "We operate the agent as a managed service, review the run logs with you, and widen its scope only when the numbers support it.",
            },
        ],
        proof: [
            {
                stat: "19",
                label: "expert skills encoded into agents",
                body: "Per-client agents reachable by Telegram create CRM quotes and invoices with VAT, deliver ad-spend reports at 07:00 and publish to seven channels only after human approval.",
                workSlug: "ai-marketing-operating-system",
            },
            {
                stat: "58/58",
                label: "tests passing at handover",
                body: "An agent that answers questions over a company's entire email history in plain English, citing its sources, with AI department classification on ingestion.",
                workSlug: "email-archive-search",
            },
            {
                stat: "18",
                label: "source monitors feeding a daily digest",
                body: "Monitors traced to the Gazette, SARS, FSCA, SARB and FIC, with a per-source health dashboard and zero parse failures across 4 117 historical alerts.",
                workSlug: "regulatory-alert-monitor",
            },
        ],
        tools: [
            "Claude and other LLMs",
            "n8n",
            "Vtiger CRM",
            "Odoo",
            "Microsoft 365 and Microsoft Graph",
            "Supabase and pgvector",
            "Telegram",
            "WhatsApp Business",
        ],
        pricing:
            "Agent work is scoped after the free audit, one job at a time. We price it against what that job costs you when a person does it manually, so the comparison is direct. The build runs in fixed-scope sprints with agreed acceptance tests, and once the agent is live a monthly managed-service fee covers hosting, monitoring, cost tracking per run and improvements.",
        faqs: [
            {
                q: "What can AI agents for business actually do?",
                a: "They do bounded jobs that involve reading, deciding and acting in your systems: triaging email, drafting quotes in a CRM, extracting figures from documents, answering questions over an archive, or watching sources for changes. They work best on well-defined tasks with real examples to test against. They do not replace judgement, which is why a person approves anything that matters.",
            },
            {
                q: "How is a custom AI agent different from ChatGPT?",
                a: "ChatGPT answers what you type into it. A custom agent is connected to your systems with its own limited access, so it can look up the customer, create the record and file the document. It follows your process, is tested against your cases, logs every run and stops for approval where you decide. Your data stays in your environment or our private hosting.",
            },
            {
                q: "Will an AI agent send things to customers without us checking?",
                a: "Not unless you decide it should. By default, anything that leaves the business, such as an email, quote, invoice or social post, waits at an approval gate for a person to accept, edit or reject. Many businesses keep approvals on permanently for customer-facing work, and remove them only for low-risk internal steps once the run logs show consistent results.",
            },
            {
                q: "Can an AI agent work with our CRM?",
                a: "Yes, if the CRM has an API, and most do. We have built agents that create quotes and invoices with VAT in Vtiger, and we connect to Odoo, Dataverse and Microsoft 365. The agent gets a dedicated user with only the permissions it needs, so every change it makes is attributable and can be audited in the CRM's own history.",
            },
            {
                q: "How do you stop an AI agent from making things up?",
                a: "We ground it in your data, test it against real cases and measure the pass rate before launch. Answers over documents cite their sources, so a person can check them. Outputs are validated against rules where possible, uncertain items are flagged for review rather than guessed, and the run log shows exactly what the agent saw and produced.",
            },
            {
                q: "Is agentic AI ready for South African businesses?",
                a: "For specific, well-scoped jobs, yes. The models are capable enough; what decides success is the engineering around them: access controls, approval gates, logs, testing and someone operating the system. Agentic AI in South Africa also has to respect POPIA, so we keep data in your environment or our private hosting and keep personal information out of the logs.",
            },
        ],
        related: [
            "/services/ai-automation",
            "/services/document-ai",
            "/products/vibe-marketing",
            "/services/crm-automation",
        ],
    },
    {
        slug: "whatsapp-automation",
        kind: "service",
        nav: "WhatsApp automation",
        title: "WhatsApp Automation for Business in South Africa",
        description:
            "WhatsApp automation for business: instant replies to lead ads, qualification, booking and CRM follow-up, with a clean hand-over to your sales team.",
        keywords: [
            "WhatsApp automation for business",
            "WhatsApp chatbot South Africa",
            "WhatsApp Business API",
            "WhatsApp CRM integration",
        ],
        eyebrow: "Service / WhatsApp automation",
        h1: "WhatsApp automation for business: reply to every lead while it is still warm",
        lead: "WhatsApp automation for business connects the WhatsApp Business API to your lead ads and your CRM, so every enquiry gets an instant reply, a few qualifying questions, a booking step and a follow-up, then lands with the right person. AiDa builds and runs it for South African businesses, with opt-in handled properly and a human always one message away.",
        summary: "WhatsApp connected to your lead ads and CRM: instant reply, qualification, booking, follow-up and hand-over to a person.",
        problemsTitle: "Where WhatsApp leads leak",
        problems: [
            {
                title: "Leads go cold before anyone replies",
                body: "A prospect fills in a Facebook form on a Saturday evening and hears back on Monday. By then they have already spoken to a competitor.",
            },
            {
                title: "WhatsApp lives on one person's phone",
                body: "Your best salesperson keeps the customer conversations on a personal device. When they are off, or leave, the history goes with them.",
            },
            {
                title: "Nothing reaches the CRM",
                body: "Chats never become leads, deals or tasks, so management cannot see the pipeline, the response times or which campaign actually produced the sale.",
            },
            {
                title: "Bots that frustrate customers",
                body: "A rigid menu bot that cannot hand over to a human does more damage than no bot at all. Customers want quick answers, and a real person when it matters.",
            },
        ],
        deliverTitle: "What we set up and run",
        deliverables: [
            {
                title: "WhatsApp Business API setup",
                body: "Your number on the official WhatsApp Business Platform, with a verified business profile, approved message templates and opt-in captured at the source.",
            },
            {
                title: "Instant reply to lead ads",
                body: "Meta lead-ad and website enquiries trigger a WhatsApp message within seconds, in your tone, using the details the customer has just given you.",
            },
            {
                title: "Qualification and booking",
                body: "A short set of questions on budget, timing, product and area, then a booking step for a call, test drive, viewing or consultation, written around how you sell.",
            },
            {
                title: "CRM integration",
                body: "Every conversation creates or updates a lead in Vtiger or your CRM, assigned to the right person, with the transcript attached and follow-up tasks set.",
            },
            {
                title: "Hand-over to a human",
                body: "Clear rules for when the automation steps back and a person takes over: on request, on a buying signal, or when a question falls outside its script.",
            },
            {
                title: "Follow-up and reporting",
                body: "Reminders for no-shows and unanswered quotes using approved templates, plus a report of response times and lead outcomes by campaign.",
            },
        ],
        steps: [
            {
                title: "1. Map the conversation",
                body: "We sit with your sales team and write down how a good first conversation goes today, including the questions that separate a buyer from a browser.",
            },
            {
                title: "2. Set up the channel",
                body: "Business verification, number, templates and opt-in wording, so the account follows Meta's rules from the first message.",
            },
            {
                title: "3. Connect and test",
                body: "Lead ads, website forms, WhatsApp and the CRM are wired together and tested end to end on real devices before any customer sees it.",
            },
            {
                title: "4. Run and tune",
                body: "We monitor delivery and hand-overs, review conversations with your team and adjust questions and templates as the numbers come in.",
            },
        ],
        proof: [
            {
                stat: "13",
                label: "lead flows live today",
                body: "Meta lead ads for motor dealerships, archived first and routed to the right dealership's CRM and salesperson within seconds. That speed-to-lead engine is what a WhatsApp first reply runs on.",
                workSlug: "dealership-lead-routing",
            },
            {
                stat: "7",
                label: "CRM instances we host and run",
                body: "WhatsApp conversations need a CRM to land in. We host and manage Vtiger CRM, and moved a distribution business's customers, quotes and invoices across from Odoo with relational integrity repaired.",
                workSlug: "odoo-to-vtiger-crm-migration",
            },
        ],
        tools: [
            "WhatsApp Business Platform",
            "Meta lead ads",
            "Vtiger CRM",
            "Odoo",
            "n8n",
            "Make",
            "Microsoft 365",
            "Claude and other LLMs",
        ],
        pricing:
            "WhatsApp automation is scoped after the free audit, based on your lead volume, the conversation flow and the CRM it connects to. We price the build against what slow or missed follow-up costs you today, deliver it in fixed-scope sprints, and then charge a monthly managed-service fee for running and tuning it. Meta charges its own per-conversation fees on the WhatsApp Business Platform, separate from ours, and we explain how those work before you start.",
        faqs: [
            {
                q: "How much does WhatsApp automation for business cost?",
                a: "There are two parts. Our build and managed service are scoped after a free audit and priced against the cost of slow or lost follow-up, in fixed-scope sprints plus a monthly fee. Separately, Meta charges per conversation on the WhatsApp Business Platform, at rates Meta sets and changes by conversation type. We walk you through that charging model before you commit.",
            },
            {
                q: "Do I need the WhatsApp Business API or is the app enough?",
                a: "The free WhatsApp Business app works for one person on one phone. Once you want automated replies to lead ads, several people sharing one number, CRM integration or reporting, you need the WhatsApp Business Platform, usually called the API. We set it up on your business's own verified account, so the number and the customer relationships stay yours.",
            },
            {
                q: "Can WhatsApp connect to our CRM?",
                a: "Yes. Through the API, each conversation can create or update a lead, contact or deal in Vtiger, Odoo or most CRMs with an API, attach the chat history, assign it to a salesperson and set follow-up tasks. That gives management pipeline visibility and response-time reporting that conversations on personal phones never can.",
            },
            {
                q: "Is a WhatsApp chatbot allowed in South Africa under POPIA?",
                a: "Yes, if you have the person's consent and use their information for the purpose they gave it. Meta also requires opt-in before a business messages someone first. We capture opt-in at the source, such as on the lead form, keep templates within Meta's policies, and keep personal information out of our logs. Your information officer should still review the flow.",
            },
            {
                q: "Will customers know they are talking to an automated reply?",
                a: "They should, and we recommend saying so in the first message. Customers are used to automated replies on WhatsApp; what annoys them is being trapped in one. Our flows are short, answer the common questions quickly, and pass the chat to a person on request or as soon as a real buying question comes up.",
            },
            {
                q: "Have you built WhatsApp automation for a business before?",
                a: "Yes. We built a WhatsApp Business lead channel for a signage business, and our dealership lead flows put Meta lead-ad enquiries in front of the right salesperson within seconds. That speed-to-lead engine is the foundation a WhatsApp first reply runs on. We do not quote WhatsApp response figures we have not measured for you; we baseline yours first.",
            },
        ],
        related: [
            "/products/lead-router",
            "/insights/meta-lead-ads-to-crm",
            "/services/crm-automation",
            "/industries/car-dealerships",
        ],
    },
    {
        slug: "n8n-make-automation",
        kind: "service",
        nav: "n8n and Make automation",
        title: "n8n Consultant South Africa: n8n and Make Done Right",
        description:
            "n8n consultant in South Africa for production n8n and Make: self-hosted, monitored workflows with error handling, plus Zapier to n8n migrations.",
        keywords: [
            "n8n consultant South Africa",
            "Make.com expert South Africa",
            "Zapier to n8n migration",
            "workflow automation agency",
        ],
        eyebrow: "Service / n8n and Make",
        h1: "An n8n consultant in South Africa for workflows that keep running",
        lead: "If you need an n8n consultant in South Africa, AiDa builds production-grade n8n and Make workflows with error handling, monitoring and run logs, self-hosted on our own servers or yours. We also migrate Zapier accounts to n8n to cut per-task costs. With 106 scenarios built for dealer lead flows alone, we know where these platforms break and how to stop it.",
        summary: "Production n8n and Make workflows, self-hosted and monitored, plus Zapier to n8n migrations.",
        problemsTitle: "Signs your automations need an engineer",
        problems: [
            {
                title: "The Zapier bill keeps climbing",
                body: "Per-task pricing punishes growth. Every new lead, order or row costs money, and the monthly bill rises faster than the business does.",
            },
            {
                title: "Scenarios built by someone who left",
                body: "A freelancer or former staff member built the workflows. Nobody knows what each one does, which ones matter or what breaks if one is switched off.",
            },
            {
                title: "Silent failures",
                body: "An API token expired or a field changed name, and the workflow has been failing quietly ever since. You find out from a customer, not an alert.",
            },
            {
                title: "A tangle instead of a system",
                body: "Loosely named flows with copied logic, passwords pasted into nodes and no test data. Every change feels risky, so nothing gets improved.",
            },
        ],
        deliverTitle: "What we build and run on n8n and Make",
        deliverables: [
            {
                title: "Self-hosted n8n",
                body: "n8n running on our own private servers, or on infrastructure you control, with nightly off-site backups, updates handled and no per-task billing.",
            },
            {
                title: "Make scenarios done properly",
                body: "Where Make is the better fit, scenarios with clear naming, routers, error handlers and data stores, documented so anyone can follow them.",
            },
            {
                title: "Error handling and monitoring",
                body: "Retries, a holding queue for failed items, alerts on failure and a run log for every execution, so a broken token is fixed before it costs you a lead.",
            },
            {
                title: "Zapier to n8n migration",
                body: "An inventory of your Zaps, a ranked migration plan, a rebuild in n8n, side-by-side testing on real data and a cut-over with a rollback option.",
            },
            {
                title: "Audit of an existing estate",
                body: "A review of the workflows you already have: what each does, which are broken or duplicated, where credentials are exposed and what to fix first.",
            },
            {
                title: "Secrets in a vault",
                body: "API keys and passwords moved out of workflow nodes into a vault, with access limited to the workflows that need them.",
            },
        ],
        steps: [
            {
                title: "1. Inventory",
                body: "We list every workflow, trigger, connection and cost, and record what is running, what is failing and what nobody uses.",
            },
            {
                title: "2. Plan",
                body: "We decide what to keep, rebuild, merge or switch off, and which platform each workflow belongs on, ranked by cost and risk.",
            },
            {
                title: "3. Rebuild and test",
                body: "Workflows are rebuilt with error handling and run side by side with the old version on real data until the outputs match.",
            },
            {
                title: "4. Run and monitor",
                body: "We operate the platform as a managed service: updates, backups, alerts and a monthly report of runs, failures and fixes.",
            },
        ],
        proof: [
            {
                stat: "106",
                label: "automation scenarios built over time",
                body: "Meta lead-ad flows for dealer groups across several vehicle brands, archive-first so no lead is lost, routed to the right CRM and salesperson within seconds. 13 flows are live today.",
                workSlug: "dealership-lead-routing",
            },
            {
                stat: "58/58",
                label: "tests passing at handover",
                body: "n8n ingests a company's email through Microsoft Graph, classifies each message by department and feeds a plain-English search that answers with sources.",
                workSlug: "email-archive-search",
            },
        ],
        tools: [
            "n8n (self-hosted)",
            "Make",
            "Zapier",
            "Microsoft Graph",
            "Meta lead ads",
            "WhatsApp Business",
            "Vtiger CRM",
            "Odoo",
            "Sage",
            "Supabase and Postgres",
            "Cloudflare Workers",
        ],
        pricing:
            "Work is scoped after the free audit. For a Zapier migration we compare your current per-task bill, plus the staff time spent fixing failures, with the cost of rebuilding and running on n8n, so the saving is visible before you start. Builds and migrations are fixed scope per sprint. Hosting, monitoring, updates and fixes are then covered by a monthly managed-service fee instead of per-task charges.",
        faqs: [
            {
                q: "What does an n8n consultant in South Africa do?",
                a: "An n8n consultant designs, builds and runs workflows on n8n, connecting systems such as your CRM, Microsoft 365, accounting package and lead sources. A good one also handles what keeps workflows reliable: hosting, backups, error handling, monitoring and secrets. We do all of that, self-hosted on our own servers or yours, and run it as a managed service.",
            },
            {
                q: "Is n8n better than Make or Zapier?",
                a: "It depends on volume and on who maintains it. Zapier is quickest for simple, low-volume tasks. Make handles complex visual logic well at a moderate cost. Self-hosted n8n suits high volumes, sensitive data and custom code, with no per-task charges. We work with all three and recommend per workflow; our n8n vs Make vs Zapier guide compares them in detail.",
            },
            {
                q: "How do you migrate from Zapier to n8n?",
                a: "We export an inventory of your Zaps, group them by business process and rank them by cost and risk. Each one is rebuilt in n8n with error handling, then run side by side with the original Zap on real data until the outputs match. We cut over one process at a time with a rollback option, and only then switch the Zap off.",
            },
            {
                q: "Can you host n8n for us?",
                a: "Yes. We run self-hosted n8n on our own private servers, alongside self-hosted databases and a password vault, with nightly off-site backups and monitoring. If you prefer it on infrastructure you control, we install and operate it there instead. Either way there is no per-task billing, and your workflow data is not processed by a shared cloud automation service.",
            },
            {
                q: "Do you fix Make.com scenarios built by someone else?",
                a: "Yes, and it is a common starting point. We audit what each scenario does, which are failing or duplicated, where credentials are exposed and which ones the business depends on. Then we fix the critical ones first, add error handlers and alerts, and document everything. Sometimes the right answer is moving a scenario to n8n; often it is tidying it where it is.",
            },
            {
                q: "What happens when an n8n workflow fails?",
                a: "In a workflow we build, a failure triggers retries, then an alert, and the failed item is parked rather than lost. The run log shows exactly which item failed and why, so it can be replayed once the cause is fixed. Under our managed service, watching for and fixing those failures is our job, not your team's.",
            },
        ],
        related: [
            "/insights/n8n-vs-make-vs-zapier",
            "/services/ai-automation",
            "/products/lead-router",
            "/services/crm-automation",
        ],
    },
];
