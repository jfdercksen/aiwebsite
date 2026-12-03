import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
    title: "Terms of Service",
    description: "Terms for using the Ai Dynamic Advisory website and the Vibe app.",
    alternates: { canonical: "/terms" },
};

const CONTACT = "johan@aiautomations.co.za";

export default function TermsPage() {
    return (
        <LegalPage
            eyebrow="Legal"
            title="Terms of Service"
            updated="24 October 2026"
            sections={[
                {
                    title: "About these terms",
                    body: (
                        <p>
                            These terms apply to this website and to Vibe, the content automation app run by
                            Ai Dynamic Advisory (AiDa), South Africa. By using either you agree to them. Client
                            engagements are governed by their own signed agreement, which takes precedence.
                        </p>
                    ),
                },
                {
                    title: "Using Vibe",
                    body: (
                        <>
                            <p>
                                Vibe publishes content to accounts you connect, such as a YouTube channel. You must
                                own or be authorised to manage any account you connect, and you are responsible for
                                the content published on your instruction.
                            </p>
                            <p>
                                Vibe uses YouTube API Services. When you connect a YouTube channel you also agree to
                                the{" "}
                                <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube Terms of Service</a>.
                            </p>
                        </>
                    ),
                },
                {
                    title: "Your data",
                    body: (
                        <p>
                            How we handle personal information and Google user data is set out in our{" "}
                            <Link href="/privacy">Privacy Policy</Link>.
                        </p>
                    ),
                },
                {
                    title: "No warranty",
                    body: (
                        <p>
                            The website and Vibe are provided as is. We work to keep them available and accurate
                            but do not guarantee uninterrupted service. To the extent the law allows, AiDa is not
                            liable for indirect or consequential loss arising from their use.
                        </p>
                    ),
                },
                {
                    title: "Law and contact",
                    body: (
                        <p>
                            These terms are governed by the laws of South Africa. Questions go to{" "}
                            <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
                        </p>
                    ),
                },
            ]}
        />
    );
}
