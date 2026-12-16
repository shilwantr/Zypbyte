import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles, Zap } from "lucide-react";
import { SketchCharacter } from "../comic/SketchCharacter";
import { SpeechBubble } from "../comic/SpeechBubble";
import { StudioManifestoAndEcosystem } from "./StudioManifestoAndEcosystem";
import { ZYPBYTE_PROJECTS } from "../../data/projects";

const STUDIO_CONCEPTS = [
  {
    id: "physics",
    icon: Zap,
    speaker: "pip" as const,
    pose: "idea" as const,
    tag: "Concept 01 · Tactile Motion",
    title: "60 FPS Physics Over Static Screens",
    dialogue:
      "Every ZypByte product starts with feel—whether it's a water ripple responding to your cursor, 147 Compose Canvas games, or a breathing orb that paces your lungs.",
    accent: "#FACC15",
  },
  {
    id: "minimal-comic",
    icon: Sparkles,
    speaker: "mina" as const,
    pose: "point" as const,
    tag: "Concept 02 · Minimal + 2D Soul",
    title: "Clean Architecture, Playful Personality",
    dialogue:
      "We keep every project page ultra-minimal so the craft breathes—then drop in 2D sketch characters and crisp ink frames right where a human explanation helps most.",
    accent: "#38BDF8",
  },
  {
    id: "ecosystems",
    icon: Layers,
    speaker: "pip" as const,
    pose: "celebrate" as const,
    tag: "Concept 03 · Cross-Platform Craft",
    title: "Web Shaders & Native Android Systems",
    dialogue:
      "From React + HTML5 Canvas web ecosystems like inSTILLL to native Jetpack Compose apps like SwipePlay and atripscape., everything is built to ship fast and feel unforgettable.",
    accent: "#34D399",
  },
];

export const ComicStorySection: React.FC = () => {
  return (
    <div className="relative bg-paper bg-halftone border-t-2 border-ink">
      {/* Section 1: Sketch Crew Dialogue Walkthrough */}
      <section className="max-w-5xl mx-auto px-6 py-24 sm:py-32">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] px-3 py-1 bg-white border-2 border-ink shadow-comic-sm mb-4">
            Welcome to the 2D Sketchbook
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight">
            How ZypByte Thinks About Software
          </h2>
          <p className="mt-4 text-inkMuted text-base sm:text-lg">
            The water has cleared off the glass. Here is what powers every app in our repo—explained by Pip &amp; Mina.
          </p>
        </div>

        <div className="space-y-16">
          {STUDIO_CONCEPTS.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const Icon = item.icon;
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
                    <p className="font-display font-bold text-lg sm:text-xl text-ink mb-2 flex items-center gap-2">
                      <Icon className="w-5 h-5 shrink-0" />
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

      {/* Section 3: 2D Comic Project Directory Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-inkMuted">
              Explore Each Repo Page
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink mt-1">
              Jump Into a Project
            </h3>
          </div>
          <p className="text-sm text-inkMuted max-w-sm">
            Each project opens its own minimal, focused showcase page with live interactive previews and sketch notes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ZYPBYTE_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
            >
              <Link
                to={project.path}
                className="group comic-card rounded-2xl p-6 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      style={{ backgroundColor: project.secondaryHex }}
                      className="font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-ink text-ink"
                    >
                      0{idx + 1} · {project.slug}
                    </span>
                    <span className="w-8 h-8 rounded-full border-2 border-ink flex items-center justify-center group-hover:bg-ink group-hover:text-white transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <h4 className="font-display text-2xl font-bold text-ink">{project.name}</h4>
                  <p className="text-sm font-medium text-inkMuted mt-1">{project.tagline}</p>
                  <p className="text-sm text-inkMuted/90 mt-4 leading-relaxed">{project.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-200 flex items-center justify-between text-xs font-mono text-ink">
                  <span>{project.stats[0].value}</span>
                  <span className="font-semibold group-hover:translate-x-1 transition-transform">
                    View Page →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Minimal Comic Footer */}
      <footer className="border-t-2 border-ink bg-white py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-inkMuted">
          <div className="flex items-center gap-2.5 font-display font-bold text-ink text-base">
            <img
              src="/logo-64.png"
              alt="ZypByte Pvt. Ltd. logo"
              width={28}
              height={28}
              className="w-7 h-7 rounded-lg border border-ink object-cover"
            />
            <span>
              ZypByte Pvt. Ltd.{" "}
              <span className="font-normal text-inkMuted">· Interactive Product Studio</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-xs">
            <Link to="/projects" className="hover:text-ink transition-colors">
              /projects
            </Link>
            <Link to="/lab" className="hover:text-ink transition-colors">
              /lab
            </Link>
            <Link to="/about" className="hover:text-ink transition-colors">
              /about
            </Link>
            <Link to="/craft" className="hover:text-ink transition-colors">
              /craft
            </Link>
            <Link to="/faq" className="hover:text-ink transition-colors">
              /faq
            </Link>
            <Link to="/contact" className="hover:text-ink transition-colors">
              /contact
            </Link>
            <Link to="/privacy-policy" className="hover:text-ink transition-colors">
              /privacy-policy
            </Link>
            <Link to="/terms" className="hover:text-ink transition-colors">
              /terms
            </Link>
            {ZYPBYTE_PROJECTS.map((p) => (
              <Link key={p.slug} to={p.path} className="hover:text-ink transition-colors">
                /{p.slug}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};
