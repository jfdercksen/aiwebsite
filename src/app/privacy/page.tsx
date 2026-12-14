import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "How Ai Dynamic Advisory and its Vibe app collect, use and protect your information.",
    alternates: { canonical: "/privacy" },
};

const CONTACT = "johan@aiautomations.co.za";

export default function PrivacyPage() {
    return (
        <LegalPage
            eyebrow="Legal"
            title="Privacy Policy"
            updated="24 October 2026"
            sections={[
                {
                    title: "Who we are",
                    body: (
                        <p>
                            Ai Dynamic Advisory (AiDa) is a South African company at 128 Oxford Street, Ferndale,
                            Randburg, Gauteng, 2194. This policy covers this website (aiautomations.co.za) and Vibe,
                            our content automation app. Questions go to{" "}
                            <a href={`mailto:${CONTACT}`}>{CONTACT}</a>. We process personal information in line
                            with the Protection of Personal Information Act (POPIA).
                        </p>
                    ),
                },
                {
                    title: "This website",
                    body: (
                        <p>
                            When you fill in a form on this site we receive what you type: your name, email
                            address, phone number, company name and the answers you give about your business.
                            We use it only to reply to you and to prepare for a call you asked for. The site uses
                            Google Analytics and the Meta pixel to count visits and to measure how our adverts
                            perform. These set cookies and share page-visit information with Google and Meta. We
                            do not sell your details. Our hosting provider keeps standard server
                            logs (such as IP address and pages requested) for security and reliability.
                        </p>
                    ),
                },
                {
                    title: "The Vibe app and Google data",
                    body: (
                        <>
                            <p>
                                Vibe can publish videos to a YouTube channel. To do this, the owner of that channel
                                signs in with Google and grants Vibe access. Vibe asks for two YouTube permissions:
                            </p>
                            <ul>
                                <li>upload videos to the connected channel;</li>
                                <li>manage those videos, such as setting titles, descriptions, thumbnails and playlists, and reading the channel&apos;s own video details.</li>
                            </ul>
                            <p>
                                We use this access only to upload and manage videos on the connected channel, on the
                                channel owner&apos;s instruction. We do not use Google user data for advertising, we do
                                not sell it, and we do not share it with anyone else. Access tokens are kept on
                                servers that AiDa runs itself, with access limited to AiDa staff, and no person reads
                                your Google data unless you ask us to for support or the law requires it.
                            </p>
                            <p>
                                Vibe&apos;s use and transfer of information received from Google APIs adheres to the{" "}
                                <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
                                    Google API Services User Data Policy
                                </a>
                                , including the Limited Use requirements.
                            </p>
                            <p>
                                Vibe uses YouTube API Services. By connecting a channel you also agree to the{" "}
                                <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube Terms of Service</a>
                                , and Google&apos;s handling of your data is covered by the{" "}
                                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.
                            </p>
                        </>
                    ),
                },
                {
                    title: "Revoking access",
                    body: (
                        <p>
                            You can remove Vibe&apos;s access at any time at{" "}
                            <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">
                                myaccount.google.com/permissions
                            </a>{" "}
                            (Google Account, Security, Third-party apps and services). Once access is removed, Vibe
                            can no longer upload to your channel.
                        </p>
                    ),
                },
                {
                    title: "Keeping and deleting data",
                    body: (
                        <p>
                            We keep form submissions while we are in contact with you, and Google tokens only while
                            your channel is connected. To have your data deleted, email{" "}
                            <a href={`mailto:${CONTACT}`}>{CONTACT}</a> and we will delete it, including any stored
                            Google tokens, within 30 days.
                        </p>
                    ),
                },
                {
                    title: "Your rights",
                    body: (
                        <p>
                            Under POPIA you may ask what information we hold about you, ask us to correct or delete
                            it, or object to how we use it. Contact us at{" "}
                            <a href={`mailto:${CONTACT}`}>{CONTACT}</a>. You may also complain to the Information
                            Regulator of South Africa.
                        </p>
                    ),
                },
                {
                    title: "Changes",
                    body: (
                        <p>
                            If this policy changes we will update this page and the date at the top.
                        </p>
                    ),
                },
            ]}
        />
    );
}
