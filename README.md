# REMNANT — *Wear what you remember.*

A concept fragrance brand and its website, designed and built as a portfolio project.
REMNANT is not a real store: no orders are placed and nothing is charged.

Five fragrances, each one a bottled memory — **Bonfire Coast**, **Summer Storm**, **Old Cinema**,
**Paper Letters** and **Midnight Pool** — told as a dark, cinematic scroll story.

## What's inside

- **Home** — a match-strike hero with a typed tagline, a 13-second brand film made in code
  (HyperFrames + GSAP) with its own score, a three-question "Find your memory" quiz, and chapter cards.
- **The Memories** — a pinned stage where each scroll gesture develops the next memory like film:
  the bottle standing in its scene, a film-burn transition in the scent's colour.
- **Shop** — the collection on a film strip; hovering a frame brings its memory back behind the bottle.
- **The Remnant Box** — a discovery set whose lid lifts on scroll, with a writable memory card.
- **Our Story** — a shoebox of keepsakes and a manifesto that lights up word by word.
- **Bag & checkout** — a saved bag with quantities, a slide-in drawer and a validated checkout form.

## Built with

Next.js (App Router) · TypeScript · Tailwind CSS · GSAP + ScrollTrigger + Observer · Lenis ·
HyperFrames (brand film) · FFmpeg (video prep and sound). Scene images were generated with AI;
videos were animated from them and cleaned up for the web.

## Run it locally

```bash
npm install
npm run dev        # development, at http://localhost:3000
npm run build && npm run start   # the fast production version
```

## Make it yours

Your name, portfolio link, email and social profiles live in one file:
[`src/data/site.ts`](src/data/site.ts). The scents, prices and copy live in
[`src/data/scents.ts`](src/data/scents.ts).
