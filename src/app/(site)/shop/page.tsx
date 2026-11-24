import type { Metadata } from "next";
import Shop from "@/components/Shop";

export const metadata: Metadata = {
  title: "Shop · REMNANT",
  description: "Five Eau de Parfum memories, 50 ml for $68 or 100 ml for $98.",
};

export default function ShopPage() {
  return (
    <div className="pt-16 md:pt-20">
      <Shop />
    </div>
  );
}
