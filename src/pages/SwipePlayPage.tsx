import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp, ChevronDown } from "lucide-react";
import { getProjectBySlug } from "../data/projects";
import { ProjectPageLayout } from "../components/project/ProjectPageLayout";
import { SegmentedPillGroup } from "../components/ui/SegmentedPillGroup";
import { playSfx } from "../lib/sfx";

type PresetId = "MANGA_PAPER" | "NOIR_INK" | "NEO_BRUTALIST";

const PRESETS: Record<PresetId, { label: string; bg: string; text: string; accent: string }> = {
  MANGA_PAPER: { label: "Manga Paper", bg: "#E3E6EC", text: "#2D3138", accent: "#E5B94C" },
  NOIR_INK: { label: "Noir Ink", bg: "#16181D", text: "#FAFAFA", accent: "#00E5FF" },
  NEO_BRUTALIST: { label: "Neo-Brutalist", bg: "#ECEEF1", text: "#2D3138", accent: "#C4653E" },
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
  const isNoir = preset === "NOIR_INK";

  const step = (dir: number) => {
    playSfx("step");
    setIndex((prev) => (prev + dir + FEATURED_GAMES.length) % FEATURED_GAMES.length);
  };

  const demo = (
    <div className="hw-panel rounded-[28px] overflow-hidden">
      <div
        style={{ backgroundColor: theme.bg, color: theme.text }}
        className="p-8 sm:p-10 transition-colors duration-300 flex flex-col items-center"
      >
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={game.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className={`rounded-2xl p-6 ${isNoir ? "hw-chassis-dark text-white" : "hw-panel text-ink"}`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full hw-well text-ink">
                  <span
                    style={{ backgroundColor: theme.accent }}
                    className="w-2 h-2 rounded-full"
                  />
                  {game.burst}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest opacity-65">
                  #{String(index + 1).padStart(2, "0")}
                </span>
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
              className="hw-btn px-4 py-1.5 rounded-full text-xs font-mono font-semibold inline-flex items-center gap-1"
            >
              <ChevronUp className="w-4 h-4" /> Prev Game
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="hw-btn px-4 py-1.5 rounded-full text-xs font-mono font-semibold inline-flex items-center gap-1"
            >
              Next Game <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Comic Theme Preset Bar */}
      <div className="bg-[#F3F5F8] p-4 flex flex-wrap items-center justify-center gap-2 border-t border-ink/10">
        <SegmentedPillGroup<PresetId>
          layoutGroupId="swipeplay-preset"
          surface="light"
          value={preset}
          onChange={setPreset}
          options={(Object.keys(PRESETS) as PresetId[]).map((key) => ({
            value: key,
            label: PRESETS[key].label,
          }))}
        />
      </div>
    </div>
  );

  return <ProjectPageLayout project={project} interactiveDemo={demo} />;
};
