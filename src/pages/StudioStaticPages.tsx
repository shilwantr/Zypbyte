import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SEOHead } from "../components/seo/SEOHead";
import { PageTransition } from "../components/PageTransition";
import { ALL_SEO_ROUTES, SITE_URL, getSeoRoute } from "../data/seoRoutes";
import { ZYPBYTE_PROJECTS } from "../data/projects";
import { SketchCharacter } from "../components/comic/SketchCharacter";
import { SpeechBubble } from "../components/comic/SpeechBubble";
import { playSfx } from "../lib/sfx";

const StudioHeader: React.FC<{ eyebrow: string; title: string; subtitle: string }> = ({
  eyebrow,
  title,
  subtitle,
}) => (
  <header className="pb-10">
    <Link
      to="/"
      onClick={() => playSfx("click")}
      className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-inkMuted hover:text-ink transition-colors mb-8"
    >
      <ArrowLeft className="w-4 h-4" />
      Back to ZypByte Landing
    </Link>
    <div className="font-mono text-xs uppercase tracking-[0.2em] text-inkMuted mb-3">{eyebrow}</div>
    <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink">{title}</h1>
    <p className="mt-4 text-lg sm:text-xl text-inkMuted max-w-3xl leading-relaxed">{subtitle}</p>
    <hr className="skeuo-divider mt-10" />
  </header>
);

