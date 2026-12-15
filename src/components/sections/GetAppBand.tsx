import React from "react";
import { ArrowLink, StoreButton } from "@/components/ui/Primitives";

/** Closing band used at the bottom of pages. Navy, one heading, one action. */
export function GetAppBand({
  title = (
    <>
      Get Frze on <em>Android</em>
    </>
  ),
  lead = "Pick what you need help with, choose a guide, and call by voice or video. No subscription: you pay only for the minutes a session actually runs.",
  secondary = { href: "/how-it-works", label: "See how a session works" },
}: {
  title?: React.ReactNode;
  lead?: string;
  secondary?: { href: string; label: string } | null;
}) {
  return (
    <section className="on-night border-b border-[var(--night-line)]">
      <div className="wrap section grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="h-section">{title}</h2>
          <p className="lead mt-5 max-w-xl">{lead}</p>
        </div>
        <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end">
          <StoreButton variant="light" className="text-white" />
          {secondary && <ArrowLink href={secondary.href}>{secondary.label}</ArrowLink>}
        </div>
      </div>
    </section>
  );
}
