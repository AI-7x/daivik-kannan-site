import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader, JetBrains_Mono } from "next/font/google";
import { seo, profile } from "@/content/site";
import RevealController from "@/components/ui/RevealController";
import ScrollProgress from "@/components/ui/ScrollProgress";
import "./globals.css";

/* ── Fonts (self-hosted at build time by next/font — no runtime request) ── */
const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const serif = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
  weight: ["400", "500"],
  display: "swap",
  // Newsreader has no metric overrides for the italic combo; opt out of the
  // auto-generated fallback to silence the build warning (used only for a few
  // small accent words, so the CLS impact is negligible).
  adjustFontFallback: false,
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

/* ── SEO / Open Graph / Twitter — edit the source values in src/content/site.ts ── */
export const metadata: Metadata = {
  metadataBase: new URL(seo.siteUrl),
  title: seo.title,
  description: seo.description,
  keywords: [
    "Daivik Kannan",
    "AI Product Engineer",
    "full-stack engineer",
    "Next.js",
    "TypeScript",
    "AI agents",
    "founder",
    "Really Good Culture",
    "Amazon",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    url: seo.siteUrl,
    title: seo.title,
    description: seo.description,
    siteName: profile.name,
    images: [{ url: seo.ogImage, width: 1200, height: 630, alt: profile.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: seo.siteUrl },
};

export const viewport: Viewport = {
  themeColor: "#0c0d10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <head>
        {/* No-JS fallback: if the reveal observer never runs, show everything */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans">
        {/* Keyboard / screen-reader users can jump straight to content */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
        >
          Skip to content
        </a>

        {/* Fixed top scroll-progress bar */}
        <ScrollProgress />

        {children}

        {/* Adds [data-shown] to [data-reveal] elements as they enter view */}
        <RevealController />
      </body>
    </html>
  );
}
