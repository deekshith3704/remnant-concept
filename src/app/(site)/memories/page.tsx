import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import Memories from "@/components/Memories";

export const metadata: Metadata = {
  title: "The Memories · REMNANT",
  description: "Five nights, bottled. Walk through Bonfire Coast, Summer Storm, Old Cinema, Paper Letters and Midnight Pool.",
};

export default function MemoriesPage() {
  return (
    <>
      <PageIntro
        eyebrow="The memories · No.01–05"
        title={
          <>
            Five nights, <span className="font-serif normal-case italic text-ember-soft">bottled.</span>
          </>
        }
        line="Scroll slowly. Each memory develops in front of you, the way it comes back when you smell it."
        cue="Scroll to begin"
      />
      <Memories />
    </>
  );
}
