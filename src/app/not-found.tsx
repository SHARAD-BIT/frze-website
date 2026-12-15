import type { Metadata } from "next";
import React from "react";
import { ArrowLink, Button } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFoundPage() {
  return (
    <section className="wrap section">
      <div className="max-w-2xl">
        <h1 className="h-section">
          This page does not <em>exist</em>
        </h1>
        <p className="lead mt-5">The link may be out of date, or the address may have a typing mistake in it.</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Button href="/" variant="primary" size="lg">
            Go to the home page
          </Button>
          <ArrowLink href="/help">Go to Help</ArrowLink>
        </div>
      </div>
    </section>
  );
}
