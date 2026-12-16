import { SPYCAM_PRO_PROJECT } from "./romalabsMergedData";

export type ProjectSlug = "instilll" | "swipeplay" | "spycam-pro" | "atripscape";

export interface ProjectMeta {
  slug: ProjectSlug;
  path: `/projects/${ProjectSlug}`;
  name: string;
  tagline: string;
  category: string;
  summary: string;
  liquidColors: {
    deep: string;
    mid: string;
    crest: string;
    textOnLiquid: string;
  };
  accentHex: string;
  secondaryHex: string;
  stats: { label: string; value: string }[];
  techStack: string[];
  characterQuote: string;
  characterSpeaker: "pip" | "mina";
  highlights: { title: string; detail: string }[];
}

export const ZYPBYTE_PROJECTS: ProjectMeta[] = [
  {
    slug: "instilll",
    path: "/projects/instilll",
    name: "inSTILLL",
    tagline: "Mindful Presence & Daily Balance",
    category: "Digital Wellness & Telehealth Ecosystem",
    summary:
      "A sensory-first wellness platform pairing 60 FPS Living Canvas shaders, bio-responsive breathwork, circadian StandBy desk clocks, DoomBreaker focus guards, and clinical telehealth.",
    liquidColors: {
      deep: "#0B4F4A",
      mid: "#0F766E",
      crest: "#2DD4BF",
      textOnLiquid: "#F0FDFA",
    },
    accentHex: "#0F766E",
    secondaryHex: "#2DD4BF",
    stats: [
      { label: "Living Themes", value: "11 Shaders" },
      { label: "Canvas Rate", value: "60 FPS" },
      { label: "Mood States", value: "5 Bio-Checkins" },
      { label: "Live Domain", value: "instilll.in" },
    ],
    techStack: ["React 18", "TypeScript", "HTML5 Canvas", "Framer Motion", "Tailwind CSS", "Firebase"],
    characterQuote:
      "inSTILLL runs 11 real-time 60 FPS canvas worlds with zero video bloat—so your screen shifts rhythm and breathes right alongside you.",
    characterSpeaker: "mina",
    highlights: [
      {
        title: "11 Living Canvas Themes",
        detail:
          "Switchable fluid shaders from Midnight Sage and Zen Sand Ripples to Ocean Abyss and Circadian Time Dynamic.",
      },
      {
        title: "Today Dashboard & Breathwork",
        detail:
          "5-state mood check-ins, hydration tracking, daily reflections, Box Breathing, and EMDR visual guidance.",
      },
      {
        title: "StandBy Desk Clock & DoomBreaker",
        detail:
          "Landscape MagSafe circadian clock views paired with gentle pattern-interrupts against endless scrolling.",
      },
    ],
  },
  {
    slug: "swipeplay",
    path: "/projects/swipeplay",
    name: "SwipePlay",
    tagline: "147 Instant Arcade Worlds in One Vertical Feed",
    category: "Android Vertical Game Feed (Gameify)",
    summary:
      "A zero-friction vertical feed of 147 handcrafted 2D and 2.5D Jetpack Compose Canvas mini-games styled with switchable Noir Ink, Manga Paper, and Neo-Brutalist comic themes.",
    liquidColors: {
      deep: "#9A3412",
      mid: "#EA580C",
      crest: "#FACC15",
      textOnLiquid: "#FFFBEB",
    },
    accentHex: "#EA580C",
    secondaryHex: "#FACC15",
    stats: [
      { label: "Mini-Games", value: "147 Playable" },
      { label: "Comic Themes", value: "3 Presets" },
      { label: "Engine", value: "Compose Canvas" },
      { label: "Navigation", value: "Vertical Swipe" },
    ],
    techStack: ["Kotlin", "Jetpack Compose", "2D/2.5D Canvas", "Custom Physics", "Comic Theme System"],
    characterQuote:
      "Swipe up and boom—new game, zero loading screens! From Sky Bridge and Sphere Sprint to Mono Carrom and Chain Reaction.",
    characterSpeaker: "pip",
    highlights: [
      {
        title: "147 Built-In Mini-Games",
        detail:
          "Instant arcade, puzzle, physics, and local 2P titles including Sky Bridge, Sphere Sprint, Moto Stunt, Mono Bowl, and Cyber 2048.",
      },
      {
        title: "3 Switchable Comic Palettes",
        detail:
          "Toggle seamlessly between Manga Paper (warm newsprint + bold ink), Noir Ink (dark bento + neon bursts), and Neo-Brutalist panels.",
      },
      {
        title: "Zero-Latency Feed Architecture",
        detail:
          "Each game renders on a native Jetpack Compose Canvas with tactile burst words and instant state reset.",
      },
    ],
  },
  SPYCAM_PRO_PROJECT,
  {
    slug: "atripscape",
    path: "/projects/atripscape",
    name: "atripscape.",
    tagline: "Go Further. Feel More.",
    category: "Comic-Styled Adventure Discovery Platform",
    summary:
      "An expressive travel discovery app where every terrain—Hiking, Water, Desert, Snow, and Forest—transforms the UI palette, pairing 10 expert-led itineraries with traveler stories and dice-roll surprises.",
    liquidColors: {
      deep: "#065F46",
      mid: "#10B981",
      crest: "#22D3EE",
      textOnLiquid: "#ECFDF5",
    },
    accentHex: "#10B981",
    secondaryHex: "#FF5A5F",
    stats: [
      { label: "Curated Trips", value: "10 Journeys" },
      { label: "Field Stories", value: "5 Stories" },
      { label: "Terrain Palettes", value: "5 Biomes" },
      { label: "Discovery", value: "Roll the Dice" },
    ],
    techStack: ["Kotlin", "Jetpack Compose", "Firebase Firestore", "Google Auth", "Dynamic Terrain Theming"],
    characterQuote:
      "Pick a biome—Hiking, Water, Desert, Snow, or Forest—and the entire interface re-themes around the terrain you are exploring.",
    characterSpeaker: "mina",
    highlights: [
      {
        title: "Dynamic Terrain Palettes",
        detail:
          "Switching between Hiking, Water, Desert, Snow, and Forest dynamically re-themes surfaces, accents, and hero gradients.",
      },
      {
        title: "10 Expert-Led Expeditions",
        detail:
          "Curated journeys from Dolomites Cloudline Traverse and Milos Sea Caves to Erg Chebbi Starlight Caravan and Hokkaido Powder.",
      },
      {
        title: "Surprise Dice & Traveler Stories",
        detail:
          "Roll-the-dice trip discovery, saved wishlists, booking requests, and first-person field stories from real routes.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectMeta | undefined {
  return ZYPBYTE_PROJECTS.find((p) => p.slug === slug);
}
