// The four tap questions on the KeyTap lead form, and how the answers become a lead rating.
// Used by the form (to draw the questions) and by /api/keytap-lead (to check and rate the answers),
// so the two can never disagree. Rules agreed with Johan, 14 Dec 2026.

export type QualifyOption = { value: string; label: string; points: number };
export type QualifyQuestion = { key: QualifyKey; question: string; crmLabel: string; options: QualifyOption[] };
export type QualifyKey = "business" | "volume" | "role" | "timing";
export type QualifyAnswers = Record<QualifyKey, string>;

export const qualifyQuestions: QualifyQuestion[] = [
    {
        key: "business",
        question: "What do you run?",
        crmLabel: "business_type",
        options: [
            { value: "dealership", label: "Car dealership", points: 30 },
            { value: "workshop", label: "Workshop or service centre", points: 30 },
            { value: "fitment", label: "Fitment or tyre centre", points: 20 },
            { value: "other", label: "Something else", points: 0 },
        ],
    },
    {
        key: "volume",
        question: "How many cars do you sell or service a month?",
        crmLabel: "cars_per_month",
        options: [
            { value: "under30", label: "Under 30", points: 5 },
            { value: "30to100", label: "30 to 100", points: 15 },
            { value: "100to300", label: "100 to 300", points: 25 },
            { value: "over300", label: "Over 300", points: 30 },
        ],
    },
    {
        key: "role",
        question: "Your role?",
        crmLabel: "role",
        options: [
            { value: "owner", label: "Owner or dealer principal", points: 25 },
            { value: "manager", label: "Manager", points: 20 },
            { value: "admin", label: "Marketing or admin", points: 10 },
            { value: "other", label: "Other", points: 5 },
        ],
    },
    {
        key: "timing",
        question: "When would you want to start?",
        crmLabel: "start_timing",
        options: [
            { value: "month", label: "This month", points: 15 },
            { value: "quarter", label: "In the next three months", points: 10 },
            { value: "looking", label: "Just looking", points: 0 },
        ],
    },
];

export type LeadRating = { rating: "Hot" | "Warm" | "Cold"; score: number; labels: Record<QualifyKey, string> };

/** Null when any answer is missing or is not one of the options. */
export function rateLead(answers: Partial<Record<QualifyKey, unknown>>): LeadRating | null {
    let score = 0;
    const labels = {} as Record<QualifyKey, string>;
    for (const q of qualifyQuestions) {
        const option = q.options.find((o) => o.value === answers[q.key]);
        if (!option) return null;
        score += option.points;
        labels[q.key] = option.label;
    }
    const a = answers as QualifyAnswers;
    // Cold: outside the motor trade, or only looking.
    if (a.business === "other" || a.timing === "looking") return { rating: "Cold", score, labels };
    // Hot: a dealership or workshop, 30 cars or more, an owner or manager, starting within three months.
    const hot =
        (a.business === "dealership" || a.business === "workshop") &&
        a.volume !== "under30" &&
        (a.role === "owner" || a.role === "manager");
    return { rating: hot ? "Hot" : "Warm", score, labels };
}
