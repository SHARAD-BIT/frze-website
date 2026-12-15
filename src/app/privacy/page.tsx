import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { FRZE_CONFIG } from "@/lib/frze-data";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy",
  description:
    "How Frze handles personal data in the Android app for 1-on-1 advice sessions and on this website.",
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy for Frze">
      <p>
        Frze is an Android app, operated by {FRZE_CONFIG.legalEntity}, for private 1-on-1 advice sessions by voice or video call about dating, breakups and relationships. This policy explains what personal data we handle in the app and on this website, why we handle it, and the choices you have. Frze is committed to protecting your privacy and providing transparent, industry-standard data safeguards across our Android application and web services.
      </p>

      <h2>1. Information We Collect</h2>
      <ul>
        <li>
          <strong>Account &amp; Authentication Data:</strong> Mobile phone number (required for secure OTP verification), user-defined display name, optional profile picture, age/date of birth (to confirm you are 18 or older), and bio.
        </li>
        <li>
          <strong>Real-Time Communications &amp; Telemetry:</strong> Real-time voice and video call streams are relayed via secured media relay nodes. <strong>We do NOT record, monitor, or store the contents of your live voice or video calls.</strong> We collect ephemeral session metadata including call duration, timestamps, connection quality diagnostics, and completion status.
        </li>
        <li>
          <strong>Device &amp; Diagnostics Data:</strong> Device model, OS version, unique device identifier, IP address, network carrier, and anonymized crash logs.
        </li>
        <li>
          <strong>Financial &amp; Transaction Logs:</strong> Wallet top-up records, wallet balance history, and guide payout withdrawal records. Sensitive card and banking data for wallet top-ups are processed through Google Play Billing.
        </li>
      </ul>

      <h2>2. Device Permissions &amp; Foreground Services</h2>
      <ul>
        <li>
          <strong>Microphone:</strong> Engaged strictly during user-initiated voice and video calls; deactivated immediately upon call termination.
        </li>
        <li>
          <strong>Camera:</strong> Used strictly during user-initiated 1-on-1 video calls or profile avatar uploads. Video frames are never archived.
        </li>
        <li>
          <strong>Foreground Services (Android 14+):</strong> Runs a persistent notification strictly while a live call is active so call audio stays connected cleanly.
        </li>
        <li>
          <strong>Notifications &amp; Bluetooth:</strong> Used for incoming call alerts and wireless headset audio routing.
        </li>
      </ul>

      <h2>3. Third-Party Sub-Processors &amp; SDKs</h2>
      <ul>
        <li><strong>Agora.io:</strong> Real-time encrypted SRTP/DTLS audio &amp; video relay.</li>
        <li><strong>Google Firebase:</strong> Phone Auth OTP, Firebase Cloud Messaging (FCM), and Crashlytics.</li>
        <li><strong>Google Play Billing:</strong> Payment processing for wallet top-ups in the Android app.</li>
      </ul>
      <p>
        <strong>Non-Sale Commitment:</strong> Frze does not sell, rent, lease, or trade personal data to data brokers or third-party advertisers.
      </p>

      <h2>4. Data Security, Encryption &amp; Retention</h2>
      <ul>
        <li><strong>Encryption in Transit &amp; at Rest:</strong> All API traffic uses HTTPS / TLS 1.3 encryption in transit, live Agora streams use SRTP/DTLS encryption, and stored account databases use AES-256 encryption at rest.</li>
        <li><strong>Retention Schedule:</strong> Account data is retained only while your account remains active. Upon deletion, personal profile records, mobile numbers, avatars, and active tokens are permanently purged within 30 days, except statutory GST/tax invoices retained as required by Indian law.</li>
      </ul>

      <h2>5. Age Eligibility</h2>
      <p>
        Frze requires users to be 18+ to book 1-on-1 advice sessions. You must be 18 or older to create an account, and we do not knowingly collect personal data from anyone under 18. If we identify an account registered by a minor, the account and its data are removed immediately. Report concerns to{" "}
        <a href={`mailto:${FRZE_CONFIG.supportEmail}`} className="text-[var(--accent)] underline">
          {FRZE_CONFIG.supportEmail}
        </a>.
      </p>

      <h2>6. Account &amp; Data Deletion</h2>
      <p>
        Users may delete their account inside the app via <strong>Profile &gt; Settings &gt; Account &gt; Delete Account</strong>, or online at{" "}
        <Link href="/delete-account" className="text-[var(--accent)] underline">
          /delete-account
        </Link>.
      </p>

      <h2>7. Your Rights &amp; Grievance Redressal</h2>
      <p>
        You may request access to, correction of, or erasure of your personal data at any time by contacting our Grievance &amp; Data Protection Team at{" "}
        <a href={`mailto:${FRZE_CONFIG.supportEmail}`} className="text-[var(--accent)] underline">
          {FRZE_CONFIG.supportEmail}
        </a>{" "}
        or{" "}
        <a href={FRZE_CONFIG.supportPhoneHref} className="text-[var(--accent)] underline">
          {FRZE_CONFIG.supportPhone}
        </a>. {FRZE_CONFIG.legalEntity} is based in {FRZE_CONFIG.location}.
      </p>
    </LegalLayout>
  );
}
