import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://www.zypbyte.com";
const TODAY = new Date().toISOString().split("T")[0];
const DIST_DIR = path.resolve("dist");
const PUBLIC_DIR = path.resolve("public");

const ROUTES = [
  { path: "/", title: "ZypByte — Interactive Product Studio", description: "ZypByte builds tactile digital products: inSTILLL digital wellness, SwipePlay's 147-game vertical arcade feed, and atripscape. comic-styled adventure discovery.", priority: "1.0", changefreq: "weekly" },
  { path: "/projects", title: "Projects | ZypByte Studio Portfolio", description: "Explore ZypByte's flagship apps and deep-dive engineering pages across digital wellness, vertical arcade gaming, and dynamic travel discovery.", priority: "0.9", changefreq: "weekly" },
  { path: "/about", title: "About ZypByte — Minimal Engineering Meets 2D Comic Soul", description: "Learn how ZypByte combines 60 FPS canvas physics, clean minimal UI architecture, and playful 2D comic storytelling across web and Android.", priority: "0.8", changefreq: "monthly" },
  { path: "/craft", title: "Engineering & Motion Craft | ZypByte", description: "Inside ZypByte's technical craft: HTML5 Canvas water ripples, 60 FPS ambient shaders, Jetpack Compose Canvas mini-games, and dynamic terrain theming.", priority: "0.8", changefreq: "monthly" },
  { path: "/faq", title: "FAQ — ZypByte Studio, Products & Collaborations", description: "Answers to common questions about ZypByte, our apps (inSTILLL, SwipePlay, atripscape.), technical stack, and working with our team.", priority: "0.7", changefreq: "monthly" },
  { path: "/contact", title: "Contact ZypByte — Start a Product or Collaboration", description: "Get in touch with ZypByte for interactive web experiences, mobile product engineering, or partnerships.", priority: "0.7", changefreq: "monthly" },
  { path: "/projects/instilll", title: "inSTILLL by ZypByte — Mindful Presence, 60 FPS Living Canvas & Telehealth", description: "Discover inSTILLL: 11 real-time 60 FPS Living Canvas themes, bio-responsive breathwork, StandBy circadian desk clocks, DoomBreaker, and clinical telehealth.", priority: "0.9", changefreq: "weekly" },
  { path: "/projects/swipeplay", title: "SwipePlay by ZypByte — 147 Instant 2D/2.5D Arcade Games in a Vertical Feed", description: "SwipePlay delivers 147 handcrafted Jetpack Compose Canvas mini-games with zero loading screens and 3 switchable comic themes.", priority: "0.9", changefreq: "weekly" },
  { path: "/projects/atripscape", title: "atripscape. by ZypByte — Comic-Styled Adventure Discovery & Terrain Palettes", description: "Explore atripscape.: 10 expert-led global expeditions, 5 dynamic terrain palettes, traveler stories, and Roll-the-Dice discovery.", priority: "0.9", changefreq: "weekly" },
  { path: "/projects/instilll/living-canvas-themes", title: "11 Living Canvas 60 FPS Themes — inSTILLL | ZypByte", description: "Explore all 11 real-time HTML5 Canvas ambient backgrounds inside inSTILLL.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/instilll/breathwork-and-emdr", title: "Bio-Responsive Breathwork & EMDR Visuals — inSTILLL | ZypByte", description: "How inSTILLL pairs rhythmic Box Breathing orbs and bilateral EMDR cues for nervous-system calm.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/instilll/standby-desk-clock", title: "Circadian StandBy Desk Clock — inSTILLL | ZypByte", description: "A landscape 2.14:1 MagSafe-inspired circadian desk clock inside inSTILLL.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/instilll/doombreaker", title: "DoomBreaker Digital Wellbeing Guard — inSTILLL | ZypByte", description: "Break endless scrolling loops with inSTILLL's DoomBreaker mindful friction and mood check-ins.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/instilll/telehealth-and-journal", title: "Reflection Journal & Clinical Telehealth — inSTILLL | ZypByte", description: "Inside inSTILLL's page-flip reflection journal, mood metrics, and clinical telehealth onboarding.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/swipeplay/147-mini-games", title: "147 Instant Mini-Games Catalog — SwipePlay | ZypByte", description: "Browse how SwipePlay packs 147 handcrafted Jetpack Compose Canvas mini-games into one vertical feed.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/swipeplay/comic-themes", title: "Manga Paper, Noir Ink & Neo-Brutalist Themes — SwipePlay | ZypByte", description: "How SwipePlay's ComicThemePreset engine switches all 147 games between 3 comic palettes.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/swipeplay/arcade-and-action", title: "Arcade & 2.5D Action Games — SwipePlay | ZypByte", description: "Explore Sky Bridge, Sphere Sprint, Moto Stunt, Flappy Ink, and Vector Asteroids in SwipePlay.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/swipeplay/puzzle-and-board", title: "Minimal Mono Puzzle & Local 2P Board Games — SwipePlay | ZypByte", description: "Play Chain Reaction, Mono Carrom, Mono Bowl, and Cyber 2048 inside SwipePlay.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/swipeplay/compose-canvas-engine", title: "Jetpack Compose Canvas Game Engine — SwipePlay | ZypByte", description: "Technical deep dive into SwipePlay's native Kotlin Compose Canvas rendering loop.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/atripscape/terrain-palettes", title: "5 Dynamic Terrain Palettes — atripscape. | ZypByte", description: "See how atripscape. re-themes its comic UI across Hiking, Water, Desert, Snow, and Forest biomes.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/atripscape/expeditions", title: "10 Curated Expert-Led Expeditions — atripscape. | ZypByte", description: "Browse all 10 curated global itineraries inside atripscape.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/atripscape/dolomites-and-alps", title: "Dolomites Cloudline & Fitz Roy Alpine Guide — atripscape. | ZypByte", description: "Inside atripscape.'s flagship mountain traverses in Italy and Patagonia.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/atripscape/milos-and-coastal", title: "Milos Sea Caves & Tyrrhenian Coastal Voyages — atripscape. | ZypByte", description: "Paddle turquoise Cyclades sea arches and sail the Amalfi coastline with atripscape.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/atripscape/traveler-stories-and-dice", title: "Traveler Field Stories & Roll-the-Dice Discovery — atripscape. | ZypByte", description: "Read 5 first-person field stories or roll the dice for a surprise expedition in atripscape.", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/spycam-pro", title: "SpyCam Pro by ZypByte — Privacy-First Local Recording Suite", description: "SpyCam Pro is a privacy-first recording utility built around 100% local on-device processing for camera, voice, and screen capture.", priority: "0.9", changefreq: "weekly" },
  { path: "/projects/spycam-pro/local-capture", title: "Local Camera, Voice & Screen Capture — SpyCam Pro | ZypByte", description: "How SpyCam Pro keeps video, microphone audio, and Android screen recordings strictly on-device with zero silent cloud uploads.", priority: "0.8", changefreq: "monthly" },
  { path: "/lab", title: "The Lab — 4 Playable Interactive Experiments | ZypByte", description: "Play four lightweight browser experiments from ZypByte Lab: Tile Shift (2048), Lab Runner, Signal Match, and Reflex Core.", priority: "0.9", changefreq: "weekly" },
  { path: "/privacy-policy", title: "App Privacy Policies — ZypByte Studio", description: "Plain-English privacy policies and permission disclosures for ZypByte applications, including SpyCam Pro.", priority: "0.6", changefreq: "monthly" },
  { path: "/privacy-policy/spycam-pro", title: "SpyCam Pro Privacy Policy | ZypByte", description: "Full Privacy Policy for SpyCam Pro covering camera, microphone, screen capture, local storage, and user responsibilities.", priority: "0.6", changefreq: "monthly" },
  { path: "/terms", title: "Terms of Use — ZypByte Studio", description: "Terms of Use and general legal disclosures for ZypByte websites, interactive experiments, and mobile applications.", priority: "0.5", changefreq: "monthly" },
];

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// 1. Write fresh sitemap.xml to both public/ and dist/
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
).join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), sitemapXml, "utf8");
if (fs.existsSync(DIST_DIR)) {
  fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), sitemapXml, "utf8");
}

