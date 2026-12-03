"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function AuditForm() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        companyName: "",
        businessSize: "",
        interestArea: "FDE 10-Minute Audit Call",
        goal: "",
    });

    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");

        try {
            const response = await fetch("https://n8n.aiautomata.co.za/webhook/aiwebform", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            setStatus(response.ok ? "success" : "error");
        } catch {
            setStatus("error");
        }
    };

    if (status === "success") {
        return (
            <div className="border border-primary/60 bg-white p-10 text-center text-ink shadow-[8px_8px_0_rgba(23,21,15,0.08)]">
                <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Request received.</h3>
                <p className="text-ink/60">
                    We&apos;ll be in touch within one business day to lock in your 10-minute audit call.
                </p>
            </div>
        );
    }

    const inputClass =
        "w-full bg-paper border border-ink/20 px-4 py-3.5 text-ink font-mono text-sm placeholder-ink/35 focus:outline-none focus:border-primary transition-colors";

    return (
        <form onSubmit={handleSubmit} className="border border-ink/25 bg-white p-8 md:p-10 space-y-4 text-left text-ink shadow-[8px_8px_0_rgba(23,21,15,0.08)]">
            <div className="grid md:grid-cols-2 gap-4">
                <input
                    className={inputClass}
                    name="firstName"
                    placeholder="First name"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                />
                <input
                    className={inputClass}
                    name="lastName"
                    placeholder="Last name"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <input
                    className={inputClass}
                    name="email"
                    type="email"
                    placeholder="Work email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                />
                <input
                    className={inputClass}
                    name="phone"
                    type="tel"
                    placeholder="Phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <input
                    className={inputClass}
                    name="companyName"
                    placeholder="Company"
                    required
                    value={formData.companyName}
                    onChange={handleChange}
                />
                <select
                    className={inputClass + " appearance-none"}
                    name="businessSize"
                    required
                    value={formData.businessSize}
                    onChange={handleChange}
                >
                    <option value="" disabled>
                        Company size
                    </option>
                    <option value="1-10">1 to 10 employees</option>
                    <option value="11-50">11 to 50 employees</option>
                    <option value="51-200">51 to 200 employees</option>
                    <option value="201-1000">201 to 1 000 employees</option>
                    <option value="1000+">1 000+ employees</option>
                </select>
            </div>
            <textarea
                className={inputClass + " min-h-24 resize-y"}
                name="goal"
                placeholder="Which workflow eats the most time or money in your business? (optional)"
                value={formData.goal}
                onChange={handleChange}
            />
            <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full bg-primary text-white font-mono font-bold text-sm uppercase tracking-widest px-6 py-4 flex items-center justify-center gap-2 hover:bg-ink transition-colors disabled:opacity-50"
            >
                {status === "submitting" ? "Sending..." : "Book My 10-Minute Audit Call"}
                <ArrowRight className="w-5 h-5" />
            </button>
            {status === "error" && (
                <p className="text-red-700 text-sm text-center">
                    Something went wrong, please try again or email ai@aiautomations.co.za.
                </p>
            )}
            <p className="font-mono text-ink/40 text-[10px] uppercase tracking-[0.15em] text-center">
                10 minutes. No deck, no obligation. You leave with an audit one-pager either way.
            </p>
        </form>
    );
}
