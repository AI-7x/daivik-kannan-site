import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { seo, profile } from "@/content/site";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import "./globals.css";

/* ── Fonts (self-hosted at build time by next/font — no runtime request) ── */
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

/* ── SEO / Open Graph / Twitter — edit the source values in src/content/site.ts ── */
export const metadata: Metadata = {
  metadataBase: new URL(seo.siteUrl),
  title: seo.title,
  description: seo.description,
  keywords: [
    "Daivik Kannan",
    "project management",
    "Amazon apprentice",
    "fleet electrification",
    "founder",
    "DMT",
    "AI automation",
    "data analysis",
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
  themeColor: "#07080d",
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
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="font-sans antialiased">
        {/* Keyboard / screen-reader users can jump straight to content */}
        <a
          href="#main"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>

        {/* Subtle animated aurora/grid backdrop (disabled under reduced-motion) */}
        <AnimatedBackground />

        {children}
      </body>
    </html>
  );
}
