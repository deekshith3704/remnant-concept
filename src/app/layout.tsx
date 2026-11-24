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

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the real domain when the site goes live
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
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
