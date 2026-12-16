import type { ProjectMeta } from "./projects";

export const SPYCAM_PRO_PROJECT: ProjectMeta = {
  slug: "spycam-pro",
  path: "/projects/spycam-pro",
  name: "SpyCam Pro",
  tagline: "Capture / Privacy / Intelligence",
  category: "Privacy-First Recording Utility",
  summary:
    "A privacy-first recording suite built around local on-device processing, secure storage, and reliable camera, voice, and screen capture—keeping full control in your hands.",
  liquidColors: {
    deep: "#18181B",
    mid: "#991B1B",
    crest: "#F59E0B",
    textOnLiquid: "#FAFAFA",
  },
  accentHex: "#DC2626",
  secondaryHex: "#F59E0B",
  stats: [
    { label: "Processing", value: "100% Local" },
    { label: "Capture Modes", value: "Cam · Mic · Screen" },
    { label: "Product ID", value: "PRODUCT 03" },
    { label: "Status", value: "Available Now" },
  ],
  techStack: ["Android Native", "Local Storage", "CameraX", "Audio Capture", "Screen Recording"],
  characterQuote:
    "SpyCam Pro keeps recordings strictly on your own device—no silent cloud uploads, no profiling, just reliable local capture.",
  characterSpeaker: "pip",
  highlights: [
    {
      title: "Camera, Voice & Screen Suite",
      detail:
        "Unified recording utility supporting user-initiated video, microphone audio, and Android screen capture.",
    },
    {
      title: "Local-First Privacy Model",
      detail:
        "Engineered to minimize personal data collection and keep recordings directly under user control on-device.",
    },
    {
      title: "Transparent Permissions",
      detail:
        "Plain-English privacy policy detailing exact camera, microphone, and screen-capture permissions with zero dark patterns.",
    },
  ],
};

export const STUDIO_PREMISE_LINES = [
  "WE BUILD",
  "USEFUL TECHNOLOGY",
  "WITH OBSESSIVE",
  "ATTENTION TO DETAIL.",
];

export const STUDIO_PRINCIPLES = [
  {
    number: "01",
    name: "PRIVACY BY ARCHITECTURE",
    statement:
      "Local-first storage and plain-English permissions come standard—never bolted on as an afterthought.",
  },
  {
    number: "02",
    name: "TACTILE SIMPLICITY",
    statement:
      "Complex shaders, physics engines, and utilities should respond like well-machined physical tools.",
  },
  {
    number: "03",
    name: "OBSESSIVE CRAFT",
    statement:
      "Every spring curve, touch target, and frame budget is tuned until the interface disappears into flow.",
  },
];

export const ECOSYSTEM_NODES = [
  { label: "PRIVACY", detail: "Technology built with trust at its core.", x: 17, y: 20 },
  { label: "AI", detail: "Intelligence with a purpose.", x: 51, y: 12 },
  { label: "CAMERA", detail: "Capture the world on your terms.", x: 81, y: 23 },
  { label: "LANGUAGE", detail: "Tools that bring people closer.", x: 89, y: 53 },
  { label: "WELLNESS", detail: "More mindful digital experiences.", x: 75, y: 82 },
  { label: "PRODUCTIVITY", detail: "Make room for what matters.", x: 45, y: 87 },
  { label: "UTILITIES", detail: "Small tools. Big impact.", x: 13, y: 75 },
  { label: "EXPERIMENTAL", detail: "The ideas we cannot stop thinking about.", x: 8, y: 46 },
];

export const UPCOMING_PRODUCTS = [
  {
    number: "01",
    name: "Optic Studio",
    category: "INTELLIGENT IMAGING",
    description: "Manual-feel mobile camera utilities with on-device film optics and zero cloud lock-in.",
    status: "IN DEVELOPMENT",
  },
  {
    number: "02",
    name: "Lingua Loop",
    category: "COMMUNICATION",
    description: "Short, conversational language drills built for daily rhythm instead of streak anxiety.",
    status: "EXPLORING",
  },
  {
    number: "03",
    name: "Still Companion",
    category: "WELLBEING",
    description: "Ambient desk timers and nervous-system reset tools extending the inSTILLL ecosystem.",
    status: "IN DEVELOPMENT",
  },
  {
    number: "04",
    name: "Workshop Prototypes",
    category: "R&D",
    description: "Small single-purpose utilities graduated directly from our public browser Lab.",
    status: "EXPLORING",
  },
];

export const LAB_EXPERIMENTS = [
  { name: "SHADERS", number: "01", status: "ACTIVE", detail: "Deterministic 60 FPS procedural worlds with zero video payloads." },
  { name: "VISION", number: "02", status: "PROTOTYPE", detail: "Low-latency on-device camera pipelines and tactile viewfinders." },
  { name: "AUDIO", number: "03", status: "EXPLORING", detail: "Generative ambient soundscapes synced to breathing cadence." },
  { name: "PRIVACY", number: "04", status: "IN DEVELOPMENT", detail: "Zero-telemetry local vaults and transparent permission flows." },
  { name: "INPUT PHYSICS", number: "05", status: "ACTIVE", detail: "Spring-damped gestures, magnetic detents, and 2.5D touch arenas." },
  { name: "WELLNESS", number: "06", status: "ACTIVE", detail: "Calm pattern-interrupts that break doomscrolling without nagging." },
  { name: "MICRO-GAMES", number: "07", status: "PROTOTYPE", detail: "Sub-second arcade loops built on native Canvas and Compose." },
];
