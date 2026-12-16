import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles, Gamepad2 } from "lucide-react";
import { ZYPBYTE_PROJECTS } from "../../data/projects";
import { SketchCharacter } from "../comic/SketchCharacter";
import { SpeechBubble } from "../comic/SpeechBubble";
import { staggerContainer, fadeUpItem, comicCardHover } from "../../lib/motion";

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 px-6 bg-[#FAF9F6] bg-halftone border-b-2 border-[#18181B] overflow-hidden">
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
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] text-xs font-mono font-bold uppercase tracking-wider text-[#18181B]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#0EA5E9]" />
              ZypByte Pvt. Ltd. · Product Studio
            </motion.div>

            <motion.h1
              variants={fadeUpItem}
              className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[#18181B] leading-[0.98]"
            >
              Minimal craft.
              <br />
              <span className="inline-block bg-[#FACC15] px-3 py-0.5 mt-2 border-2 border-[#18181B] shadow-[5px_5px_0px_#18181B] -rotate-1">
                Playful 2D soul.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUpItem}
              className="text-lg sm:text-xl text-zinc-700 max-w-xl leading-relaxed"
            >
              ZypByte builds focused consumer apps across digital wellness, instant arcade gaming, local-first privacy, and adventure discovery.
            </motion.p>

            <motion.div variants={fadeUpItem} className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#18181B] text-white font-semibold text-sm border-2 border-[#18181B] shadow-[4px_4px_0px_#0EA5E9] hover:-translate-y-0.5 active:translate-y-0 transition-transform"
              >
                Explore All 4 Products
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/lab"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#18181B] font-semibold text-sm border-2 border-[#18181B] shadow-[4px_4px_0px_#18181B] hover:-translate-y-0.5 active:translate-y-0 transition-transform"
              >
                <Gamepad2 className="w-4 h-4 text-[#0EA5E9]" />
                Play in The Lab
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Animated Sketch Crew Welcome Panel */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 bg-white border-2 border-[#18181B] rounded-3xl p-6 shadow-[6px_6px_0px_#18181B]"
          >
            <SpeechBubble tailSide="left" tag="Welcome to ZypByte" accentColor="#A3E635">
              Zero clutter, instant speed—pick any of our 4 flagship apps below or jump straight into our playable browser Lab!
            </SpeechBubble>
            <div className="mt-6 flex items-end justify-around">
              <SketchCharacter character="pip" pose="wave" size={126} />
              <SketchCharacter character="mina" pose="point" size={126} />
            </div>
          </motion.div>
        </div>

        {/* Instant 4-Product Interactive Strip */}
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
              whileHover={prefersReducedMotion ? undefined : comicCardHover}
            >
              <Link
                to={project.path}
                className="block h-full bg-white border-2 border-[#18181B] rounded-2xl p-5 shadow-[4px_4px_0px_#18181B] hover:shadow-[6px_6px_0px_#18181B] transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    style={{ backgroundColor: project.secondaryHex }}
                    className="font-mono text-[11px] font-bold uppercase px-2 py-0.5 rounded border border-[#18181B] text-[#18181B]"
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-600">{project.stats[0].value}</span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#18181B]">{project.name}</h2>
                <p className="text-xs text-zinc-600 mt-1 line-clamp-2">{project.tagline}</p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
