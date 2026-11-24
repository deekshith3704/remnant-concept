import type { ReactNode } from "react";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 12" className={`h-3 w-5 ${className}`} fill="none" aria-hidden="true">
      <path d="M0 6h18M13 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Primary button, styled like the REMNANT bottle label:
 * cream paper, an ember stripe on the left, typewriter type.
 * On hover the stripe floods the label and the arrow slides through.
 */
export function LabelButton({
  href,
  children,
  eyebrow = "No.01 — 05",
  accent = "var(--ember)",
  onClick,
}: {
  href?: string;
  children: ReactNode;
  eyebrow?: string;
  accent?: string;
  onClick?: () => void;
}) {
  const Tag = href ? "a" : "button";
  return (
    <Tag
      {...(href ? { href } : { type: "button" as const, onClick })}
      style={{ ["--accent" as string]: accent }}
      className="group relative inline-flex h-[3.75rem] shrink-0 cursor-pointer items-stretch overflow-hidden bg-paper text-ink shadow-[0_18px_40px_-18px_color-mix(in_srgb,var(--accent)_60%,transparent)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
    >
      {/* the label stripe → floods on hover */}
      <span className="absolute inset-y-0 left-0 w-[5px] bg-[var(--accent)] transition-[width] duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:w-full" />
      {/* faint paper fibre */}
      <span className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-multiply bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%221.2%22 numOctaves=%222%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')]" />

      <span className="relative flex flex-1 flex-col justify-center pl-7 pr-6 text-left">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ink/55 transition-colors duration-500 group-hover:text-ink/70">
          {eyebrow}
        </span>
        <span className="whitespace-nowrap font-mono text-[0.82rem] font-bold uppercase tracking-[0.18em]">
          {children}
        </span>
      </span>

      <span className="relative flex w-14 items-center justify-center overflow-hidden border-l border-ink/15">
        <Arrow className="transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-x-10" />
        <Arrow className="absolute -translate-x-10 transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-x-0" />
      </span>
    </Tag>
  );
}

/**
 * Secondary button, shaped like a cinema ticket stub:
 * notched at the perforation, the price torn off on the right.
 */
export function TicketButton({
  href,
  onClick,
  eyebrow = "Admit one",
  label = "Try all five",
  className = "",
}: {
  href?: string;
  onClick?: () => void;
  eyebrow?: string;
  label?: string;
  className?: string;
}) {
  // Notches cut at the perforation line (5rem from the right edge)
  const notch =
    "[--x:calc(100%-5rem)] [mask:radial-gradient(circle_9px_at_var(--x)_0,#0000_96%,#000)_top/100%_51%_no-repeat,radial-gradient(circle_9px_at_var(--x)_100%,#0000_96%,#000)_bottom/100%_51%_no-repeat]";
  const Tag = href ? "a" : "button";

  return (
    <Tag
      {...(href ? { href } : { type: "button" as const, onClick })}
      className={`group relative inline-flex h-[3.75rem] shrink-0 cursor-pointer items-stretch bg-[#3a2e24]/80 text-paper backdrop-blur-md transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#4a3a2c]/90 active:translate-y-0 active:scale-[0.98] ${notch} ${className}`}
    >
      <span className="flex flex-1 flex-col justify-center pl-6 pr-7 text-left">
        <span className="whitespace-nowrap font-mono text-[0.6rem] uppercase tracking-[0.3em] text-paper/60">
          {eyebrow}
        </span>
        <span className="whitespace-nowrap font-mono text-[0.82rem] font-bold uppercase tracking-[0.18em]">
          {label}
        </span>
      </span>
      {/* perforation */}
      <span className="my-3 border-l-2 border-dotted border-paper/45" />
      <span className="flex w-20 flex-col items-center justify-center leading-none">
        <span className="font-display text-2xl tracking-wide transition-colors duration-300 group-hover:text-ember-soft">
          $32
        </span>
        <span className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-paper/60">
          5 × 5 ml
        </span>
      </span>
    </Tag>
  );
}
