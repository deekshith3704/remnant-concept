import type { ReactNode } from "react";

/** The opening screen of an inner page: eyebrow, big title, one line, and a cue to scroll. */
export default function PageIntro({
  eyebrow,
  title,
  line,
  cue,
}: {
  eyebrow: string;
  title: ReactNode;
  line: string;
  cue?: string;
}) {
  return (
    <section className="relative flex min-h-[78svh] flex-col justify-end overflow-hidden bg-ink px-5 pb-14 pt-32 md:px-10 md:pb-20 lg:px-16">
      <div className="pointer-events-none absolute right-[-10%] top-[-10%] h-[80vmin] w-[80vmin] rounded-full bg-[radial-gradient(circle,rgba(232,98,44,0.12),transparent_65%)]" />
      <p className="relative flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-paper/70">
        <span className="h-px w-10 bg-ember" />
        {eyebrow}
      </p>
      <h1 className="relative mt-5 max-w-[16ch] font-display uppercase leading-[0.88] text-paper text-[clamp(3.4rem,10vw,9.5rem)]">
        {title}
      </h1>
      <div className="relative mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <p className="max-w-md text-[1rem] leading-relaxed text-paper/65">{line}</p>
        {cue && (
          <p className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-paper/55">
            <span className="relative block h-10 w-px overflow-hidden bg-paper/15">
              <span className="cue-line absolute inset-0 bg-ember" />
            </span>
            {cue}
          </p>
        )}
      </div>
    </section>
  );
}
