import type { Metadata, Viewport } from "next";
import { Anton, Courier_Prime, Instrument_Serif, Inter } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import BagDrawer from "@/components/BagDrawer";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});
const courier = Courier_Prime({ variable: "--font-courier", weight: ["400", "700"], subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const description =
  "Five fragrances, each one a memory rebuilt note by note: Bonfire Coast, Summer Storm, Old Cinema, Paper Letters and Midnight Pool.";

/**
 * The site's public address, used for share previews. In order of preference:
 * NEXT_PUBLIC_SITE_URL (a custom domain), Vercel's production URL, then localhost.
 * A malformed value never breaks the build; it just falls through.
 */
function siteUrl(): URL {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`,
  ];
  for (const raw of candidates) {
    const clean = raw?.replace(/^﻿/, "").trim();
    if (!clean) continue;
    try {
      return new URL(clean);
    } catch {
      /* try the next one */
    }
  }
  return new URL("http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: "REMNANT · Wear what you remember",
  description,
  openGraph: {
    title: "REMNANT · Wear what you remember",
    description,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b0907",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${instrument.variable} ${courier.variable} ${inter.variable} antialiased`}
    >
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[70] -translate-y-24 bg-paper px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll />
        {children}
        <BagDrawer />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
