import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { FRZE_CONFIG } from "@/lib/frze-data";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  openGraph: openGraphFor("/terms"),
  title: "Terms of Service",
  description:
    "Terms of Service for Frze: eligibility, conduct rules for 1-on-1 advice sessions, the wallet and per-minute fees.",
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service for Frze">
      <p>
        These Terms of Service constitute a legally binding agreement between you and {FRZE_CONFIG.legalEntity}. By accessing or using the Frze mobile app or website, you agree to be bound by these Terms.
      </p>

      <h2>1. Eligibility</h2>
      <p>
        Frze requires users to be 18+ to book 1-on-1 advice sessions. You must be at least <strong>18 years of age</strong> to create an account or use Frze, whether as a caller or as a guide. Accounts found to belong to anyone under 18 are removed.
      </p>

      <h2>2. Account Registration &amp; Security</h2>
      <ul>
        <li>You agree to provide accurate, verifiable information including your valid mobile phone number.</li>
        <li>You are responsible for safeguarding your account credentials and all actions under your account.</li>
        <li>Accounts are strictly non-transferable and may not be sold or shared.</li>
      </ul>

      <h2>3. The Service &amp; Conduct Rules</h2>
      <p>
        Frze offers private 1-on-1 advice sessions by voice or video call about dating, breakups and relationships. A caller picks what they need help with, chooses a guide, sees the guide&apos;s focus and per-minute fee, and pays by the minute from an in-app wallet. Frze is <strong>not</strong> a dating, matchmaking, escort, or compensated companionship service. Frze enforces a strict zero-tolerance policy against abusive behavior, compensated dating, and objectionable content. The following apply to every caller and guide:
      </p>
      <ul>
        <li>
          <strong>No Compensated Dating or Paid Companionship:</strong> Offering, soliciting, or facilitating compensated dating, sugar-dating arrangements, gifts or financial support in exchange for romantic or sexual companionship is strictly prohibited.
        </li>
        <li>
          <strong>No Flirting or Romantic Companionship:</strong> Sessions are for advice. Guides and callers must not offer, request, or engage in flirting or romantic companionship.
        </li>
        <li>
          <strong>No Offline Meetups:</strong> Soliciting or arranging in-person meetups with another user is prohibited.
        </li>
        <li>
          <strong>No Contact Details or Payments Outside the App:</strong> Do not share or ask for phone numbers, social media handles, UPI IDs, or other personal contact details, and do not request or make payments outside Frze.
        </li>
        <li>No nudity or sexually explicit, lewd, pornographic, or obscene audio, video, or imagery.</li>
        <li>No harassment, threatening, stalking, bullying, hate speech, or illegal activities.</li>
        <li>No unauthorized call recording, broadcasting, or screenshotting without explicit consent.</li>
        <li>No spam, wallet manipulation, or impersonation.</li>
        <li>
          <strong>No Medical, Legal or Financial Advice:</strong> Guides share general perspective on dating, breakups and relationships and must not give medical, legal, or financial advice.
        </li>
      </ul>
      <p>
        Users can immediately <strong>Block</strong> or <strong>Report</strong> any participant during an active call or from a profile. Reported accounts are reviewed by our moderation team within <strong>24 hours</strong>, and violators face immediate account termination and device-level bans.
      </p>

      <h2>4. Wallet, Per-Minute Fees &amp; Billing</h2>
      <ul>
        <li>
          <strong>Wallet Balance:</strong> Money you add to your Frze wallet is a limited, non-transferable balance used to pay the per-minute fee for 1-on-1 advice sessions. Callers cannot transfer the balance to another account or redeem it for cash.
        </li>
        <li>
          <strong>Per-Minute Fees:</strong> Each guide&apos;s per-minute fee is shown before you call. No subscription. You pay only for the minutes a session actually runs.
        </li>
        <li>
          <strong>Wallet Top-Ups:</strong> In the Android app, wallet top-ups are processed through Google Play Billing. See the{" "}
          <Link href="/refund-policy" className="text-[var(--accent)] underline">Wallet &amp; Refund Policy</Link> for how billing errors and refunds are handled.
        </li>
        <li>
          <strong>Guide Payouts:</strong> Callers pay a guide&apos;s rate for every minute of a session; Frze keeps a platform fee. Earnings accrued by approved Frze guides are paid out to a verified bank account and are subject to KYC verification and applicable tax laws.
        </li>
      </ul>

      <h2>5. Disclaimer &amp; Governing Law</h2>
      <p>
        Frze connects independent callers and guides and does not provide licensed medical, psychiatric, legal, or financial advice. A session offers general perspective on dating, breakups and relationships and is not a substitute for advice from a qualified professional. These Terms are governed by the laws of the Republic of India, with exclusive jurisdiction in {FRZE_CONFIG.location}. See{" "}
        <Link href="/delete-account" className="text-[var(--accent)] underline">Account Deletion</Link> for account termination options.
      </p>
    </LegalLayout>
  );
}
