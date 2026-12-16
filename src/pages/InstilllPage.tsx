import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Wind } from "lucide-react";
import { getProjectBySlug } from "../data/projects";
import { ProjectPageLayout } from "../components/project/ProjectPageLayout";

const LIVING_THEMES = [
  { code: "MS", name: "Midnight Sage", bg: "linear-gradient(135deg, #091210, #134E4A)", text: "#CCFBF1" },
  { code: "OA", name: "Ocean Abyss", bg: "linear-gradient(135deg, #082F49, #0E7490)", text: "#E0F2FE" },
  { code: "CD", name: "Cosmic Dusk", bg: "linear-gradient(135deg, #2E1065, #9D174D)", text: "#FCE7F3" },
  { code: "ZR", name: "Zen Sand", bg: "linear-gradient(135deg, #E7E5E4, #D6D3D1)", text: "#1C1917" },
  { code: "CW", name: "Clean White", bg: "linear-gradient(135deg, #F8FAFC, #E2E8F0)", text: "#0F172A" },
];

export const InstilllPage: React.FC = () => {
  const project = getProjectBySlug("instilll")!;
  const [selected, setSelected] = useState(LIVING_THEMES[0]);
  const [breathing, setBreathing] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const demo = (
    <div className="comic-card rounded-2xl overflow-hidden">
      <div
        style={{ background: selected.bg, color: selected.text }}
        className="p-8 sm:p-12 transition-all duration-500 flex flex-col items-center justify-center text-center min-h-[280px]"
      >
        <motion.div
          animate={
            breathing && !prefersReducedMotion
              ? { scale: [1, 1.38, 1.38, 1] }
              : { scale: 1 }
          }
          transition={
            breathing && !prefersReducedMotion
              ? { repeat: Infinity, duration: 8, ease: "easeInOut" }
              : { duration: 0.3 }
          }
          className="w-24 h-24 rounded-full border-2 border-current flex items-center justify-center backdrop-blur-sm bg-white/10 mb-6"
        >
          <Wind className="w-8 h-8" />
        </motion.div>

        <div className="font-mono text-xs uppercase tracking-widest opacity-80">
          Living Theme · {selected.code}
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1">{selected.name}</h3>

        <button
          type="button"
          onClick={() => setBreathing((b) => !b)}
          className="mt-5 px-4 py-2 rounded-full border border-current text-xs font-mono uppercase tracking-wider hover:bg-white/15 transition-colors"
        >
          {breathing ? "Pause Breath Orb" : "Start Box Breath Preview"}
        </button>
      </div>

      <div className="bg-white p-4 flex flex-wrap items-center justify-center gap-2 border-t-2 border-ink">
        {LIVING_THEMES.map((theme) => (
          <button
            key={theme.code}
            type="button"
            onClick={() => setSelected(theme)}
            className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all border ${
              selected.code === theme.code
                ? "bg-ink text-white border-ink"
                : "bg-paper text-ink border-zinc-300 hover:border-ink"
            }`}
          >
            {theme.code} · {theme.name}
          </button>
        ))}
      </div>
    </div>
  );

  return <ProjectPageLayout project={project} interactiveDemo={demo} />;
};
