import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { SketchCharacter } from "../comic/SketchCharacter";
import { SpeechBubble } from "../comic/SpeechBubble";
import { StudioManifestoAndEcosystem } from "./StudioManifestoAndEcosystem";
import { ZYPBYTE_PROJECTS } from "../../data/projects";
import { EASE_SILK, tactileCardHover } from "../../lib/motion";
import { playSfx } from "../../lib/sfx";

const STUDIO_CONCEPTS = [
  {
    id: "physics",
    speaker: "pip" as const,
    pose: "idea" as const,
    tag: "Concept 01 · Tactile Motion",
    title: "60 FPS Physics Over Static Screens",
    dialogue:
      "Every ZypByte product starts with physical responsiveness—whether it's 147 Compose Canvas games, tactile micro-interactions, or a 60 FPS breathing orb that paces your lungs.",
    accent: "#EAB308",
  },
  {
    id: "minimal-comic",
    speaker: "mina" as const,
    pose: "point" as const,
    tag: "Concept 02 · Tactile + 2D Soul",
    title: "Machined Precision, Playful Personality",
    dialogue:
      "We keep every surface tactile and readable so the craft breathes—then drop in 2D sketch characters and die-cut cardstock notes right where a human explanation helps most.",
    accent: "#0EA5E9",
  },
  {
    id: "ecosystems",
    speaker: "pip" as const,
    pose: "celebrate" as const,
    tag: "Concept 03 · Cross-Platform Craft",
    title: "Web Shaders & Native Android Systems",
    dialogue:
      "From React + HTML5 Canvas web ecosystems like inSTILLL to native Jetpack Compose apps like SwipePlay and atripscape., everything is built to ship fast and feel unforgettable.",
    accent: "#10B981",
  },
];

export const ComicStorySection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative bg-tactile-desk">
      {/* Section 1: Sketch Crew Dialogue Walkthrough */}
      <section className="max-w-5xl mx-auto px-6 py-20 sm:py-28">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full skeuo-badge mb-4 text-ink font-semibold">
            Welcome to the 2D Sketchbook
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight">
            How ZypByte Thinks About Software
          </h2>
          <p className="mt-4 text-inkMuted text-base sm:text-lg">
            Here is what powers every app in our studio—explained by Pip &amp; Mina.
          </p>
        </div>

        <div className="space-y-16">
          {STUDIO_CONCEPTS.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={item.id}
                className={`flex flex-col ${
                  isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                } items-center gap-6 sm:gap-10`}
              >
                <div className="shrink-0">
                  <SketchCharacter character={item.speaker} pose={item.pose} size={156} />
                </div>

                <div className="flex-1 w-full">
                  <SpeechBubble
                    tailSide={isLeft ? "left" : "right"}
                    tag={item.tag}
                    accentColor={item.accent}
                  >
                    <p className="font-display font-bold text-lg sm:text-xl text-ink mb-2">
                      {item.title}
                    </p>
                    <p className="font-comic text-xl sm:text-2xl text-ink/90">{item.dialogue}</p>
                  </SpeechBubble>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Studio Manifesto, Principles, Ecosystem & Lab */}
      <StudioManifestoAndEcosystem />

      {/* Section 3: Tactile Project Directory Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-inkMuted">
              Explore Each Product Page
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink mt-1">
              Jump Into a Project
            </h3>
          </div>
          <p className="text-sm text-inkMuted max-w-sm">
            Each project opens its own focused showcase page with live interactive previews and sketch notes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ZYPBYTE_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={prefersReducedMotion ? undefined : tactileCardHover}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: idx * 0.08, duration: 0.45, ease: EASE_SILK }}
            >
              <Link
                to={project.path}
                onClick={() => playSfx("click")}
                className="group skeuo-card skeuo-card-interactive rounded-2xl p-6 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      style={{ backgroundColor: project.secondaryHex }}
                      className="font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-ink/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] text-ink"
                    >
                      {project.slug}
                    </span>
                    <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full skeuo-well text-ink">
                      0{idx + 1}
                    </span>
                  </div>

                  <h4 className="font-display text-2xl font-bold text-ink">{project.name}</h4>
                  <p className="text-sm font-medium text-inkMuted mt-1">{project.tagline}</p>
                  <p className="text-sm text-inkMuted/90 mt-4 leading-relaxed">{project.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-ink/10 flex items-center justify-between text-xs font-mono text-ink">
                  <span>{project.stats[0].value}</span>
                  <span className="font-semibold group-hover:translate-x-1 transition-transform">
                    Open Showcase →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
