"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { qualifyQuestions, type QualifyKey } from "@/content/keytapQualify";

type Tracker = (...args: unknown[]) => void;
type TrackedWindow = Window & {
    dataLayer?: unknown[];
    fbq?: Tracker;
    ttq?: { track: Tracker };
};

const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

const newLeadId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;

// Short lead form for the KeyTap ad landing page. It posts to this site's own /api/keytap-lead,
// which passes the lead to the leads receiver; from there it lands in ERPNext and the team is emailed.
export default function KeyTapForm({ demoUrl }: { demoUrl: string }) {
    const [formData, setFormData] = useState({
        name: "",
        companyName: "",
        email: "",
        phone: "",
        website: "",
    });
    // Made once per form load: sending twice is then one lead, not two.
    const [leadId] = useState(newLeadId);
    // The four tap questions that rate the lead: business, volume, role, timing.
    const [answers, setAnswers] = useState<Partial<Record<QualifyKey, string>>>({});
    const [missing, setMissing] = useState(false);
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (qualifyQuestions.some((q) => !answers[q.key])) {
            setMissing(true);
            return;
        }
        setMissing(false);
        setStatus("submitting");

        // Which ad sent this visitor, read from the page address at the moment of sending.
        const params = new URLSearchParams(window.location.search);
        const tracking: Record<string, string> = {};
        utmKeys.forEach((key) => {
            const value = params.get(key);
            if (value) tracking[key] = value.slice(0, 120);
        });

        try {
            const response = await fetch("/api/keytap-lead", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...formData, answers, leadId, tracking }),
            });
            if (!response.ok) {
                setStatus("error");
                return;
            }
            // Tell whichever ad and analytics tags are on the page that a lead came in.
            const w = window as TrackedWindow;
            w.dataLayer?.push({ event: "generate_lead", lead_source: "keytap-landing" });
            w.fbq?.("track", "Lead");
            w.ttq?.track("SubmitForm");
            setStatus("success");
        } catch {
            setStatus("error");
        }
    };

    if (status === "success") {
        return (
            <div className="border border-primary/60 bg-white p-8 md:p-10 text-center text-ink shadow-[8px_8px_0_rgba(23,21,15,0.08)]">
                <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Thank you, we have your details.</h3>
                <p className="text-ink/60 mb-6">
                    We will WhatsApp you within one business day. You can open the demo right now.
                </p>
                <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-white font-mono font-bold text-sm uppercase tracking-widest px-6 py-4 hover:bg-ink transition-colors"
                >
                    Open the demo
                    <ArrowRight className="w-5 h-5" />
                </a>
            </div>
        );
    }

    const inputClass =
        "w-full bg-paper border border-ink/20 px-4 py-3.5 text-ink font-mono text-base placeholder-ink/35 focus:outline-none focus:border-primary transition-colors";

    return (
        <form
            onSubmit={handleSubmit}
            className="border border-ink/25 bg-white p-6 md:p-10 space-y-4 text-left text-ink shadow-[8px_8px_0_rgba(23,21,15,0.08)]"
        >
            <input
                className={inputClass}
                name="name"
                placeholder="Your name"
                autoComplete="name"
                maxLength={100}
                required
                value={formData.name}
                onChange={handleChange}
            />
            <input
                className={inputClass}
                name="companyName"
                placeholder="Dealership or workshop name"
                autoComplete="organization"
                maxLength={100}
                required
                value={formData.companyName}
                onChange={handleChange}
            />
            <input
                className={inputClass}
                name="email"
                type="email"
                inputMode="email"
                placeholder="Work email address"
                autoComplete="email"
                maxLength={254}
                required
                value={formData.email}
                onChange={handleChange}
            />
            <input
                className={inputClass}
                name="phone"
                type="tel"
                inputMode="tel"
                placeholder="WhatsApp number"
                autoComplete="tel"
                maxLength={30}
                required
                value={formData.phone}
                onChange={handleChange}
            />
            {qualifyQuestions.map((q) => (
                <fieldset key={q.key} className="pt-2">
                    <legend className="font-bold text-sm mb-2">{q.question}</legend>
                    <div className="grid grid-cols-2 gap-2">
                        {q.options.map((o) => {
                            const chosen = answers[q.key] === o.value;
                            return (
                                <button
                                    key={o.value}
                                    type="button"
                                    aria-pressed={chosen}
                                    onClick={() => setAnswers((prev) => ({ ...prev, [q.key]: o.value }))}
                                    className={`border px-3 py-3 text-sm text-left leading-snug transition-colors ${
                                        chosen
                                            ? "border-primary bg-primary text-white"
                                            : "border-ink/20 bg-paper text-ink hover:border-primary"
                                    }`}
                                >
                                    {o.label}
                                </button>
                            );
                        })}
                    </div>
                </fieldset>
            ))}
            {missing && (
                <p className="text-red-700 text-sm text-center">Please tap one answer for each of the four questions.</p>
            )}
            {/* Bot trap: hidden from people and screen readers, so only a script fills it in. */}
            <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                value={formData.website}
                onChange={handleChange}
            />
            <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full bg-primary text-white font-mono font-bold text-sm uppercase tracking-widest px-6 py-4 flex items-center justify-center gap-2 hover:bg-ink transition-colors disabled:opacity-50"
            >
                {status === "submitting" ? "Sending..." : "Send me the demo"}
                <ArrowRight className="w-5 h-5" />
            </button>
            {status === "error" && (
                <p className="text-red-700 text-sm text-center">
                    That did not go through. Please try again, or call us on 087 808 3454.
                </p>
            )}
            <p className="text-ink/45 text-xs text-center leading-relaxed">
                We use your details only to contact you about KeyTap. See our{" "}
                <a href="/privacy" className="underline">
                    privacy policy
                </a>
                .
            </p>
        </form>
    );
}
