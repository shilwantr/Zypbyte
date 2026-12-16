import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import { SEOHead } from "../components/seo/SEOHead";
import { getSeoRoute } from "../data/seoRoutes";
import { SketchCharacter } from "../components/comic/SketchCharacter";
import { SpeechBubble } from "../components/comic/SpeechBubble";
import { staggerContainer, fadeUpItem } from "../lib/motion";
import { Game2048 } from "../components/lab/game-2048";
import { GameRunner } from "../components/lab/game-runner";
import { GameMemory } from "../components/lab/game-memory";
import { GameReflex } from "../components/lab/game-reflex";

const LAB_GAMES = [
  {
    id: "2048",
    number: "001",
    title: "Tile Shift",
    tagline: "Merge matching tiles and climb your way to 2048.",
    hint: "ARROW KEYS / SWIPE",
    Component: Game2048,
  },
  {
    id: "runner",
    number: "002",
    title: "Lab Runner",
    tagline: "Jump the obstacles and outrun the lab as it speeds up.",
    hint: "TAP / CLICK / SPACE",
    Component: GameRunner,
  },
  {
    id: "memory",
    number: "003",
    title: "Signal Match",
    tagline: "Flip the nodes and find every matching pair.",
    hint: "TAP CARDS",
    Component: GameMemory,
  },
  {
    id: "reflex",
    number: "004",
    title: "Reflex Core",
    tagline: "Tap the instant the core ignites gold. Do not jump early.",
    hint: "TAP WHEN GOLD",
    Component: GameReflex,
  },
] as const;

type LabGameId = (typeof LAB_GAMES)[number]["id"];

export const LabPage: React.FC = () => {
  const [activeId, setActiveId] = useState<LabGameId | null>(null);
  const activeGame = LAB_GAMES.find((g) => g.id === activeId);
  const route = getSeoRoute("/lab")!;
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="bg-paper text-ink">
      <SEOHead route={route} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-20">
        <header className="mb-8 sm:mb-12">
          <span className="inline-block font-mono text-xs uppercase tracking-widest px-3 py-1 bg-[#FACC15] border-2 border-ink shadow-comic-sm mb-4">
            ZypByte Lab // 002 — Play
          </span>
          <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight">
            You Found <span className="italic font-normal">The Lab.</span>
          </h1>
          <p className="mt-4 text-lg text-inkMuted max-w-2xl">
            Curiosity is the beginning. Four small playable experiments from our workshop—built light, quick to learn, and playable on phone or desktop.
          </p>
        </header>

        <AnimatePresence mode="wait">
          {activeGame ? (
            <motion.section
              key={activeGame.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              className="comic-card rounded-2xl p-4 sm:p-8 bg-[#0B0B0A] text-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-6 mb-5 sm:mb-6 border-b border-zinc-800">
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full bg-white text-[#18181B] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] hover:bg-[#18181B] hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> All Experiments
                </button>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white">{activeGame.title}</h2>
                <span className="font-mono text-[11px] sm:text-xs text-zinc-400">{activeGame.hint}</span>
              </div>

              <div className="w-full flex justify-center">
                <activeGame.Component />
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="grid"
              variants={staggerContainer}
              initial={prefersReducedMotion ? "visible" : "hidden"}
              animate="visible"
              exit={{ opacity: 0 }}
              className="grid sm:grid-cols-2 gap-6"
            >
              {LAB_GAMES.map((g) => (
                <motion.button
                  key={g.id}
                  type="button"
                  onClick={() => setActiveId(g.id)}
                  variants={fadeUpItem}
                  className="comic-card rounded-2xl p-6 text-left flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-inkMuted mb-4">
                      <span>EXPERIMENT {g.number}</span>
                      <Gamepad2 className="w-4 h-4 text-ink group-hover:rotate-12 transition-transform" />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-ink">{g.title}</h2>
                    <p className="text-sm text-inkMuted mt-2 leading-relaxed">{g.tagline}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-zinc-200 flex items-center justify-between font-mono text-xs">
                    <span className="text-inkMuted">{g.hint}</span>
                    <span className="font-bold text-ink group-hover:translate-x-1 transition-transform">
                      PLAY →
                    </span>
                  </div>
                </motion.button>
              ))}
            </motion.section>
          )}
        </AnimatePresence>

        {/* 2D Sketch Character Cheer */}
        <section className="mt-16 flex flex-col sm:flex-row items-center gap-6">
          <SketchCharacter character="pip" pose="celebrate" size={126} />
          <SpeechBubble tailSide="left" tag="Workshop Note" accentColor="#38BDF8" className="flex-1">
            Every big ZypByte app starts as a small playable experiment like these four—test them right here in your browser!
          </SpeechBubble>
        </section>
      </main>
    </div>
  );
};
