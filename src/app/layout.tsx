import type { Metadata } from "next";
import { Fraunces, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FRZE_CONFIG } from "@/lib/frze-data";

// Poppins is the app's own typeface; Fraunces is used for headlines only.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: {
    default: `Frze — ${FRZE_CONFIG.tagline} | 1-on-1 relationship advice sessions`,
    template: "%s | Frze",
  },
  description: FRZE_CONFIG.description,
  metadataBase: new URL(FRZE_CONFIG.siteUrl),
  applicationName: "Frze",
  openGraph: {
    siteName: "Frze",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" className={`${poppins.variable} ${fraunces.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
