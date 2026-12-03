import type { Article } from "./types";

export const articles: Article[] = [
    {
        slug: "ai-automation-cost-south-africa",
        title: "How Much Does AI Automation Cost in South Africa?",
        description:
            "What drives the cost of AI automation in South Africa: build, running costs and managed service, and a simple method to judge it against manual work.",
        date: "2026-12-03",
        readMins: 5,
        category: "Pricing",
        answer:
            "AI automation in South Africa costs whatever it takes to build, run and look after one workflow. Published market ranges run from a few thousand rand for a single simple workflow to well over R50 000 for custom builds, plus monthly fees. The useful test is whether it costs less than the manual work it replaces.",
        sections: [
            {
                h2: "What actually drives the cost",
                paragraphs: [
                    "Two projects that are both called \"AI automation\" can differ enormously in cost. The label tells you very little. What tells you something is the shape of the work being automated.",
                    "These are the drivers that move the price most, roughly in order of impact:",
                ],
                bullets: [
                    "Number of systems: one inbox feeding one CRM is simple. Five systems that each need a login, an API and their own error handling is not.",
                    "Volume: ten documents a week and ten thousand a week need different designs, different monitoring and different running costs.",
                    "Exceptions: the clean 80% of cases is usually quick to build. The messy remainder, such as scanned pages, missing fields and odd formats, is where most of the effort goes.",
                    "Human review: deciding where a person checks the output, and building the screen or message that lets them do it quickly, is real work.",
                    "Hosting: running on a platform's cloud, on your own servers or on a provider's private hosting changes both setup and monthly cost.",
                    "Ongoing monitoring: someone has to notice when a supplier changes a form, a password expires or a run fails at 02:00.",
                ],
            },
            {
                h2: "The three cost layers",
                paragraphs: [
                    "Most quotes mix three different kinds of cost together. Pull them apart and comparisons become much easier.",
                ],
                table: {
                    head: ["Layer", "What it covers", "How it is usually charged"],
                    rows: [
                        ["Build", "Mapping the workflow, connecting systems, handling exceptions, testing against real cases", "Once-off, or per sprint"],
                        ["Running costs", "AI model usage, automation platform fees, hosting, storage", "Monthly, often linked to volume"],
                        ["Managed service", "Monitoring, fixing failures, adapting to changes, reporting", "Monthly retainer"],
                    ],
                },
            },
            {
                h2: "How to judge it against the manual cost",
                paragraphs: [
                    "The right comparison is not one quote against another. It is the cost of the automation against the cost of doing the same work by hand. Here is a simple method you can run on any workflow.",
                    "Step one: count how many times the task happens a month. Step two: time how long it takes a person, including the switching, checking and fixing. Step three: multiply by the loaded hourly cost of the people doing it. Step four: add the cost of errors and delays, if you can estimate them honestly. Step five: compare that monthly figure with the monthly running and managed-service cost, and work out how many months it takes to cover the build.",
                    "An illustration, with made-up numbers: suppose a team captures 600 supplier invoices a month at 5 minutes each. That is 50 hours a month. At a hypothetical loaded cost of R200 an hour, the manual cost is R10 000 a month. If the automation still needs a person to check exceptions for, say, 10 hours a month, the saving is the remaining 40 hours, or R8 000 a month, before running costs. Those are not real prices, only a way to show the arithmetic.",
                    "If the numbers do not work on paper, they will not work in production. A good provider will tell you so and suggest a different workflow to start with.",
                ],
            },
            {
                h2: "Warning signs in a quote",
                paragraphs: [
                    "Price alone does not tell you whether a proposal is sound. These phrases should make you ask more questions:",
                ],
                bullets: [
                    "\"Fully autonomous, no human needed\": real workflows have exceptions. Someone must own them.",
                    "\"We'll figure out the details once we start\": the details are the cost. A quote without a workflow map is a guess.",
                    "\"Unlimited automations for one monthly fee\": ask who monitors them and what happens when one breaks.",
                    "\"Guaranteed 90% savings\": nobody can promise a saving before measuring your current process.",
                    "\"You'll need to give us admin access to everything\": access should be limited to what the workflow needs.",
                ],
            },
            {
                h2: "How we approach pricing",
                paragraphs: [
                    "We do not publish rand amounts, because the honest answer depends on the workflow. Our pricing is scoped after a free audit call, priced against the manual cost of the workflow being replaced, fixed in scope per sprint, and then followed by a monthly managed-service fee for running and monitoring it. You see the before and after numbers, so you can judge the cost yourself.",
                ],
            },
        ],
        faqs: [
            {
                q: "How much does AI automation cost in South Africa for a small business?",
                a: "It depends on the workflow, not the size of the business. Published market ranges start at a few thousand rand for a single simple workflow and go well over R50 000 for custom builds, plus monthly fees. A small business usually gets the best value by automating one high-volume, rule-heavy task first and measuring the result.",
            },
            {
                q: "Are there monthly costs after an automation is built?",
                a: "Yes, almost always. You pay for AI model usage, automation platform fees and hosting, which usually rise with volume. Most businesses also pay for a managed service so someone monitors runs, fixes failures and adapts the automation when a supplier, form or system changes.",
            },
            {
                q: "How do I know if AI automation is worth the cost?",
                a: "Compare it with the manual cost of the same work. Count how often the task happens, time it, multiply by the loaded hourly cost and add the cost of errors. If the monthly saving comfortably exceeds running and managed costs, and covers the build within a reasonable period, it is worth doing.",
            },
        ],
        related: ["/audit", "/insights/what-to-automate-first", "/services/ai-automation", "/services/ai-readiness-audit"],
    },
    {
        slug: "what-to-automate-first",
        title: "What Should a Business Automate With AI First?",
        description:
            "How to pick the first workflow to automate with AI: high volume, rule-heavy, measurable and low risk, with five common candidates and what to measure.",
        date: "2026-12-03",
        readMins: 4,
        category: "Strategy",
        answer:
            "Automate a workflow that happens often, follows clear rules, can be measured before and after, and is low risk because a person checks the exceptions. For most businesses that means lead response, quote and invoice creation, document capture, routine reporting or email triage, not a company-wide AI strategy.",
        sections: [
            {
                h2: "Start with one workflow, not a strategy",
                paragraphs: [
                    "The most common mistake is starting too big. A business decides to \"bring in AI\", runs workshops, and six months later has a slide deck and no working automation. The businesses that get value start with one workflow, prove it in numbers, and then move to the next.",
                    "The first workflow matters more than any later one, because it sets expectations. If it works and the saving is clear, the team trusts the next project. If it is vague or risky, they will resist everything that follows.",
                ],
            },
            {
                h2: "Four tests for a good first candidate",
                paragraphs: ["Run each idea through these four questions. A strong first candidate passes all four."],
                bullets: [
                    "High volume: does it happen many times a week? Saving two minutes on something done twice a month is not worth building.",
                    "Rule-heavy: could you write down how a good employee does it? If the answer is \"it depends on who is asking and how they feel\", it is not a first project.",
                    "Measurable: can you count how many happen, how long they take and how often they go wrong today? Without a baseline you cannot prove the result.",
                    "Low risk with a human check: if the automation gets one wrong, does a person catch it before it causes harm? Start where mistakes are cheap and visible.",
                ],
            },
            {
                h2: "Five workflows that usually pass",
                paragraphs: [
                    "These come up again and again in South African businesses of 10 to 500 people. Not every one will fit your business, but they are a good place to look.",
                ],
                table: {
                    head: ["Workflow", "Why it is a good first candidate", "What to measure"],
                    rows: [
                        ["Lead response", "Every lead gets the same first reply, and speed matters", "Time from lead to first contact, leads with no follow-up"],
                        ["Quote and invoice creation", "Data already exists in a CRM or email, the format is fixed", "Time per quote or invoice, errors found, time to send"],
                        ["Document capture", "Invoices, statements and forms follow known layouts", "Documents per hour, fields corrected by a person"],
                        ["Reporting", "The same numbers pulled from the same places every week", "Hours spent compiling, how late the report arrives"],
                        ["Email triage", "Most mail falls into a handful of categories", "Time to first response, mail misrouted or missed"],
                    ],
                },
            },
            {
                h2: "What to avoid first",
                paragraphs: [
                    "Some workflows are worth automating eventually but make poor first projects. Avoid anything where a single mistake is expensive or public, such as final legal advice, credit decisions or messages sent to customers without review. Avoid workflows that change every month, because you will spend the budget chasing a moving target. And avoid processes that nobody can describe, because automating a mess just gives you a faster mess.",
                    "Also be wary of workflows owned by nobody. If no one is responsible for the outcome today, no one will check the exceptions an automation flags, and the project will quietly stall.",
                    "If the process itself is broken, fix it on paper first. Automation is good at doing a clear process quickly and consistently. It is not good at deciding what the process should be.",
                ],
            },
            {
                h2: "How to prove the first one worked",
                paragraphs: [
                    "Take a baseline before anything is built: volume, time per item and error rate. Run the automation with a person approving the output for the first weeks. Keep a log of every item processed, skipped or flagged, and compare the numbers after a month. That evidence is what earns the second project.",
                    "Our free 10-minute audit call is designed for exactly this question: it ends with a one-page audit naming what to automate first, the rough saving and how we would prove it.",
                ],
            },
        ],
        faqs: [
            {
                q: "What should a small business automate with AI first?",
                a: "Pick one task that happens many times a week, follows clear rules, can be measured and is low risk if a person checks exceptions. Lead response, invoice capture and weekly reporting are common first choices because the volume is high and the result is easy to count.",
            },
            {
                q: "Should we automate customer-facing work first?",
                a: "Usually not without a human check. Customer-facing mistakes are visible and costly. A safer start is internal work such as document capture or reporting, or a customer workflow where a person approves each message before it goes out until the automation has proven itself.",
            },
            {
                q: "How long does it take to see results from a first automation?",
                a: "For a well-chosen workflow, you can usually compare before and after numbers within a month of going live, as long as you took a baseline first. Without a baseline you will only have opinions, which is why measurement should be agreed before any building starts.",
            },
        ],
        related: ["/audit", "/insights/ai-automation-cost-south-africa", "/services/ai-readiness-audit", "/services/ai-automation"],
    },
    {
        slug: "chatgpt-popia-customer-data",
        title: "Is It POPIA Compliant to Use ChatGPT on Customer Data?",
        description:
            "Can staff paste customer data into ChatGPT under POPIA? It depends on how. The principles that matter, the tiers that differ, and practical staff rules.",
        date: "2026-12-03",
        readMins: 5,
        category: "Compliance",
        answer:
            "It can be, but it depends on how. POPIA does not ban AI tools. It requires a lawful purpose, appropriate safeguards, conditions for sending data outside South Africa and control over anyone processing data for you. Staff pasting customer records into a personal consumer chat account usually fails those tests. A business tier with data-processing terms can pass them.",
        sections: [
            {
                h2: "The short answer: it depends on how",
                paragraphs: [
                    "This is general information, not legal advice. If you need a ruling on your specific situation, speak to an attorney or your information officer.",
                    "The Protection of Personal Information Act (POPIA) does not mention ChatGPT or any other AI tool. It sets conditions for processing personal information, and those conditions apply whether the processing happens in a spreadsheet, a CRM or a chat window. So the question is not \"is ChatGPT allowed?\" but \"does this specific use meet the conditions?\"",
                ],
            },
            {
                h2: "Who is responsible: responsible party and operator",
                paragraphs: [
                    "Under POPIA, your business is the responsible party for the customer data it collects. You decide why and how it is processed, and you remain accountable even when someone else does the processing.",
                    "When you send personal information to an AI provider, that provider acts as an operator processing on your behalf. POPIA expects a written agreement with an operator that requires it to keep the information confidential and secure. A personal consumer account signed up for by an employee gives you no such agreement. A business or API agreement with data-processing terms may.",
                ],
            },
            {
                h2: "Purpose, justification and minimality",
                paragraphs: [
                    "Personal information must be processed for a specific, lawful purpose, and only as much as is needed for that purpose. You also need a valid basis: consent, a contract with the customer, a legal obligation or a legitimate interest, among others.",
                    "In practice: summarising a customer's complaint so you can resolve it is probably within the purpose for which you hold their details. Pasting your whole customer list into a chat to \"see what it finds\" probably is not. And if the task can be done with names, ID numbers and contact details removed, POPIA's minimality principle says it should be.",
                ],
            },
            {
                h2: "Cross-border transfers and security safeguards",
                paragraphs: [
                    "Most AI models run on servers outside South Africa. POPIA allows personal information to go across the border only under certain conditions, for example where the recipient is bound by law, binding rules or an agreement that gives adequate protection, or where the data subject consents or the transfer is needed for a contract with them. You need to know where the data goes and on what terms.",
                    "You must also take reasonable technical and organisational measures to keep personal information secure. That includes knowing whether a provider keeps your prompts, whether they are used to train models, who can see them and how long they are stored.",
                ],
                table: {
                    head: ["Question", "Personal consumer chat account", "Business or API tier with data-processing terms"],
                    rows: [
                        ["Written operator agreement", "Usually none with your business", "Typically available"],
                        ["Prompts used for model training", "May be, depending on settings", "Typically excluded by contract"],
                        ["Admin control and audit of use", "None for the business", "Usually available"],
                        ["Data retention terms", "Set by the provider for individuals", "Defined in the agreement"],
                        ["Who controls the account", "The employee", "The business"],
                    ],
                },
            },
            {
                h2: "Practical rules for staff",
                paragraphs: [
                    "Policies on paper do not stop someone pasting a client list at 17:30 on a Friday. Clear, short rules do more. A reasonable starting set:",
                ],
                bullets: [
                    "Use only company-approved AI tools on company accounts, never personal ones.",
                    "Remove names, ID numbers, account numbers and contact details unless the task truly needs them.",
                    "Never paste special personal information, such as health, religion or criminal records, or children's data.",
                    "Treat AI output as a draft: a person checks it before it reaches a customer.",
                    "Report a mistake straight away so it can be assessed, rather than hiding it.",
                ],
            },
            {
                h2: "How we build it",
                paragraphs: [
                    "We do not claim POPIA certification, and we do not give legal advice. What we do is build AI workflows where data stays in your environment or our private hosting, access is limited to what the workflow needs, every run is logged, personal information is kept out of logs, and a human approves output at the checkpoints that matter.",
                ],
            },
        ],
        faqs: [
            {
                q: "Is it POPIA compliant to use ChatGPT on customer data?",
                a: "It can be, depending on how. Using a business or API tier with a data-processing agreement, a clear purpose, minimal data and proper safeguards can meet POPIA's conditions. Staff pasting customer records into personal consumer accounts usually cannot, because the business has no operator agreement or control over the data.",
            },
            {
                q: "Does POPIA allow customer data to be processed outside South Africa?",
                a: "Yes, under conditions. Broadly, the recipient must be bound by law or an agreement giving adequate protection, or the customer must consent, or the transfer must be needed for a contract with them. Since most AI models run overseas, you need to know where data goes and on what terms.",
            },
            {
                q: "Can we stop staff using ChatGPT with personal information?",
                a: "You can set clear rules and give staff an approved alternative, which works better than a blanket ban. Provide a company account with proper terms, train people to remove identifying details, and make it easy to report mistakes. A ban with no alternative tends to push use onto personal accounts.",
            },
        ],
        related: ["/services/popia-compliant-ai", "/services/ai-consulting", "/insights/what-to-automate-first"],
    },
    {
        slug: "n8n-vs-make-vs-zapier",
        title: "n8n vs Make vs Zapier: Which Fits Your Business?",
        description:
            "n8n vs Make vs Zapier compared on pricing model, hosting, complexity and best fit, with an honest take on when each one is the right choice.",
        date: "2026-12-03",
        readMins: 4,
        category: "Tools",
        answer:
            "Zapier is the easiest for simple, low-volume automations. Make is a good visual middle ground for multi-step flows at moderate volume. n8n is the best fit when volume is high or data control matters, because it can be self-hosted on your own or a provider's servers. Most businesses outgrow the first choice they make.",
        sections: [
            {
                h2: "Three tools, three different jobs",
                paragraphs: [
                    "Zapier, Make and n8n all connect one app to another and run steps when something happens. On a demo they look similar. The differences show up later: when volume grows, when a flow needs branching and error handling, and when someone asks where the customer data is actually going.",
                    "We work with all three, and we have migrated clients off Zapier when their needs outgrew it. This is our honest view, without exact vendor prices, because those change often. Check each vendor's current pricing page before deciding.",
                ],
            },
            {
                h2: "Side-by-side comparison",
                paragraphs: [],
                table: {
                    head: ["", "Zapier", "Make", "n8n"],
                    rows: [
                        ["Pricing model", "Per task, so cost rises with every step that runs", "Per operation or credit, generally cheaper per step", "Per execution on the cloud plan, or your own server costs if self-hosted"],
                        ["Hosting", "Vendor cloud only", "Vendor cloud only", "Vendor cloud or self-hosted"],
                        ["Complexity ceiling", "Low to medium: simple chains work best", "Medium to high: visual branching, routers, iterators", "High: branching, code steps, sub-workflows, custom logic"],
                        ["Learning curve", "Lowest", "Moderate", "Highest of the three"],
                        ["Best for", "Simple, low-volume links between popular apps", "Multi-step flows at moderate volume, built visually", "High volume, sensitive data, complex logic, AI agents"],
                    ],
                },
            },
            {
                h2: "When Zapier is the right choice",
                paragraphs: [
                    "If you need a form submission to land in a spreadsheet and send a Slack message, Zapier is hard to beat. The app library is huge, setup takes minutes and a non-technical person can maintain it.",
                    "The problems arrive with scale. Because pricing counts every step, a flow with eight steps running thousands of times a month gets expensive quickly. Complex logic becomes a chain of separate zaps that is hard to follow, and when something breaks it can be hard to see where.",
                ],
            },
            {
                h2: "When Make is the right choice",
                paragraphs: [
                    "Make sits in the middle. Its visual canvas shows the whole flow, with routers for branches and iterators for lists, so a moderately complex process stays readable. It is usually cheaper per step than Zapier, and capable enough for most marketing and operations work.",
                    "Its limits are hosting and ceiling. Your data passes through Make's cloud, and very large or deeply custom flows can become hard to maintain on the canvas.",
                    "Make is a sensible step up for a business that has outgrown a few simple zaps but does not yet need its own automation server. Watch the operation count as volume grows, and give every scenario an error route so failures are reported rather than quietly dropped.",
                ],
            },
            {
                h2: "When n8n is the right choice",
                paragraphs: [
                    "n8n is our default when volume or data control matters. It can be self-hosted, which means the automation runs on your servers or on a provider's private hosting, so customer data does not have to pass through another company's cloud. That makes POPIA conversations simpler, and cost depends on the server rather than on every step.",
                    "It also handles complexity well: code steps where needed, sub-workflows, proper error handling and AI agent nodes. The trade-off is that someone has to run the server, keep it updated, back it up and monitor it. That is the part we take on as a managed service, on self-hosted n8n in our own environment.",
                ],
                bullets: [
                    "Choose Zapier for a handful of simple links and a non-technical owner.",
                    "Choose Make for visual, multi-step flows at moderate volume.",
                    "Choose n8n when volume is high, data is sensitive or the logic is complex.",
                ],
            },
            {
                h2: "Questions to ask before you choose",
                paragraphs: [
                    "Before picking a platform, answer three questions. How many times a month will the busiest flow run, and how many steps does it have? Does the data include personal information that you would rather keep out of a third-party cloud? And who will fix it when it breaks on a Saturday morning? The answers usually point clearly to one of the three.",
                ],
            },
        ],
        faqs: [
            {
                q: "Is n8n better than Zapier?",
                a: "For high volume, sensitive data or complex logic, usually yes, because n8n can be self-hosted and does not charge per step. For a few simple automations maintained by a non-technical person, Zapier is easier. The better tool is the one that matches your volume, data requirements and who will maintain it.",
            },
            {
                q: "Can n8n be self-hosted in South Africa?",
                a: "Yes. n8n can run on your own servers or on a provider's private hosting, which keeps workflow data out of a third-party automation cloud. Self-hosting does mean someone must handle updates, backups and monitoring, so plan for that work or use a managed service.",
            },
            {
                q: "How hard is it to migrate from Zapier to n8n or Make?",
                a: "The logic usually transfers well, but each flow has to be rebuilt rather than imported. The work is in listing every zap, finding the ones nobody remembers, testing against real data and running old and new side by side before switching off the original.",
            },
        ],
        related: ["/services/n8n-make-automation", "/services/ai-automation", "/insights/ai-automation-cost-south-africa"],
    },
    {
        slug: "meta-lead-ads-to-crm",
        title: "How to Connect Facebook Lead Ads to Your CRM",
        description:
            "Connect Facebook Lead Ads to your CRM so no lead waits in a download: archive every lead first, route it by rules, reply instantly and report on it.",
        date: "2026-12-03",
        readMins: 4,
        category: "Lead management",
        answer:
            "Connect Facebook Lead Ads to your CRM through Meta's lead webhook rather than manual downloads. Store every lead the moment it arrives, then route it to the right person by rules, send an instant reply and track what happens next. Archiving first means a failed CRM connection never loses a lead.",
        sections: [
            {
                h2: "Why leads die in the Ads Manager download",
                paragraphs: [
                    "Many businesses run Facebook and Instagram lead ads, then collect the results by downloading a CSV from Ads Manager or Meta Business Suite. Someone does it when they remember, perhaps once a day, perhaps once a week. By then the person who filled in the form has forgotten the ad, or has already spoken to a competitor.",
                    "The download also hides problems. Duplicates, missing phone numbers and leads for the wrong branch all land in the same spreadsheet, and nobody can tell afterwards which leads were followed up and which were not.",
                ],
            },
            {
                h2: "The steps to connect lead ads to a CRM",
                paragraphs: [
                    "The basic connection has a few parts. Each one is simple, but they all have to be right.",
                ],
                bullets: [
                    "Connect your Facebook Page to a Meta app or a lead integration with permission to read lead data.",
                    "Subscribe to the lead webhook so every new lead is pushed to you the moment it is submitted.",
                    "Fetch the full lead, including the form answers and which campaign, ad set and form it came from.",
                    "Store it in your own archive before doing anything else.",
                    "Map the fields to your CRM and create the lead or contact there.",
                    "Test with Meta's lead ads testing tool, and keep testing after every form change.",
                ],
            },
            {
                h2: "Archive first, then route",
                paragraphs: [
                    "The most important design choice is the order. Most simple integrations take the lead from Meta and push it straight into the CRM. If the CRM is down, a password has expired or a field has changed, that lead is gone.",
                    "Archive-first means every lead is written to your own store the instant it arrives, with the raw data from Meta. Only then is it routed. If the routing fails, the lead is still safe, the failure is visible and it can be replayed. This is the principle behind our Lead Router product and the flows we built for motor dealerships.",
                ],
            },
            {
                h2: "Routing rules, instant reply and reporting",
                paragraphs: [
                    "Once leads are safe, routing decides who gets them. Common rules are based on the form or campaign, the product or brand of interest, the area or branch, and the time of day. A fallback rule matters too: a lead that matches nothing should go to a named person, never into a void.",
                    "An instant reply tells the customer they have been heard, by SMS, email or WhatsApp where they have opted in, and sets an expectation for when someone will call. The salesperson should also be alerted directly, not left to discover the lead in the CRM later.",
                    "Clean the data on the way in. Normalise phone numbers to one format, flag obvious test or junk entries, and check for duplicates against recent leads before creating a new CRM record. A salesperson who calls the same person twice, or a wrong number, loses trust in the whole system.",
                ],
                table: {
                    head: ["Report", "What it tells you"],
                    rows: [
                        ["Leads received per campaign and form", "Which ads actually produce enquiries"],
                        ["Leads routed per branch or person", "Whether the rules are sending work where you expect"],
                        ["Failed or replayed deliveries", "Whether the connection is healthy"],
                        ["Time from lead to first contact", "Whether the sales team is acting on what arrives"],
                    ],
                },
            },
            {
                h2: "A real example",
                paragraphs: [
                    "For motor dealerships and dealer groups across several vehicle brands, we built Meta lead-ad flows where every lead is archived first and then routed to the right dealership's CRM and salesperson within seconds. Over time that grew to 106 automation scenarios, with 13 lead flows live today. The full case study is on our dealership lead routing page.",
                ],
            },
        ],
        faqs: [
            {
                q: "How do I connect Facebook Lead Ads to my CRM automatically?",
                a: "Use Meta's lead webhook through a Meta app, an automation platform or a lead router, so each lead is pushed to you as it is submitted. Store it in your own archive, map the fields to your CRM and create the record there. Avoid relying on manual CSV downloads from Ads Manager.",
            },
            {
                q: "What happens to Facebook leads if my CRM connection fails?",
                a: "With a direct connection, the lead can be lost or sit unnoticed in Meta's system. With an archive-first design, every lead is stored before routing, so a failed delivery is logged and can be replayed once the CRM is working again. Nothing depends on the CRM being available at that exact moment.",
            },
            {
                q: "Can Facebook leads go to different salespeople or branches?",
                a: "Yes. Routing rules can use the form, campaign, product, area or time of day to choose the branch and salesperson. Always include a fallback rule that sends unmatched leads to a named person, so no lead lands nowhere because it did not fit a rule.",
            },
        ],
        related: ["/products/lead-router", "/work/dealership-lead-routing", "/services/crm-automation", "/insights/ai-for-car-dealerships"],
    },
    {
        slug: "what-is-a-forward-deployed-engineer",
        title: "What Is a Forward Deployed Engineer?",
        description:
            "A forward deployed engineer embeds in your business to advise, plan and build. Where the role came from, what it involves and when it makes sense.",
        date: "2026-12-03",
        readMins: 4,
        category: "Forward deployed engineering",
        answer:
            "A forward deployed engineer is an engineer who works inside a customer's business rather than at a distance, learning how the work is really done and then building, connecting and running the solution there. The role combines consulting, product management and engineering in one person, and stays until the result is proven.",
        sections: [
            {
                h2: "Where the role comes from",
                paragraphs: [
                    "The forward deployed engineer, often shortened to FDE, started in software companies that place engineers directly with their customers. It was popularised by Palantir, which sent engineers to sit with clients and make the software work on their real data and real problems. The idea has since been widely adopted by AI companies, because getting AI to work in a specific business takes more than a product licence.",
                    "The reasoning is simple. Software built at a distance from the work tends to miss how the work is actually done. An engineer who sits with the people doing it sees the exceptions, the workarounds and the spreadsheets nobody mentions in a requirements meeting.",
                ],
            },
            {
                h2: "What a forward deployed engineer does",
                paragraphs: [
                    "An FDE's job is to get a working result into production, not to produce a report. In practice that means mapping how a process runs today, finding where time and errors go, deciding what to change first, building the automation or software, connecting it to the systems already in use, and then running it and measuring the result.",
                    "Much of the value comes from being close to the work. An FDE sits in on the sales meeting, watches someone capture invoices, and reads the emails that arrive at month-end. Those details decide whether an automation handles real cases or only the tidy ones in a demo. Because the same person who heard the problem also builds the fix, little is lost in translation.",
                ],
            },
            {
                h2: "Three hats in one person",
                paragraphs: [
                    "What makes the role different is that one person holds three responsibilities that are usually split between companies.",
                ],
                bullets: [
                    "Consultant: understands the business, asks the right questions and recommends what to do first. Advice is part of the engagement, not a separate product.",
                    "Product manager: turns the recommendation into a plan, decides what is in scope for each sprint and keeps the work tied to a measurable outcome.",
                    "Engineer: builds it, connects it to real systems, tests it against real cases and keeps it running.",
                ],
            },
            {
                h2: "How it differs from a consultant, a contractor and an agency",
                paragraphs: [
                    "Each of these models has its place. The difference is in who owns the outcome and how long they stay.",
                ],
                table: {
                    head: ["Model", "What you get", "Who owns the outcome", "When they leave"],
                    rows: [
                        ["Consultant", "Analysis and recommendations", "You, once the advice is delivered", "After the report"],
                        ["Contractor", "Hours of building to your specification", "You, since you wrote the spec", "When the hours run out"],
                        ["Agency", "A defined project delivered by a team", "Shared, tied to the project scope", "At project handover"],
                        ["Forward deployed engineer", "Advice, plan, build and running service from one person", "The FDE, measured in before and after numbers", "When the result is proven, often staying on to operate it"],
                    ],
                },
            },
            {
                h2: "When a mid-sized business should use one",
                paragraphs: [
                    "An FDE makes most sense for a business of roughly 10 to 500 people that knows it is losing time to manual work but does not have an internal team to fix it. Large companies can build their own automation teams. Very small ones often do fine with off-the-shelf tools. The middle is where the gap is widest: too complex for a simple app, too small for an in-house engineering department.",
                    "It also fits when previous attempts stalled: a strategy that never became software, or software that was delivered and then nobody ran. Because the FDE stays to operate and prove the result, the work does not stop at handover.",
                    "This is how AiDa works: one engagement in four stages, from audit and baseline to roadmap, to building sprint by sprint, to operating it as a managed service with before and after numbers.",
                ],
            },
        ],
        faqs: [
            {
                q: "What is a forward deployed engineer?",
                a: "A forward deployed engineer is an engineer who embeds in a customer's business to understand the real work, then builds, connects and runs the solution there. The role combines consultant, product manager and engineer, and is measured by a working result in production rather than by a report or hours billed.",
            },
            {
                q: "Is a forward deployed engineer the same as a consultant?",
                a: "No. A consultant advises and usually leaves once the recommendations are delivered. A forward deployed engineer gives advice too, but then plans, builds and runs the solution, and stays accountable for proving that it works. Consulting is part of the role rather than the whole of it.",
            },
            {
                q: "Why do AI companies use forward deployed engineers?",
                a: "Because AI only creates value when it works on a specific business's data, systems and exceptions. A product licence does not do that on its own. Placing an engineer with the customer closes the gap between what the technology can do and what the business actually needs done.",
            },
            {
                q: "How long does a forward deployed engineering engagement last?",
                a: "It depends on the scope. Work is usually planned in short sprints, each with a defined deliverable, and the first workflow can often be live within about a month. After that, many businesses keep the engineer on as a managed service to run, monitor and extend what was built.",
            },
        ],
        related: ["/forward-deployed-engineering", "/audit", "/services/ai-consulting", "/about"],
    },
    {
        slug: "ai-for-car-dealerships",
        title: "How Car Dealerships Can Answer Leads Faster With AI",
        description:
            "How car dealerships use AI and automation to answer leads faster: routing by brand and branch, WhatsApp and CRM follow-up, aftersales and what to measure.",
        date: "2026-12-03",
        readMins: 4,
        category: "Industries",
        answer:
            "Car dealerships answer leads faster by capturing every enquiry automatically, routing it by brand and branch to the right salesperson, sending an instant reply on WhatsApp or SMS, and logging the follow-up in the CRM. AI helps by sorting enquiries and drafting replies, while people handle the conversation.",
        sections: [
            {
                h2: "Why speed to lead matters for a dealership",
                paragraphs: [
                    "A buyer looking at a new or used vehicle often enquires with several dealers in the same evening. The dealership that responds first, with a useful answer, has the best chance of the test drive. That is not a statistic, just how people shop: they talk to whoever talks to them.",
                    "The problem is rarely the sales team's willingness. It is that leads arrive in too many places: Facebook lead forms, the website, vehicle listing sites, WhatsApp, phone calls and walk-ins. Each source lands somewhere different, and some only get checked once a day.",
                ],
            },
            {
                h2: "Routing by brand and branch",
                paragraphs: [
                    "Dealer groups add another layer. A group with several brands and branches needs each lead to reach the right showroom and the right person, and fast. A lead for one brand in one town should not sit in a shared inbox at head office waiting for someone to forward it.",
                    "Automated routing reads the source, the vehicle or brand of interest and the area, and sends the lead to the right branch's CRM and salesperson. The key safeguard is to archive every lead before routing it, so a CRM outage or a misconfigured rule never loses an enquiry.",
                ],
                table: {
                    head: ["Lead source", "What to automate"],
                    rows: [
                        ["Facebook and Instagram lead ads", "Capture through the lead webhook, archive, route by brand and branch"],
                        ["Website enquiry forms", "Send to the same router so every source follows the same rules"],
                        ["WhatsApp Business", "Acknowledge instantly, capture details, hand to a salesperson"],
                        ["Listing site enquiries", "Parse the enquiry email into a CRM lead with the vehicle attached"],
                    ],
                },
            },
            {
                h2: "WhatsApp and CRM follow-up",
                paragraphs: [
                    "Many buyers would rather reply to a WhatsApp than answer an unknown number. An automated first message, sent only where the buyer has opted in, confirms the enquiry and tells them who will be in touch. The salesperson then picks up the conversation personally.",
                    "AI is useful here in specific, limited ways: sorting an enquiry by intent, pulling the vehicle and budget out of a free-text message, drafting a reply for the salesperson to approve, and reminding them when a lead has had no follow-up. Every step is recorded in the CRM, so the sales manager can see which leads were contacted and which were not.",
                ],
            },
            {
                h2: "Do not forget aftersales",
                paragraphs: [
                    "Sales leads get most of the attention, but aftersales is where dealerships keep customers for years. The same approach works for service bookings: reminders when a service is due, a simple way to book, confirmation messages and a follow-up after the vehicle is collected.",
                    "Some dealerships also give owners a direct link to their vehicle's information, roadside help and service booking. Our KeyTap product, currently in pilot, does this with an NFC keyring the owner taps with their phone.",
                    "Service departments benefit from the same discipline as sales: every booking request captured in one place, routed to the right branch, acknowledged straight away and recorded in the CRM, so a customer who asked for a booking is never left waiting for a call that does not come.",
                ],
            },
            {
                h2: "What to measure",
                paragraphs: [
                    "Take a baseline before changing anything, then measure the same things afterwards. Do not rely on anyone else's industry figures: your own numbers are the ones that matter.",
                ],
                bullets: [
                    "Time from lead arriving to first contact, by source and branch.",
                    "Leads with no recorded follow-up after a set period.",
                    "Leads lost or duplicated between systems.",
                    "Test drives and appointments booked per lead source.",
                    "Service bookings made through automated reminders.",
                ],
            },
        ],
        faqs: [
            {
                q: "How can car dealerships use AI to answer leads faster?",
                a: "By capturing leads from every source automatically, routing each one to the right branch and salesperson, and sending an instant acknowledgement on WhatsApp or SMS where the buyer opted in. AI sorts enquiries and drafts replies, while salespeople handle the actual conversation and the CRM records every step.",
            },
            {
                q: "Can dealership leads be routed to different branches automatically?",
                a: "Yes. Routing rules can use the brand or vehicle of interest, the area and the lead source to pick the branch and salesperson. Archiving each lead before routing means a CRM outage or a rule mistake never loses an enquiry, and failed deliveries can be replayed.",
            },
            {
                q: "Is it safe to send automated WhatsApp messages to car buyers?",
                a: "It is, if the buyer has opted in and the messages are clear about who is contacting them and why. Keep automated messages to acknowledgements and reminders, let a salesperson take over the conversation, and record consent and contact history in the CRM.",
            },
        ],
        related: ["/industries/car-dealerships", "/work/dealership-lead-routing", "/products/keytap", "/insights/meta-lead-ads-to-crm"],
    },
];
