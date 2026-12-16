import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ZYPBYTE_PROJECTS } from "../../data/projects";
import { SketchCharacter } from "../comic/SketchCharacter";
import { SpeechBubble } from "../comic/SpeechBubble";
import {
  staggerContainer,
  fadeUpItem,
  tactileCardHover,
  useTactileTilt,
  EASE_SILK,
} from "../../lib/motion";
import { playSfx } from "../../lib/sfx";

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const stageTilt = useTactileTilt(4, Boolean(prefersReducedMotion));

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 px-6 bg-tactile-desk overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Editorial Pitch */}
          <motion.div
            variants={staggerContainer}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              variants={fadeUpItem}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full skeuo-badge text-xs font-mono font-semibold uppercase tracking-wider text-ink"
            >
              <span className="skeuo-led bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              ZypByte Pvt. Ltd. · Independent Product Studio
            </motion.div>

            <motion.h1
              variants={fadeUpItem}
              className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-ink leading-[1.02]"
            >
              Tactile craft.
              <br />
              <span className="inline-block px-4 py-1 mt-2 rounded-2xl bg-gradient-to-b from-[#FDE047] to-[#EAB308] border border-[#B47B04]/50 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.75),0_6px_16px_-4px_rgba(161,98,7,0.3)] -rotate-1">
                Playful 2D soul.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUpItem}
              className="text-lg sm:text-xl text-inkMuted max-w-xl leading-relaxed"
            >
              We design and engineer focused web and Android products—spanning 60 FPS wellness worlds, 147 instant arcade games, local-first privacy tools, and terrain-driven travel discovery.
            </motion.p>

            <motion.div variants={fadeUpItem} className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/projects"
                onClick={() => playSfx("click")}
                className="inline-flex items-center px-6 py-3 rounded-full skeuo-btn-dark font-semibold text-sm"
              >
                Explore All 4 Products
              </Link>

              <Link
                to="/lab"
                onClick={() => playSfx("click")}
                className="inline-flex items-center px-6 py-3 rounded-full skeuo-btn font-semibold text-sm"
              >
                Open The Browser Lab
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Animated Sketch Crew Welcome Panel (Preserved Pip & Mina) */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_SILK }}
            style={stageTilt.style}
            {...stageTilt.handlers}
            className="lg:col-span-5 skeuo-card rounded-3xl p-6"
          >
            <SpeechBubble tailSide="left" tag="Welcome to ZypByte" accentColor="#A3E635">
              Zero clutter, real tactile feel—explore our 4 flagship apps below or test-drive 4 playable prototypes in The Lab.
            </SpeechBubble>
            <div className="mt-6 pt-4 rounded-2xl skeuo-well flex items-end justify-around pb-3">
              <SketchCharacter character="pip" pose="wave" size={124} />
              <SketchCharacter character="mina" pose="point" size={124} />
            </div>
          </motion.div>
        </div>

        {/* Instant 4-Product Tactile Strip */}
        <motion.div
          variants={staggerContainer}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          animate="visible"
          className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {ZYPBYTE_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.slug}
              variants={fadeUpItem}
              whileHover={prefersReducedMotion ? undefined : tactileCardHover}
            >
              <Link
                to={project.path}
                onClick={() => playSfx("click")}
                className="block h-full skeuo-card skeuo-card-interactive rounded-2xl p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    style={{ backgroundColor: project.secondaryHex }}
                    className="font-mono text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-md border border-ink/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] text-ink"
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[11px] text-inkMuted px-2 py-0.5 rounded-full skeuo-well">
                    {project.stats[0].value}
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-ink">{project.name}</h2>
                <p className="text-xs text-inkMuted mt-1.5 line-clamp-2 leading-relaxed">
                  {project.tagline}
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <hr className="skeuo-divider max-w-6xl mx-auto mt-16 sm:mt-20" />
    </section>
  );
};
