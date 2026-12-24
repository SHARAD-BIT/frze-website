import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import React from "react";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { FRZE_CONFIG } from "@/lib/frze-data";

export const metadata: Metadata = {
  alternates: { canonical: "/refund-policy" },
  openGraph: openGraphFor("/refund-policy"),
  title: "Wallet & Refund Policy",
  description: "How wallet top-ups, per-minute fees, billing errors and refunds are handled on Frze.",
};

export default function RefundPolicyPage() {
  return (
    <LegalLayout title="Wallet &amp; Refund Policy">
      <p>
        This policy covers wallet top-ups, wallet usage, and payment disputes on Frze.
      </p>

      <h2>1. Wallet Top-Ups</h2>
      <p>
        When you add money to your Frze wallet, it is credited immediately to your call balance and is used to pay the per-minute fee for 1-on-1 advice sessions. No subscription. You pay only for the minutes a session actually runs. Because the balance is delivered instantly, top-ups are generally final and non-refundable once credited, except where applicable law requires otherwise.
      </p>

      <h2>2. Billing Errors &amp; Google Play Refunds</h2>
      <ul>
        <li>
          <strong>Payment Method:</strong> In the Android app, wallet top-ups are processed through Google Play Billing.
        </li>
        <li>
          <strong>Billing Errors:</strong> If a payment was debited from your bank or UPI account due to a network error without the amount being credited to your wallet, please contact{" "}
          <a href={`mailto:${FRZE_CONFIG.supportEmail}`} className="text-[var(--accent)] underline">
            {FRZE_CONFIG.supportEmail}
          </a>{" "}
          with your transaction reference ID within 7 days for reconciliation or reversal.
        </li>
        <li>
          <strong>Google Play Refunds:</strong> For Google Play-billed orders, you may also request review under Google Play&apos;s refund rules.
        </li>
      </ul>

      <h2>3. No Off-Platform Payments</h2>
      <p>
        Frze is not responsible for and cannot refund any money sent to any caller or guide outside official Frze payment channels (such as direct UPI, bank transfers, or external wallets). Paying or asking for payment outside the app is prohibited. Always keep all transactions inside Frze.
      </p>
    </LegalLayout>
  );
}
