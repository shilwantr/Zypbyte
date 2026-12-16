import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gamepad2, ChevronUp, ChevronDown } from "lucide-react";
import { getProjectBySlug } from "../data/projects";
import { ProjectPageLayout } from "../components/project/ProjectPageLayout";

type PresetId = "MANGA_PAPER" | "NOIR_INK" | "NEO_BRUTALIST";

const PRESETS: Record<PresetId, { label: string; bg: string; card: string; text: string; accent: string }> = {
  MANGA_PAPER: { label: "Manga Paper", bg: "#FAF9F6", card: "#FFFFFF", text: "#18181B", accent: "#FACC15" },
  NOIR_INK: { label: "Noir Ink", bg: "#09090B", card: "#18181B", text: "#FAFAFA", accent: "#00E5FF" },
  NEO_BRUTALIST: { label: "Neo-Brutalist", bg: "#FEF08A", card: "#FFFFFF", text: "#09090B", accent: "#FF5A5F" },
};

const FEATURED_GAMES = [
  { title: "Sky Bridge", subtitle: "Tilt to balance · 2.5D bridge over water", burst: "SPLASH!" },
  { title: "Sphere Sprint", subtitle: "Infinite 2.5D courses · sweepers & bounce chasms", burst: "SPRINT!" },
  { title: "Moto Stunt", subtitle: "Gas, brake & flips · Infinite 2D stunt tracks", burst: "FLIP!" },
  { title: "Chain Reaction", subtitle: "Atomic takeover · 1P vs AI & 2-4P Local", burst: "BOOM!" },
  { title: "Mono Carrom", subtitle: "Slide & Strike · 1P & 2P Modes", burst: "STRIKE!" },
];

export const SwipePlayPage: React.FC = () => {
  const project = getProjectBySlug("swipeplay")!;
  const [preset, setPreset] = useState<PresetId>("MANGA_PAPER");
  const [index, setIndex] = useState(0);

  const theme = PRESETS[preset];
  const game = FEATURED_GAMES[index];

  const step = (dir: number) => {
    setIndex((prev) => (prev + dir + FEATURED_GAMES.length) % FEATURED_GAMES.length);
  };

  const demo = (
    <div className="comic-card rounded-2xl overflow-hidden">
      <div
        style={{ backgroundColor: theme.bg, color: theme.text }}
        className="p-8 sm:p-10 transition-colors duration-300 flex flex-col items-center"
      >
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={game.title}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -26 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              style={{ backgroundColor: theme.card, color: theme.text }}
              className="rounded-2xl border-2 border-ink p-6 shadow-comic"
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  style={{ backgroundColor: theme.accent }}
                  className="font-mono text-xs font-bold px-2.5 py-0.5 rounded border border-ink text-ink"
                >
                  {game.burst}
                </span>
                <Gamepad2 className="w-5 h-5 opacity-70" />
              </div>

              <h3 className="font-display text-2xl font-bold">{game.title}</h3>
              <p className="text-sm opacity-75 mt-1">{game.subtitle}</p>
              <div className="mt-5 font-mono text-[11px] uppercase tracking-wider opacity-60">
                Feed Card {index + 1} of 147 Playable Titles
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              className="px-3.5 py-1.5 rounded-full bg-white text-ink border-2 border-ink text-xs font-mono font-semibold inline-flex items-center gap-1 hover:-translate-y-0.5 transition-transform"
            >
              <ChevronUp className="w-4 h-4" /> Prev Game
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="px-3.5 py-1.5 rounded-full bg-white text-ink border-2 border-ink text-xs font-mono font-semibold inline-flex items-center gap-1 hover:translate-y-0.5 transition-transform"
            >
              Next Game <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Comic Theme Preset Bar */}
      <div className="bg-white p-4 flex flex-wrap items-center justify-center gap-2 border-t-2 border-ink">
        {(Object.keys(PRESETS) as PresetId[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setPreset(key)}
            className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-colors ${
              preset === key
                ? "bg-ink text-white border-ink"
                : "bg-paper text-ink border-zinc-300 hover:border-ink"
            }`}
          >
            {PRESETS[key].label}
          </button>
        ))}
      </div>
    </div>
  );

  return <ProjectPageLayout project={project} interactiveDemo={demo} />;
};
