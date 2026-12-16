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
    { label: "Product ID", value: "PRODUCT 001" },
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
    name: "PRIVACY",
    statement: "Your data should belong to you.",
    symbol: "◌",
  },
  {
    number: "02",
    name: "SIMPLICITY",
    statement: "Complex technology should feel effortless.",
    symbol: "—",
  },
  {
    number: "03",
    name: "CRAFT",
    statement: "Every interaction deserves attention.",
    symbol: "✳",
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
    number: "02",
    name: "Camera",
    category: "INTELLIGENT IMAGING",
    description: "Next-generation camera utilities and intelligent imaging tools.",
    status: "IN DEVELOPMENT",
  },
  {
    number: "03",
    name: "Language",
    category: "COMMUNICATION",
    description: "AI-assisted language learning and communication.",
    status: "EXPLORING",
  },
  {
    number: "04",
    name: "Mind",
    category: "WELLBEING",
    description: "Mental wellness and personal wellbeing tools.",
    status: "IN DEVELOPMENT",
  },
  {
    number: "05",
    name: "More",
    category: "THE UNKNOWN",
    description: "Experimental products being explored inside ZypByte.",
    status: "EXPLORING",
  },
];

export const LAB_EXPERIMENTS = [
  { name: "AI", number: "01", status: "EXPLORING", detail: "Intelligence that feels genuinely useful." },
  { name: "VISION", number: "02", status: "PROTOTYPE", detail: "New ways of seeing and understanding." },
  { name: "AUDIO", number: "03", status: "EXPLORING", detail: "Making sound more intuitive." },
  { name: "PRIVACY", number: "04", status: "IN DEVELOPMENT", detail: "Control that stays in your hands." },
  { name: "LANGUAGE", number: "05", status: "EXPLORING", detail: "Removing barriers between people." },
  { name: "WELLNESS", number: "06", status: "COMING SOON", detail: "Technology for a more mindful life." },
  { name: "COMPUTATION", number: "07", status: "PROTOTYPE", detail: "Experiments at the edge of possibility." },
];
