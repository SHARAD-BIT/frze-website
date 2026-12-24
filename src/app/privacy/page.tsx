import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { FRZE_CONFIG } from "@/lib/frze-data";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  openGraph: openGraphFor("/privacy"),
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
          <strong>Account &amp; Google Sign-In Data:</strong> The app uses Google Sign-In for account authentication. We collect your name, email address, and profile photo from your Google account, along with any display name, age/date of birth (to confirm you are 18 or older), and bio you provide in your profile.
        </li>
        <li>
          <strong>Location Data:</strong> Approximate and, where permitted, precise location data (<code>ACCESS_COARSE_LOCATION</code> and <code>ACCESS_FINE_LOCATION</code>), collected only with your permission to fill in your state and district.
        </li>
        <li>
          <strong>User-Generated Content:</strong> Chat messages and chat photos, profile photos, voice and video intros, and 24-hour tips/statuses that you create or share in the app. This content is stored on our servers and may be reviewed for safety and Community Guidelines enforcement.
        </li>
        <li>
          <strong>Real-Time Communications &amp; Telemetry:</strong> Real-time voice and video call streams are relayed via secured media relay nodes. <strong>We do NOT record or store the contents of your live voice or video calls.</strong> We collect ephemeral session metadata including call duration, timestamps, connection quality diagnostics, and completion status.
        </li>
        <li>
          <strong>Device, Diagnostics &amp; Analytics Data:</strong> Device model, OS version, unique device identifier, Android Advertising ID, IP address, network carrier, app usage events, and crash logs.
        </li>
        <li>
          <strong>Financial &amp; Transaction Logs:</strong> Wallet top-up records, wallet balance history, and guide payout withdrawal records. Sensitive card and banking data for wallet top-ups are processed through Google Play Billing.
        </li>
      </ul>

      <h2>2. Device Permissions &amp; Foreground Services</h2>
      <ul>
        <li>
          <strong>Microphone:</strong> Used during user-initiated voice and video calls and when you choose to record a voice or video intro; deactivated immediately when not in use.
        </li>
        <li>
          <strong>Camera:</strong> Used during user-initiated 1-on-1 video calls, profile or chat photo uploads, and video intro recordings. Live call video streams are never archived.
        </li>
        <li>
          <strong>Location:</strong> Requested only with your permission (<code>ACCESS_COARSE_LOCATION</code> and <code>ACCESS_FINE_LOCATION</code>) to populate your state and district. You can disable location access at any time in your Android device settings.
        </li>
        <li>
          <strong>Foreground Services (Android 14+):</strong> Runs a persistent notification strictly while a live call is active so call audio stays connected cleanly.
        </li>
        <li>
          <strong>Notifications &amp; Bluetooth:</strong> Used for incoming call alerts and wireless headset audio routing.
        </li>
      </ul>

      <h2>3. Third-Party Services &amp; SDKs</h2>
      <ul>
        <li><strong>Agora.io:</strong> Real-time encrypted SRTP/DTLS audio &amp; video relay.</li>
        <li><strong>Google (Google Sign-In &amp; Firebase):</strong> Google Sign-In for authentication, Firebase Analytics for app usage events, Firebase Cloud Messaging (FCM) for notifications, and Firebase Crashlytics for crash diagnostics.</li>
        <li><strong>Meta (Facebook) App Events:</strong> Receives app usage events and your device&apos;s advertising ID for app analytics and ad measurement.</li>
        <li><strong>Google Play Billing:</strong> Payment processing for wallet top-ups in the Android app.</li>
      </ul>
      <p>
        <strong>Data Sharing &amp; Advertising Choice:</strong> Frze does not sell, rent, lease, or trade your personal data to data brokers. Except for app events and the device advertising ID sent to Meta App Events as described above, and the website cookie data described below (only if you accept it), we do not share personal data with third-party advertisers. You can reset or limit use of your Android Advertising ID at any time in your device&apos;s privacy settings.
      </p>

      <p>
        <strong>Website cookies (frzeapp.in):</strong> If you accept the cookie banner on our website, Meta (Meta Pixel) and Google (Google Analytics) set cookies and receive the pages you view, whether you tap the Google Play link or send a form, and the ad campaign that brought you to the site. We use this to measure our advertising and see how the site is used. These cookies are not set unless you accept, and you can change your choice at any time with &ldquo;Cookie settings&rdquo; at the bottom of any page. The Google Play link on our website also carries the campaign name, so the app can tell which ad led to an install; the ad click ID is included only if you accepted.
      </p>

      <h2>4. Data Security, Encryption &amp; Retention</h2>
      <ul>
        <li><strong>Encryption in Transit &amp; at Rest:</strong> All API traffic uses HTTPS / TLS 1.3 encryption in transit, live Agora streams use SRTP/DTLS encryption, and stored account databases use AES-256 encryption at rest.</li>
        <li><strong>Retention Schedule:</strong> Account data and user-generated content are retained while your account remains active (and 24-hour tips/statuses expire from public display after 24 hours, subject to safety/moderation records). Upon deletion, personal profile records, email addresses, profile photos, user-generated content, and active tokens are permanently purged within 30 days, except statutory GST/tax invoices retained as required by Indian law or records required for safety and legal compliance.</li>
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
        </a>{" "}
        or{" "}
        <a href={FRZE_CONFIG.supportPhone2Href} className="text-[var(--accent)] underline">
          {FRZE_CONFIG.supportPhone2}
        </a>. {FRZE_CONFIG.legalEntity} is based in {FRZE_CONFIG.location}.
      </p>
    </LegalLayout>
  );
}
