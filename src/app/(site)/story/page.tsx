import type { Metadata } from "next";
import Story from "@/components/Story";

export const metadata: Metadata = {
  title: "Our Story · REMNANT",
  description: "It started with a shoebox of keepsakes, and one question: what if a fragrance could do what that box does?",
};

export default function StoryPage() {
  return (
    <div className="pt-16 md:pt-20">
      <Story />
    </div>
  );
}
