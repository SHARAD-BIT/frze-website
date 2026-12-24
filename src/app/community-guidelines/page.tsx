import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import React from "react";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { FRZE_CONFIG } from "@/lib/frze-data";

export const metadata: Metadata = {
  alternates: { canonical: "/community-guidelines" },
  openGraph: openGraphFor("/community-guidelines"),
  title: "Community Guidelines",
  description:
    "Frze Community Guidelines: the rules callers and guides follow for safe, respectful 1-on-1 advice sessions.",
};

export default function CommunityGuidelinesPage() {
  return (
    <LegalLayout title="Frze Community Guidelines">
      <p>
        Frze is for honest relationship guidance and perspective: private 1-on-1 advice sessions about dating, breakups and relationships. These guidelines apply to every caller and guide, across every voice call, video call, and chat, so that sessions stay respectful, authentic, and safe.
      </p>

      <h2>Zero-Tolerance Policy</h2>
      <p>
        Any caller or guide who participates in harassment, sexually explicit conduct, nudity, hate speech, extortion, or illegal behavior faces immediate account termination and permanent device-level bans.
      </p>

      <h2>Core Platform Rules</h2>
      <ol>
        <li><strong>Age Eligibility:</strong> Frze requires users to be 18+ to book 1-on-1 advice sessions. Accounts found to belong to minors are removed immediately.</li>
        <li><strong>Advice, Not Dating or Companionship:</strong> Frze is not a dating, matchmaking, escort, or compensated companionship service. Flirting, romantic companionship, sugar arrangements, and escorting are strictly prohibited.</li>
        <li><strong>No Offline Meetups:</strong> Soliciting or arranging in-person meetups is strictly prohibited.</li>
        <li><strong>No Sexually Explicit or Lewd Content:</strong> Nudity, sexual solicitation, and explicit content are prohibited.</li>
        <li><strong>Zero Harassment or Bullying:</strong> Treat every caller and guide with dignity; unwanted persistent calling after being stopped is banned.</li>
        <li><strong>Privacy &amp; Anti-Recording:</strong> Do not screenshot, screen-record, or capture private calls without explicit legal consent.</li>
        <li><strong>Keep Contact &amp; Payments Inside the App:</strong> Never share UPI IDs, phone numbers, or other personal contact details, and never solicit or make off-platform payments.</li>
        <li><strong>No Medical, Legal or Financial Advice:</strong> Guides share general perspective on dating, breakups and relationships and must not give medical, legal, or financial advice.</li>
      </ol>

      <h2>Blocking, Reporting &amp; 24-Hour Review</h2>
      <p>
        Tap <strong>Block</strong> or <strong>Report</strong> on any active call screen or profile. Our moderation team reviews all flagged reports within 24 hours. Urgent escalations can be emailed to{" "}
        <a href={`mailto:${FRZE_CONFIG.supportEmail}`} className="text-[var(--accent)] underline">
          {FRZE_CONFIG.supportEmail}
        </a>.
      </p>
    </LegalLayout>
  );
}
