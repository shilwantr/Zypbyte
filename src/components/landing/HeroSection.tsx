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
  const stageTilt = useTactileTilt(3.5, Boolean(prefersReducedMotion));

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 px-6 bg-hw-canvas overflow-hidden">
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
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full hw-badge text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-ink"
            >
              <span className="w-2 h-2 rounded-full bg-copper shadow-[0_0_6px_rgba(196,101,62,0.45)]" />
              ZypByte Pvt. Ltd. · Independent Product Studio
            </motion.div>

            <motion.h1
              variants={fadeUpItem}
              className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-ink leading-[1.03]"
            >
              Tactile craft.
              <br />
              <span className="inline-block px-4 py-1 mt-2 rounded-2xl hw-panel text-ink">
                Playful <span className="text-copper">2D</span> soul.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUpItem}
              className="text-lg sm:text-xl text-inkMuted max-w-xl leading-relaxed"
            >
              We design and engineer precision web and Android products—spanning 60 FPS wellness worlds, 147 instant arcade games, local-first privacy utilities, and terrain-driven travel discovery.
            </motion.p>

            <motion.div variants={fadeUpItem} className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/projects"
                onClick={() => playSfx("click")}
                className="inline-flex items-center px-6 py-3 rounded-full hw-btn-dark font-semibold text-sm"
              >
                Explore All 4 Products
              </Link>

              <Link
                to="/lab"
                onClick={() => playSfx("click")}
                className="inline-flex items-center px-6 py-3 rounded-full hw-btn font-semibold text-sm"
              >
                Open The Browser Lab
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Sculpted Module with Preserved Pip & Mina */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_SILK }}
            style={stageTilt.style}
            {...stageTilt.handlers}
            className="lg:col-span-5 hw-panel rounded-[28px] p-6"
          >
            <SpeechBubble tailSide="left" tag="Studio Deck · 01" accentColor="#C4653E">
              Zero clutter, real tactile feel—inspect our 4 flagship products below or test 4 live prototypes in The Lab.
            </SpeechBubble>
            <div className="mt-5 pt-4 rounded-2xl hw-screen flex items-end justify-around pb-3">
              <SketchCharacter character="pip" pose="wave" size={122} />
              <SketchCharacter character="mina" pose="point" size={122} />
            </div>
          </motion.div>
        </div>

        {/* 4-Module Hardware Strip */}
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
                className="block h-full hw-panel hw-panel-interactive rounded-[22px] p-5"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full hw-well text-ink">
                    MOD 0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-inkMuted">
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
      <hr className="hw-divider max-w-6xl mx-auto mt-16 sm:mt-20" />
    </section>
  );
};