export const ProjectsIndexPage: React.FC = () => {
  const route = getSeoRoute("/projects")!;
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: route.title,
    url: `${SITE_URL}/projects`,
    description: route.description,
  };

  return (
    <PageTransition>
      <div className="bg-tactile-desk text-ink">
        <SEOHead route={route} jsonLd={collectionSchema} />
        <main className="max-w-5xl mx-auto px-6 pt-28 pb-24">
          <StudioHeader
            eyebrow="ZypByte · Full Directory"
            title="All Studio Projects & Deep Dives"
            subtitle="Explore our four flagship products—inSTILLL, SwipePlay, SpyCam Pro, and atripscape.—and every technical deep-dive page across web shaders, Android gaming, local-first privacy, and travel discovery."
          />

          <div className="space-y-10 mt-6">
            {ZYPBYTE_PROJECTS.map((project) => {
              const subpages = ALL_SEO_ROUTES.filter((r) => r.parentProject === project.slug);
              return (
                <section key={project.slug} className="skeuo-card rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-ink/10">
                    <div>
                      <span
                        style={{ backgroundColor: project.secondaryHex }}
                        className="inline-block font-mono text-xs font-bold uppercase px-2.5 py-0.5 rounded-md border border-ink/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] text-ink mb-2"
                      >
                        {project.category}
                      </span>
                      <h2 className="font-display text-3xl font-bold text-ink">{project.name}</h2>
                      <p className="text-sm text-inkMuted mt-1 max-w-2xl">{project.summary}</p>
                    </div>
                    <Link
                      to={project.path}
                      onClick={() => playSfx("click")}
                      className="skeuo-btn-dark inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-semibold shrink-0"
                    >
                      Open {project.name}
                    </Link>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-6">
                    {subpages.map((sub) => (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        onClick={() => playSfx("click")}
                        className="p-3.5 rounded-xl skeuo-well hover:brightness-[0.98] flex items-center justify-between gap-2 transition-all"
                      >
                        <span className="font-display text-sm font-semibold text-ink">
                          {sub.h1 ?? sub.title}
                        </span>
                        <ArrowRight className="w-4 h-4 text-inkMuted shrink-0" />
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </main>
      </div>
    </PageTransition>
  );
};

export const AboutPage: React.FC = () => {
  const route = getSeoRoute("/about")!;
  return (
    <PageTransition>
      <div className="bg-tactile-desk text-ink">
        <SEOHead route={route} />
        <main className="max-w-4xl mx-auto px-6 pt-28 pb-24">
          <StudioHeader
            eyebrow="About ZypByte Pvt. Ltd."
            title="Tactile Engineering Meets 2D Soul"
            subtitle="ZypByte is an interactive product studio building tactile software across web and Android—where crisp engineering meets playful 2D comic clarity."
          />

          <section className="py-8 flex flex-col sm:flex-row items-center gap-6">
            <SketchCharacter character="mina" pose="wave" size={140} />
            <SpeechBubble tailSide="left" tag="Our Philosophy" accentColor="#0EA5E9" className="flex-1">
              Software shouldn&apos;t feel like filling out a spreadsheet. Whether it&apos;s calming mindfulness, 147 instant mini-games, local-first recording, or terrain-shifting travel cards, every pixel should invite curiosity.
            </SpeechBubble>
          </section>

          <div className="grid sm:grid-cols-2 gap-6 py-6">
            <div className="skeuo-card rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold text-ink">Sensory Web &amp; Shaders</h2>
              <p className="text-sm text-inkMuted mt-2 leading-relaxed">
                We craft custom HTML5 Canvas and Framer Motion experiences that run at 60 FPS with zero heavy video payloads and strict reduced-motion accessibility.
              </p>
            </div>
            <div className="skeuo-card rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold text-ink">Native Android &amp; Privacy</h2>
              <p className="text-sm text-inkMuted mt-2 leading-relaxed">
                On Android, we build custom Jetpack Compose Canvas engines and local-first utilities powering SwipePlay, SpyCam Pro, and atripscape.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/projects"
              onClick={() => playSfx("click")}
              className="skeuo-btn-dark px-5 py-2.5 rounded-full text-sm font-semibold"
            >
              Explore All Projects
            </Link>
            <Link
              to="/craft"
              onClick={() => playSfx("click")}
              className="skeuo-btn px-5 py-2.5 rounded-full text-sm font-semibold"
            >
              Read About Our Craft
            </Link>
          </div>
        </main>
      </div>
    </PageTransition>
  );
};

export const CraftPage: React.FC = () => {
  const route = getSeoRoute("/craft")!;
  return (
    <PageTransition>
      <div className="bg-tactile-desk text-ink">
        <SEOHead route={route} />
        <main className="max-w-4xl mx-auto px-6 pt-28 pb-24">
          <StudioHeader
            eyebrow="Engineering & Motion Craft"
            title="How We Build Tactile Interfaces"
            subtitle="A closer look at the rendering pipelines, token architectures, and privacy-first systems behind ZypByte products."
          />

          <section className="py-8 flex flex-col sm:flex-row items-center gap-6">
            <SketchCharacter character="pip" pose="idea" size={140} />
            <SpeechBubble tailSide="left" tag="Systems Note" accentColor="#EAB308" className="flex-1">
              We prefer deterministic noise, lightweight Canvas 2D/Compose draws, and spring physics over bloated runtime dependencies.
            </SpeechBubble>
          </section>

          <div className="space-y-6 py-4">
            <div className="skeuo-card rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold text-ink">1. Procedural Ambient Canvases</h2>
              <p className="text-sm text-inkMuted mt-2 leading-relaxed">
                In inSTILLL&apos;s 11 Living Canvas worlds and The Lab&apos;s browser games, our web graphics cap DPR cleanly and respect <code>prefers-reduced-motion</code>.
              </p>
            </div>
            <div className="skeuo-card rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold text-ink">2. Zero-Latency Vertical Game Feeds</h2>
              <p className="text-sm text-inkMuted mt-2 leading-relaxed">
                SwipePlay&apos;s 147 mini-games share a unified Jetpack Compose Canvas host that activates physics only for the visible page.
              </p>
            </div>
            <div className="skeuo-card rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold text-ink">3. Local-First Privacy &amp; Dynamic Tokens</h2>
              <p className="text-sm text-inkMuted mt-2 leading-relaxed">
                SpyCam Pro keeps recordings 100% on-device, while SwipePlay and atripscape. swap entire color, border, and shadow palettes cleanly via immutable theme tokens.
              </p>
            </div>
          </div>
        </main>
      </div>
    </PageTransition>
  );
};

const FAQ_ITEMS = [
  {
    q: "What is ZypByte?",
    a: "ZypByte Pvt. Ltd. is an interactive product studio creating web and Android software including inSTILLL (digital wellness), SwipePlay (147-game vertical arcade feed), SpyCam Pro (local-first privacy recorder), and atripscape. (comic-styled adventure discovery).",
  },
  {
    q: "What technologies power ZypByte products?",
    a: "On the web we use React, TypeScript, HTML5 Canvas, Tailwind CSS, and Framer Motion. On Android we build native apps with Kotlin, Jetpack Compose Canvas, CameraX, and Firebase.",
  },
  {
    q: "How does SpyCam Pro handle my recordings and privacy?",
    a: "SpyCam Pro is built around 100% local on-device processing and storage for camera, microphone, and screen capture—with zero silent cloud uploads or advertising profiles.",
  },
  {
    q: "How many mini-games are in SwipePlay?",
    a: "SwipePlay includes 147 handcrafted 2D and 2.5D mini-games in a single zero-latency vertical swipe feed with 3 switchable comic themes: Manga Paper, Noir Ink, and Neo-Brutalist.",
  },
  {
    q: "What makes inSTILLL different from standard meditation apps?",
    a: "inSTILLL pairs 11 real-time 60 FPS Living Canvas shaders with Box Breathing, bilateral EMDR visuals, a landscape StandBy circadian desk clock, DoomBreaker focus interrupts, and clinical telehealth.",
  },
  {
    q: "How does atripscape. organize trips?",
    a: "atripscape. curates 10 expert-led global expeditions across 5 dynamic terrain palettes (Hiking, Water, Desert, Snow, Forest), alongside traveler field stories and a Roll-the-Dice surprise discovery mode.",
  },
];

export const FaqPage: React.FC = () => {
  const route = getSeoRoute("/faq")!;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <PageTransition>
      <div className="bg-tactile-desk text-ink">
        <SEOHead route={route} jsonLd={faqSchema} />
        <main className="max-w-4xl mx-auto px-6 pt-28 pb-24">
          <StudioHeader
            eyebrow="ZypByte · FAQ"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about ZypByte, our flagship apps, and how we build."
          />

          <div className="space-y-4 mt-8">
            {FAQ_ITEMS.map((item) => (
              <div key={item.q} className="skeuo-card rounded-2xl p-6">
                <h2 className="font-display text-lg font-bold text-ink">{item.q}</h2>
                <p className="text-sm sm:text-base text-inkMuted mt-2 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </PageTransition>
  );
};

export const ContactPage: React.FC = () => {
  const route = getSeoRoute("/contact")!;
  return (
    <PageTransition>
      <div className="bg-tactile-desk text-ink">
        <SEOHead route={route} />
        <main className="max-w-4xl mx-auto px-6 pt-28 pb-24">
          <StudioHeader
            eyebrow="Contact ZypByte Pvt. Ltd."
            title="Let’s Build Something Tactile"
            subtitle="Reach out for product collaborations, interactive web engineering, or inquiries about inSTILLL, SwipePlay, SpyCam Pro, and atripscape."
          />

          <section className="py-8 flex flex-col sm:flex-row items-center gap-6">
            <SketchCharacter character="pip" pose="celebrate" size={140} />
            <SpeechBubble tailSide="left" tag="Say Hello" accentColor="#10B981" className="flex-1">
              Drop us a line anytime—we love talking about 60 FPS canvas craft, playful Android apps, and ambitious product ideas.
            </SpeechBubble>
          </section>

          <div className="skeuo-card rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-inkMuted">
                Studio Email
              </div>
              <div className="font-display text-2xl font-bold text-ink mt-1">care@zypbyte.com</div>
              <p className="text-sm text-inkMuted mt-1">
                Canonical domain: {SITE_URL}
              </p>
            </div>
            <a
              href="mailto:care@zypbyte.com"
              onClick={() => playSfx("click")}
              className="skeuo-btn-dark inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold"
            >
              Email ZypByte
            </a>
          </div>
        </main>
      </div>
    </PageTransition>
  );
};
