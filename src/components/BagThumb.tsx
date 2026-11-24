import { scents } from "@/data/scents";
import type { BagLine } from "@/lib/bag";

/** A small picture for a bag line: the bottle, or the box with its five stripes. */
export default function BagThumb({ line, className = "" }: { line: BagLine; className?: string }) {
  const s = scents.find((x) => x.no === line.no);
  return (
    <div
      className={`relative grid shrink-0 place-items-center overflow-hidden bg-black/50 ${className}`}
      style={{ ["--accent" as string]: s?.accent ?? "var(--ember)" }}
    >
      {s ? (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,color-mix(in_srgb,var(--accent)_30%,transparent),transparent_70%)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.bottle} alt="" className="relative h-[82%] w-auto" />
        </>
      ) : (
        // the Remnant Box: matte black with the five scent stripes
        <div className="flex h-[70%] w-[78%] items-end justify-between bg-[#0d0b09] p-[8%] shadow-[inset_0_0_0_1px_rgba(237,230,218,0.08)]">
          {scents.map((x) => (
            <span key={x.no} className="h-[70%] w-[12%]" style={{ background: x.accent }} />
          ))}
        </div>
      )}
    </div>
  );
}
