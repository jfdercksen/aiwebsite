import { NextRequest, NextResponse } from "next/server";
import { qualifyQuestions, rateLead } from "@/content/keytapQualify";

// KeyTap landing page lead. The browser posts here; this server route passes the lead to the
// AiDa leads receiver with the page's own source key (never sent to the browser). The receiver
// archives it and hands it to Vibe, which creates the Lead in ERPNext and emails the team.
//
// Env (Vercel): LEADS_API_KEY = the source key for the receiver dealer "vibe-aida-keytap".

const RECEIVER_URL =
    process.env.LEADS_RECEIVER_URL ?? "https://leads.aimate.co.za/ingest/v1/leads/vibe-aida-keytap";
const TIMEOUT_MS = 10_000;
const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: NextRequest) {
    let body: Record<string, unknown>;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
    }

    // Hidden field that people never see or fill in; a filled one is a bot. Answer as if it worked.
    if (clean(body.website, 200)) return NextResponse.json({ ok: true });

    const name = clean(body.name, 100);
    const company = clean(body.companyName, 100);
    const phone = clean(body.phone, 30);
    const leadId = clean(body.leadId, 64);

    const email = clean(body.email, 254).toLowerCase();

    const phoneDigits = phone.replace(/\D/g, "");
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    if (!name || !company || !emailOk || phoneDigits.length < 9 || phoneDigits.length > 15) {
        return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
    }
    // One id per form load, so a double tap on Send is one lead, not two.
    if (!/^[A-Za-z0-9_-]{8,64}$/.test(leadId)) {
        return NextResponse.json({ ok: false, error: "invalid_id" }, { status: 400 });
    }

    // The four tap answers. The rating is worked out here, on the server, never taken from the browser.
    const rated = rateLead((body.answers ?? {}) as Record<string, unknown>);
    if (!rated) return NextResponse.json({ ok: false, error: "missing_answers" }, { status: 400 });
    const qualifying: Record<string, string> = { lead_rating: rated.rating, lead_score: `${rated.score} out of 100` };
    qualifyQuestions.forEach((q) => {
        qualifying[q.crmLabel] = rated.labels[q.key];
    });

    const key = process.env.LEADS_API_KEY;
    if (!key) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

    const tracking: Record<string, string> = { page: "/keytap" };
    const sent = (body.tracking ?? {}) as Record<string, unknown>;
    utmKeys.forEach((k) => {
        const v = clean(sent[k], 120);
        if (v) tracking[k] = v;
    });

    try {
        const res = await fetch(RECEIVER_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-Api-Key": key },
            body: JSON.stringify({
                leadgen_id: leadId,
                raw: {
                    platform: "website",
                    data: {
                        full_name: name,
                        email,
                        phone_number: phone,
                        company_name: company,
                        // These land, in this order, on the ERPNext lead's note and in the team email.
                        ...qualifying,
                        interest: "KeyTap demo",
                    },
                    tracking,
                },
            }),
            signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        // 202 = saved by the receiver, which does its own retries from there.
        if (res.status === 202 || res.ok) return NextResponse.json({ ok: true });
        return NextResponse.json({ ok: false, error: "receiver_refused" }, { status: 502 });
    } catch {
        return NextResponse.json({ ok: false, error: "receiver_unreachable" }, { status: 502 });
    }
}
