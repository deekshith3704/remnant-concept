export type Scent = {
  no: string;
  slug: string;
  name: [string, string];
  quote: string;
  memory: string;
  notes: { top: string; heart: string; base: string };
  mood: string;
  accent: string; // label stripe colour
  bottle: string;
  video: string;
  videoSmall: string;
  poster: string;
  /** Where the bottle stands, in % of the 16:9 scene frame */
  stand: { x: number; bottom: number; height: number };
  /** How the scene light falls on the bottle (CSS filter) */
  light: string;
  /** Horizontal focus of the scene on phones (% of the frame to centre) */
  mobileFocus: string;
};

export const scents: Scent[] = [
  {
    no: "01",
    slug: "bonfire",
    name: ["Bonfire", "Coast"],
    quote: "The fire was dying. Nobody wanted to go home.",
    memory:
      "The last hour of a beach night. Wet sand, sparks drifting up, a hoodie that smells like smoke for a week after.",
    notes: { top: "Sea salt, pink pepper", heart: "Driftwood, birch smoke", base: "Amber, ambergris" },
    mood: "Warm · Nostalgic · A little wild",
    accent: "#e8622c",
    bottle: "/media/bottle-01-bonfire.webp",
    video: "/media/scene-01.mp4",
    videoSmall: "/media/scene-01-720.mp4",
    poster: "/media/scene-01-poster.webp",
    stand: { x: 54, bottom: 9.5, height: 46 },
    light:
      "brightness(0.74) contrast(1.1) sepia(0.18) saturate(1.1) drop-shadow(14px 0 28px rgba(255,120,40,0.35)) drop-shadow(0 24px 30px rgba(0,0,0,0.6))",
    mobileFocus: "62%",
  },
  {
    no: "02",
    slug: "storm",
    name: ["Summer", "Storm"],
    quote: "The sky cracked open, and we didn’t run inside.",
    memory:
      "The first rain after weeks of heat. Hot asphalt turning dark, leaves shaking, the air suddenly electric.",
    notes: { top: "Ozone, crushed mint", heart: "Petrichor, wet leaves", base: "Vetiver, grey musk" },
    mood: "Fresh · Restless · Electric",
    accent: "#7ad36b",
    bottle: "/media/bottle-02-storm.webp",
    video: "/media/scene-02.mp4",
    videoSmall: "/media/scene-02-720.mp4",
    poster: "/media/scene-02-poster.webp",
    stand: { x: 55, bottom: 6, height: 44 },
    light:
      "brightness(0.62) contrast(1.12) saturate(0.85) hue-rotate(-6deg) drop-shadow(10px -6px 26px rgba(90,230,200,0.32)) drop-shadow(0 24px 30px rgba(0,0,0,0.65))",
    mobileFocus: "58%",
  },
  {
    no: "03",
    slug: "cinema",
    name: ["Old", "Cinema"],
    quote: "Back row. Sticky seats. We missed the whole film.",
    memory:
      "A worn red-velvet theatre, the projector humming, buttery popcorn in the dark. A first date nobody remembers the plot of.",
    notes: { top: "Salted caramel, cherry", heart: "Red velvet, popcorn amber", base: "Vanilla, tonka, dusty wood" },
    mood: "Sweet · Romantic · A bit retro",
    accent: "#e0473c",
    bottle: "/media/bottle-03-cinema.webp",
    video: "/media/scene-03.mp4",
    videoSmall: "/media/scene-03-720.mp4",
    poster: "/media/scene-03-poster.webp",
    stand: { x: 59, bottom: 21, height: 40 },
    light:
      "brightness(0.7) contrast(1.1) sepia(0.22) saturate(1.1) drop-shadow(-14px -10px 26px rgba(255,205,140,0.35)) drop-shadow(0 22px 28px rgba(0,0,0,0.65))",
    mobileFocus: "60%",
  },
  {
    no: "04",
    slug: "letters",
    name: ["Paper", "Letters"],
    quote: "Some words you only write by hand.",
    memory:
      "A drawer of old letters. Soft paper, faded ink, a pressed flower falling out of an envelope. The quietest scent we make.",
    notes: { top: "Bergamot, black tea", heart: "Iris, ink, pressed violet", base: "Sandalwood, cashmere musk" },
    mood: "Calm · Intimate · Thoughtful",
    accent: "#e3c9a0",
    bottle: "/media/bottle-04-letters.webp",
    video: "/media/scene-04.mp4",
    videoSmall: "/media/scene-04-720.mp4",
    poster: "/media/scene-04-poster.webp",
    stand: { x: 50, bottom: 22, height: 42 },
    light:
      "brightness(0.72) contrast(1.08) sepia(0.28) saturate(1.05) drop-shadow(-14px -10px 26px rgba(255,190,110,0.4)) drop-shadow(0 22px 28px rgba(0,0,0,0.6))",
    mobileFocus: "50%",
  },
  {
    no: "05",
    slug: "pool",
    name: ["Midnight", "Pool"],
    quote: "We climbed the fence. The water was glowing.",
    memory:
      "A hotel pool after closing time. Cool water lit from below, lime from someone’s drink, the city humming far away.",
    notes: { top: "Lime zest, cool water", heart: "Clean chlorine, white flowers", base: "Skin musk, cedar" },
    mood: "Cool · Playful · After hours",
    accent: "#3fd6e0",
    bottle: "/media/bottle-05-pool.webp",
    video: "/media/scene-05.mp4",
    videoSmall: "/media/scene-05-720.mp4",
    poster: "/media/scene-05-poster.webp",
    stand: { x: 55, bottom: 6, height: 44 },
    light:
      "brightness(0.6) contrast(1.12) saturate(0.9) drop-shadow(14px -4px 28px rgba(60,220,230,0.4)) drop-shadow(0 24px 30px rgba(0,0,0,0.65))",
    mobileFocus: "58%",
  },
];

export const PRICE_50 = 68;
export const PRICE_100 = 98;