// 2. Pre-render per-route static HTML files in dist/ with baked-in SEO tags
const templatePath = path.join(DIST_DIR, "index.html");
if (fs.existsSync(templatePath)) {
  const baseHtml = fs.readFileSync(templatePath, "utf8");

  for (const r of ROUTES) {
    const canonical = `${SITE_URL}${r.path}`;
    const seoBlock = `
    <title>${escapeHtml(r.title)}</title>
    <meta name="description" content="${escapeHtml(r.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:site_name" content="ZypByte" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeHtml(r.title)}" />
    <meta property="og:description" content="${escapeHtml(r.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${SITE_URL}/og-zypbyte.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(r.title)}" />
    <meta name="twitter:description" content="${escapeHtml(r.description)}" />`;

    let html = baseHtml.replace(/<title>.*?<\/title>/s, seoBlock);

    // Inject crawlable noscript summary for non-JS crawlers
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"></div><noscript><main><h1>${escapeHtml(r.title)}</h1><p>${escapeHtml(
        r.description
      )}</p></main></noscript>`
    );

    if (r.path === "/") {
      fs.writeFileSync(templatePath, html, "utf8");
    } else {
      const routeDir = path.join(DIST_DIR, r.path.replace(/^\//, ""));
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, "index.html"), html, "utf8");
    }
  }
  console.log(`Generated sitemap.xml and pre-rendered ${ROUTES.length} SEO HTML routes in dist/.`);
}
