import type { Metadata } from "next";
import Link from "next/link";
import Checkout from "@/components/Checkout";

export const metadata: Metadata = {
  title: "Checkout · REMNANT",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <header className="flex items-center justify-between border-b border-paper/10 px-5 py-5 md:px-10 lg:px-16">
        <Link href="/" className="group flex min-h-11 items-center gap-3" aria-label="REMNANT home">
          <span className="h-5 w-[3px] bg-ember transition-all duration-300 group-hover:h-7" />
          <span className="font-mono text-[0.95rem] font-bold tracking-[0.34em] text-paper">REMNANT</span>
        </Link>
        <Link
          href="/shop"
          className="flex h-11 items-center font-mono text-[0.72rem] uppercase tracking-[0.22em] text-paper/60 transition-colors hover:text-paper"
        >
          ← Back<span className="hidden sm:inline">&nbsp;to the memories</span>
        </Link>
      </header>
      <main id="main">
        <Checkout />
      </main>
    </>
  );
}
