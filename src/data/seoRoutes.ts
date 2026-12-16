export const SITE_URL = "https://www.zypbyte.com";

export interface DeepDiveSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface SeoRouteConfig {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  priority: number;
  changefreq: "weekly" | "monthly";
  parentProject?: "instilll" | "swipeplay" | "spycam-pro" | "atripscape";
  eyebrow?: string;
  h1?: string;
  characterSpeaker?: "pip" | "mina";
  characterNote?: string;
  sections?: DeepDiveSection[];
}

export const ALL_SEO_ROUTES: SeoRouteConfig[] = [
  // --- Core Studio Pages (6) ---
  {
    path: "/",
    title: "ZypByte — Interactive Product Studio | Web Shaders, Android & 2D Comic UI",
    description:
      "ZypByte builds tactile digital products: inSTILLL digital wellness, SwipePlay's 147-game vertical arcade feed, and atripscape. comic-styled adventure discovery.",
    keywords: ["ZypByte", "interactive product studio", "inSTILLL", "SwipePlay", "atripscape"],
    priority: 1.0,
    changefreq: "weekly",
  },
  {
    path: "/projects",
    title: "Projects | ZypByte Studio Portfolio",
    description:
      "Explore ZypByte's flagship apps and deep-dive engineering pages across digital wellness, vertical arcade gaming, and dynamic travel discovery.",
    keywords: ["ZypByte projects", "inSTILLL app", "SwipePlay Android", "atripscape travel"],
    priority: 0.9,
    changefreq: "weekly",
  },
  {
    path: "/about",
    title: "About ZypByte — Minimal Engineering Meets 2D Comic Soul",
    description:
      "Learn how ZypByte combines 60 FPS canvas physics, clean minimal UI architecture, and playful 2D comic storytelling across web and Android.",
    keywords: ["About ZypByte", "creative software studio", "2D comic UI", "minimal web design"],
    priority: 0.8,
    changefreq: "monthly",
  },
  {
    path: "/craft",
    title: "Engineering & Motion Craft | ZypByte",
    description:
      "Inside ZypByte's technical craft: HTML5 Canvas water ripples, 60 FPS ambient shaders, Jetpack Compose Canvas mini-games, and dynamic terrain theming.",
    keywords: ["HTML5 Canvas shaders", "Jetpack Compose Canvas", "Framer Motion scroll", "ZypByte craft"],
    priority: 0.8,
    changefreq: "monthly",
  },
  {
    path: "/faq",
    title: "FAQ — ZypByte Studio, Products & Collaborations",
    description:
      "Answers to common questions about ZypByte, our apps (inSTILLL, SwipePlay, atripscape.), technical stack, and working with our team.",
    keywords: ["ZypByte FAQ", "inSTILLL questions", "SwipePlay games", "atripscape trips"],
    priority: 0.7,
    changefreq: "monthly",
  },
  {
    path: "/contact",
    title: "Contact ZypByte — Start a Product or Collaboration",
    description:
      "Get in touch with ZypByte for interactive web experiences, mobile product engineering, or partnerships around inSTILLL, SwipePlay, and atripscape.",
    keywords: ["Contact ZypByte", "hire interactive studio", "ZypByte partnerships"],
    priority: 0.7,
    changefreq: "monthly",
  },

  // --- Flagship Project Pages (3) ---
  {
    path: "/projects/instilll",
    title: "inSTILLL by ZypByte — Mindful Presence, 60 FPS Living Canvas & Telehealth",
    description:
      "Discover inSTILLL: 11 real-time 60 FPS Living Canvas themes, bio-responsive breathwork, StandBy circadian desk clocks, DoomBreaker, and clinical telehealth.",
    keywords: ["inSTILLL", "digital wellness app", "Living Canvas shaders", "box breathing", "EMDR"],
    priority: 0.9,
    changefreq: "weekly",
  },
  {
    path: "/projects/swipeplay",
    title: "SwipePlay by ZypByte — 147 Instant 2D/2.5D Arcade Games in a Vertical Feed",
    description:
      "SwipePlay delivers 147 handcrafted Jetpack Compose Canvas mini-games with zero loading screens and 3 switchable comic themes: Manga Paper, Noir Ink, and Neo-Brutalist.",
    keywords: ["SwipePlay", "Gameify", "147 mini games Android", "Jetpack Compose games", "vertical game feed"],
    priority: 0.9,
    changefreq: "weekly",
  },
  {
    path: "/projects/atripscape",
    title: "atripscape. by ZypByte — Comic-Styled Adventure Discovery & Terrain Palettes",
    description:
      "Explore atripscape.: 10 expert-led global expeditions, 5 dynamic terrain palettes (Hiking, Water, Desert, Snow, Forest), traveler stories, and Roll-the-Dice discovery.",
    keywords: ["atripscape", "adventure travel app", "comic travel UI", "curated expeditions"],
    priority: 0.9,
    changefreq: "weekly",
  },

  // --- inSTILLL Deep-Dive Pages (5) ---
  {
    path: "/projects/instilll/living-canvas-themes",
    title: "11 Living Canvas 60 FPS Themes — inSTILLL | ZypByte",
    description:
      "Explore all 11 real-time HTML5 Canvas ambient backgrounds inside inSTILLL, including Midnight Sage, Zen Sand Ripples, Ocean Abyss, Cosmic Dusk, and Time Dynamic.",
    keywords: ["Living Canvas", "inSTILLL themes", "60 FPS ambient canvas", "Midnight Sage"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "instilll",
    eyebrow: "inSTILLL · Visual Engine",
    h1: "11 Living Canvas Ambient Themes at 60 FPS",
    characterSpeaker: "mina",
    characterNote:
      "Instead of looping heavy video files, inSTILLL draws every wave, sand ripple, and starlight mote live on an HTML5 Canvas.",
    sections: [
      {
        heading: "Procedural Calm Over Static Wallpapers",
        body: "inSTILLL ships with 11 distinct procedural themes engineered to stay silky smooth at 60 FPS while adapting to light, dark, and circadian contexts.",
        bullets: [
          "Midnight Sage (MS) & Clean White (CW) for focused reading and journaling.",
          "Zen Sand Ripples (ZR) & Ocean Abyss (OA) for breathwork sessions.",
          "Time Dynamic (TD) that shifts color temperature to match your local hour.",
        ],
      },
      {
        heading: "Zero-Bloat Performance",
        body: "Each shader caps devicePixelRatio cleanly and pauses automatically when tabs move to the background, preserving laptop and mobile battery life.",
      },
    ],
  },
  {
    path: "/projects/instilll/breathwork-and-emdr",
    title: "Bio-Responsive Breathwork & EMDR Visuals — inSTILLL | ZypByte",
    description:
      "How inSTILLL pairs rhythmic Box Breathing orbs, tactile spring animations, and bilateral EMDR visual cues for daily nervous-system regulation.",
    keywords: ["box breathing web app", "EMDR visual guide", "inSTILLL breathwork"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "instilll",
    eyebrow: "inSTILLL · Practice Suite",
    h1: "Bio-Responsive Breathwork & EMDR Guidance",
    characterSpeaker: "mina",
    characterNote:
      "Spring physics make the inhale and hold phases feel organic—never rigid or robotic.",
    sections: [
      {
        heading: "Rhythmic Visual Pacing",
        body: "Guided Box Breathing and calming orb cycles synchronize visual expansion with gentle audio chimes so users can regulate focus in under two minutes.",
      },
      {
        heading: "Bilateral EMDR & Sensory Grounding",
        body: "Dedicated low-contrast bilateral tracking modes pair smoothly with ambient soundscapes for distraction-free practice.",
      },
    ],
  },
  {
    path: "/projects/instilll/standby-desk-clock",
    title: "Circadian StandBy Desk Clock — inSTILLL | ZypByte",
    description:
      "A landscape 2.14:1 MagSafe-inspired circadian desk clock inside inSTILLL with subtle perspective motion and ambient timekeeping.",
    keywords: ["StandBy desk clock", "circadian clock", "inSTILLL landscape clock"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "instilll",
    eyebrow: "inSTILLL · Desk Companion",
    h1: "Landscape Circadian StandBy Desk Clock",
    characterSpeaker: "pip",
    characterNote:
      "Turn your phone sideways on a desk stand and inSTILLL transforms into a serene ambient timepiece.",
    sections: [
      {
        heading: "Designed for 2.14:1 Landscape Displays",
        body: "Built with panoramic typography, muted night-friendly contrast, and subtle horizon shifts that keep your workspace calm during deep work blocks.",
      },
    ],
  },
  {
    path: "/projects/instilll/doombreaker",
    title: "DoomBreaker Digital Wellbeing Guard — inSTILLL | ZypByte",
    description:
      "Break endless scrolling loops with inSTILLL's DoomBreaker: mindful friction, mood check-ins, and calm micro-resets.",
    keywords: ["DoomBreaker", "digital wellbeing", "stop doomscrolling", "inSTILLL"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "instilll",
    eyebrow: "inSTILLL · Digital Wellbeing",
    h1: "DoomBreaker: Gentle Pattern Interrupts",
    characterSpeaker: "pip",
    characterNote:
      "Hard app locks feel punishing—DoomBreaker uses a 10-second breathing reset to hand control back to you.",
    sections: [
      {
        heading: "Mindful Friction Over Guilt",
        body: "DoomBreaker pairs with the Today Dashboard's 5-state mood check-in (Happy, Okay, Low, Anxious, Tired) and hydration tracker to turn impulsive unlocks into intentional pauses.",
      },
    ],
  },
  {
    path: "/projects/instilll/telehealth-and-journal",
    title: "Reflection Journal & Clinical Telehealth — inSTILLL | ZypByte",
    description:
      "Inside inSTILLL's page-flip reflection journal, daily mood metrics, and streamlined therapist onboarding for clinical telehealth.",
    keywords: ["inSTILLL journal", "clinical telehealth", "mindfulness journal app"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "instilll",
    eyebrow: "inSTILLL · Care & Reflection",
    h1: "Page-Flip Journal & Clinical Telehealth",
    characterSpeaker: "mina",
    characterNote:
      "Daily micro-reflections live right beside therapist onboarding so self-care and clinical support feel unified.",
    sections: [
      {
        heading: "Tactile Reflection & Trends",
        body: "Page-flip journal transitions, daily reflection prompts, and step/mood trend cards make consistency effortless without overwhelming charts.",
      },
    ],
  },

  // --- SwipePlay Deep-Dive Pages (5) ---
  {
    path: "/projects/swipeplay/147-mini-games",
    title: "147 Instant Mini-Games Catalog — SwipePlay | ZypByte",
    description:
      "Browse how SwipePlay packs 147 handcrafted 2D and 2.5D Jetpack Compose Canvas mini-games into one instant vertical swipe feed.",
    keywords: ["147 mini games", "SwipePlay catalog", "Android arcade feed", "Gameify"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "swipeplay",
    eyebrow: "SwipePlay · Full Catalog",
    h1: "147 Handcrafted Mini-Games, Zero Wait",
    characterSpeaker: "pip",
    characterNote:
      "Every single game in GameCatalog.kt launches immediately on swipe—no splash screens, no heavy downloads.",
    sections: [
      {
        heading: "Built for Instant Replayability",
        body: "From 2.5D balance challenges like Sky Bridge and Sphere Sprint to local multiplayer classics like Chain Reaction, Mono Bowl, and Mono Carrom, SwipePlay covers arcade, action, puzzle, and reflexes.",
        bullets: [
          "147 playable MiniGameItem entries registered in a unified Kotlin catalog.",
          "Built-in How-To-Play cues with controls, objectives, and pro tips.",
          "Signature comic burst words (SPLASH!, SPRINT!, STRIKE!) on key actions.",
        ],
      },
    ],
  },
  {
    path: "/projects/swipeplay/comic-themes",
    title: "Manga Paper, Noir Ink & Neo-Brutalist Themes — SwipePlay | ZypByte",
    description:
      "How SwipePlay's switchable ComicThemePreset engine transforms all 147 games between Manga Paper, Noir Ink, and Neo-Brutalist panels.",
    keywords: ["ComicThemePreset", "Manga Paper UI", "Noir Ink theme", "SwipePlay"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "swipeplay",
    eyebrow: "SwipePlay · Visual System",
    h1: "Three Switchable 2D Comic Theme Presets",
    characterSpeaker: "mina",
    characterNote:
      "Flip one preset in ComicTheme.kt and the entire arcade shifts from warm newsprint manga to dark neon noir!",
    sections: [
      {
        heading: "Unified Token Architecture",
        body: "Every game reads surface, inkBorder, hardShadow, halftoneDot, and accent colors from a single immutable ComicPalette CompositionLocal.",
        bullets: [
          "MANGA_PAPER: Warm newsprint white with bold black ink and crisp hard shadows (default).",
          "NOIR_INK: Dark monochrome bento surfaces punctuated by electric neon comic bursts.",
          "NEO_BRUTALIST: High-contrast split black/white comic-strip framing.",
        ],
      },
    ],
  },
  {
    path: "/projects/swipeplay/arcade-and-action",
    title: "Arcade & 2.5D Action Games — SwipePlay | ZypByte",
    description:
      "Explore SwipePlay's physics-driven action hits including Sky Bridge, Sphere Sprint, Moto Stunt, Flappy Ink, and Vector Asteroids.",
    keywords: ["Sky Bridge game", "Sphere Sprint", "Moto Stunt", "SwipePlay arcade"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "swipeplay",
    eyebrow: "SwipePlay · Arcade & Action",
    h1: "Physics-Driven 2D & 2.5D Action Titles",
    characterSpeaker: "pip",
    characterNote:
      "Pick Agile Spark, Heavy Crusher, or Eco Glide in Sphere Sprint—each sphere has distinct momentum and jump physics.",
    sections: [
      {
        heading: "One-Thumb & Full-2D Controls",
        body: "Whether tilting across a 2.5D bridge over water in Sky Bridge or nailing flips in Moto Stunt, every game tunes touch latency for immediate responsiveness.",
      },
    ],
  },
  {
    path: "/projects/swipeplay/puzzle-and-board",
    title: "Minimal Mono Puzzle & Local 2P Board Games — SwipePlay | ZypByte",
    description:
      "Play Chain Reaction, Mono Carrom, Mono Bowl, Mono Pop, and Cyber 2048 inside SwipePlay with solo AI and pass-and-play modes.",
    keywords: ["Mono Carrom", "Chain Reaction Android", "Cyber 2048", "SwipePlay puzzle"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "swipeplay",
    eyebrow: "SwipePlay · Puzzle & Tabletop",
    h1: "Minimal Mono Tabletop & Strategy Classics",
    characterSpeaker: "mina",
    characterNote:
      "Pass your phone across a cafe table for 2P Mono Carrom or 4P Chain Reaction—zero setup required.",
    sections: [
      {
        heading: "Crisp Rules, Clean Ink Readability",
        body: "High-contrast monochrome pieces with punchy accent bursts make board states legible in a fraction of a second.",
      },
    ],
  },
  {
    path: "/projects/swipeplay/compose-canvas-engine",
    title: "Jetpack Compose Canvas Game Engine — SwipePlay | ZypByte",
    description:
      "Technical deep dive into SwipePlay's native Kotlin Jetpack Compose Canvas rendering loop and vertical pager game host.",
    keywords: ["Jetpack Compose Canvas game", "Kotlin 2D game engine", "SwipePlay architecture"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "swipeplay",
    eyebrow: "SwipePlay · Architecture",
    h1: "Zero-Latency Vertical Feed Engine",
    characterSpeaker: "pip",
    characterNote:
      "GamePageHost activates physics only for the visible feed page so scrolling stays locked at 60+ FPS.",
    sections: [
      {
        heading: "Lifecycle-Aware Canvas Loops",
        body: "Games pause cleanly when swiped off-screen and allocate zero heavy textures, keeping APK size lean while hosting 147 playable experiences.",
      },
    ],
  },

  // --- atripscape. Deep-Dive Pages (5) ---
  {
    path: "/projects/atripscape/terrain-palettes",
    title: "5 Dynamic Terrain Palettes — atripscape. | ZypByte",
    description:
      "See how atripscape. re-themes its neo-brutalist comic interface across Hiking, Water, Desert, Snow, and Forest biomes.",
    keywords: ["atripscape terrain palettes", "dynamic travel UI", "neo-brutalist comic app"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "atripscape",
    eyebrow: "atripscape. · Dynamic Theming",
    h1: "Five Biomes, Five Living Comic Palettes",
    characterSpeaker: "mina",
    characterNote:
      "Tap Water for Cyclades cyan, Desert for Erg Chebbi gold, or Snow for Lofoten frost—every card and badge transforms live.",
    sections: [
      {
        heading: "Terrain-First Visual Storytelling",
        body: "Built on TerrainPalette tokens in Kotlin Compose, atripscape. pairs crisp #18181B comic ink outlines with biome-matched surface tints and emerald/cyan/coral/yellow brand accents.",
      },
    ],
  },
  {
    path: "/projects/atripscape/expeditions",
    title: "10 Curated Expert-Led Expeditions — atripscape. | ZypByte",
    description:
      "Browse all 10 curated global itineraries in atripscape., from Italy's Dolomites and Greece's Milos to Morocco's Erg Chebbi, Norway's Lofoten, and Japan's Yakushima.",
    keywords: ["atripscape expeditions", "Dolomites Cloudline Traverse", "Milos kayak", "Yakushima forest"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "atripscape",
    eyebrow: "atripscape. · Trip Catalog",
    h1: "10 Expert-Led Global Expeditions",
    characterSpeaker: "pip",
    characterNote:
      "Every trip includes real departure windows, difficulty tiers, max group sizes, and verified local guide bios.",
    sections: [
      {
        heading: "Global Routes Across Five Terrains",
        body: "atripscape. curates small-group journeys led by independent specialists rather than mass-market tour packages.",
        bullets: [
          "Hiking: Dolomites Cloudline Traverse (Italy) & Fitz Roy Granite Trek (Argentina).",
          "Water: Milos Sea Caves Odyssey (Greece) & Tyrrhenian Sail & Cliff Swim (Italy).",
          "Desert: Erg Chebbi Starlight Caravan (Morocco) & Namib Red Dunes Track (Namibia).",
          "Snow & Forest: Lofoten Aurora (Norway), Hokkaido Powder (Japan), Yakushima Moss Forest (Japan), Rockies Camp (Canada).",
        ],
      },
    ],
  },
  {
    path: "/projects/atripscape/dolomites-and-alps",
    title: "Dolomites Cloudline & Fitz Roy Alpine Guide — atripscape. | ZypByte",
    description:
      "Inside atripscape.'s flagship mountain traverses: Seceda & Cortina limestone spires in Italy and El Chaltén granite peaks in Patagonia.",
    keywords: ["Dolomites Cloudline Traverse", "Seceda ridge hike", "Fitz Roy trek", "atripscape"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "atripscape",
    eyebrow: "atripscape. · Alpine Hiking",
    h1: "Dolomites Cloudline & Fitz Roy Traverses",
    characterSpeaker: "mina",
    characterNote:
      "Refugio-to-refugio limestone ridges by day, sunset espresso above the clouds by evening.",
    sections: [
      {
        heading: "Designed for Curious Hikers",
        body: "Guided by IFMGA alpine experts, the 6-day Dolomites traverse links Alta Via classics with quieter South Tyrol ridges during the June–September window.",
      },
    ],
  },
  {
    path: "/projects/atripscape/milos-and-coastal",
    title: "Milos Sea Caves & Tyrrhenian Coastal Voyages — atripscape. | ZypByte",
    description:
      "Paddle glowing turquoise sea arches in the Cyclades or sail the Amalfi and Capri coastline with atripscape.'s Water terrain collection.",
    keywords: ["Milos sea caves kayak", "Tyrrhenian sail", "Amalfi coast trip", "atripscape"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "atripscape",
    eyebrow: "atripscape. · Coastal Water",
    h1: "Milos Sea Caves & Tyrrhenian Sails",
    characterSpeaker: "pip",
    characterNote:
      "Our Water terrain palette was literally color-picked from turquoise Cyclades sea caves!",
    sections: [
      {
        heading: "Small-Group Sea Adventures",
        body: "Explore volcanic coves only reachable by kayak or sailboat, complete with wishlist saving and direct booking requests.",
      },
    ],
  },
  {
    path: "/projects/atripscape/traveler-stories-and-dice",
    title: "Traveler Field Stories & Roll-the-Dice Discovery — atripscape. | ZypByte",
    description:
      "Read 5 first-person field dispatches from Seceda, Milos, Erg Chebbi, Lofoten, and Banff—or roll the dice to discover your next adventure.",
    keywords: ["atripscape stories", "roll the dice travel", "surprise trip generator"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "atripscape",
    eyebrow: "atripscape. · Community & Surprise",
    h1: "Field Stories & Roll-the-Dice Discovery",
    characterSpeaker: "mina",
    characterNote:
      "Can't pick a destination? Hit Roll the Dice and let atripscape. drop you somewhere unforgettable.",
    sections: [
      {
        heading: "Stories From the Trail",
        body: "From 5 AM clouds on Seceda Ridge to the quietest desert night in Erg Chebbi and green arctic skies in Lofoten, traveler stories anchor every destination in real moments.",
      },
    ],
  },

  // --- SpyCam Pro, Lab & Legal Pages (6) ---
  {
    path: "/projects/spycam-pro",
    title: "SpyCam Pro by ZypByte — Privacy-First Local Recording Suite",
    description:
      "SpyCam Pro is a privacy-first recording utility built around 100% local on-device processing for camera, voice, and screen capture.",
    keywords: ["SpyCam Pro", "privacy recording app", "local camera capture", "ZypByte"],
    priority: 0.9,
    changefreq: "weekly",
  },
  {
    path: "/projects/spycam-pro/local-capture",
    title: "Local Camera, Voice & Screen Capture — SpyCam Pro | ZypByte",
    description:
      "How SpyCam Pro keeps video, microphone audio, and Android screen recordings strictly on-device with zero silent cloud uploads.",
    keywords: ["SpyCam Pro local capture", "Android CameraX", "on-device recording"],
    priority: 0.8,
    changefreq: "monthly",
    parentProject: "spycam-pro",
    eyebrow: "SpyCam Pro · Local Capture",
    h1: "100% On-Device Camera, Voice & Screen Capture",
    characterSpeaker: "pip",
    characterNote:
      "Every frame and audio sample stays inside your device storage—you decide when anything is exported or deleted.",
    sections: [
      {
        heading: "Built Around User Control",
        body: "SpyCam Pro unifies camera, microphone, and Android screen capture into a single local-first utility without advertising profiles or background cloud sync.",
        bullets: [
          "CameraX video capture initiated strictly by user action.",
          "Microphone audio capture with explicit Android permission controls.",
          "Local-only storage with user-managed export and deletion.",
        ],
      },
    ],
  },
  {
    path: "/lab",
    title: "The Lab — 4 Playable Interactive Experiments | ZypByte",
    description:
      "Play four lightweight browser experiments from ZypByte Lab: Tile Shift (2048), Lab Runner, Signal Match, and Reflex Core.",
    keywords: ["ZypByte Lab", "Tile Shift 2048", "Lab Runner", "Signal Match", "Reflex Core"],
    priority: 0.9,
    changefreq: "weekly",
  },
  {
    path: "/privacy-policy",
    title: "App Privacy Policies — ZypByte Studio",
    description:
      "Plain-English privacy policies and permission disclosures for ZypByte applications, including SpyCam Pro.",
    keywords: ["ZypByte privacy policy", "app permissions", "SpyCam Pro privacy"],
    priority: 0.6,
    changefreq: "monthly",
  },
  {
    path: "/privacy-policy/spycam-pro",
    title: "SpyCam Pro Privacy Policy | ZypByte",
    description:
      "Full Privacy Policy for SpyCam Pro covering camera, microphone, screen capture, local storage, and user responsibilities.",
    keywords: ["SpyCam Pro privacy policy", "Android recording privacy", "ZypByte"],
    priority: 0.6,
    changefreq: "monthly",
  },
  {
    path: "/terms",
    title: "Terms of Use — ZypByte Studio",
    description:
      "Terms of Use and general legal disclosures for ZypByte websites, interactive experiments, and mobile applications.",
    keywords: ["ZypByte terms of use", "legal", "ZypByte studio"],
    priority: 0.5,
    changefreq: "monthly",
  },
];

export function getSeoRoute(path: string): SeoRouteConfig | undefined {
  return ALL_SEO_ROUTES.find((r) => r.path === path);
}
