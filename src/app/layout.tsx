import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FRZE_CONFIG } from "@/lib/frze-data";
import { OG_BASE } from "@/lib/seo";
import { Tracking } from "@/components/tracking/Tracking";

// Poppins is the app's own typeface; Fraunces is used for headlines only.
const poppins = localFont({
  src: [
    { path: "./fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/poppins-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/fraunces-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

// The rupee sign is in a separate file for both typefaces. These load only where a ₹ is shown.
const poppinsRupee = localFont({
  src: [
    { path: "./fonts/poppins-ext-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-ext-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-ext-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-ext-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/poppins-ext-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-poppins-rupee",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});
const frauncesRupee = localFont({
  src: [
    { path: "./fonts/fraunces-ext.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/fraunces-ext-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-fraunces-rupee",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

export const metadata: Metadata = {
  title: {
    default: `Frze App — ${FRZE_CONFIG.tagline} | 1-on-1 relationship advice sessions`,
    template: "%s | Frze",
  },
  description: FRZE_CONFIG.description,
  metadataBase: new URL(FRZE_CONFIG.siteUrl),
  applicationName: "Frze",
  // No og:url here: it would be inherited by pages that don't set their own (e.g. not-found).
  openGraph: OG_BASE,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" className={`${poppins.variable} ${poppinsRupee.variable} ${fraunces.variable} ${frauncesRupee.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Tracking />
        </ThemeProvider>
      </body>
    </html>
  );
}
