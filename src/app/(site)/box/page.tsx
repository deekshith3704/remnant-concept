import type { Metadata } from "next";
import RemnantBox from "@/components/RemnantBox";

export const metadata: Metadata = {
  title: "The Remnant Box · REMNANT",
  description: "All five scents in 5 ml minis for $32, with a blank card for your own memory.",
};

export default function BoxPage() {
  return (
    <div className="pt-16 md:pt-20">
      <RemnantBox />
    </div>
  );
}
