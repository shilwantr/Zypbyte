import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getProjectBySlug } from "../data/projects";
import { ProjectPageLayout } from "../components/project/ProjectPageLayout";
import { SegmentedPillGroup } from "../components/ui/SegmentedPillGroup";
import { playSfx } from "../lib/sfx";

const LIVING_THEMES = [
  { code: "MS", name: "Midnight Sage", bg: "linear-gradient(135deg, #091210, #134E4A)", text: "#CCFBF1" },
  { code: "OA", name: "Ocean Abyss", bg: "linear-gradient(135deg, #082F49, #0E7490)", text: "#E0F2FE" },
  { code: "CD", name: "Cosmic Dusk", bg: "linear-gradient(135deg, #2E1065, #9D174D)", text: "#FCE7F3" },
  { code: "ZR", name: "Zen Sand", bg: "linear-gradient(135deg, #E7E5E4, #D6D3D1)", text: "#1C1917" },
  { code: "CW", name: "Clean White", bg: "linear-gradient(135deg, #F8FAFC, #E2E8F0)", text: "#0F172A" },
];

const BREATH_PHASES = ["Inhale", "Hold", "Exhale", "Hold"] as const;

export const InstilllPage: React.FC = () => {
  const project = getProjectBySlug("instilll")!;
  const [selected, setSelected] = useState(LIVING_THEMES[0]);
  const [breathing, setBreathing] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!breathing) {
      setPhaseIndex(0);
      return;
    }
    const id = window.setInterval(() => {
      setPhaseIndex((prev) => (prev + 1) % BREATH_PHASES.length);
    }, 2000);
    return () => window.clearInterval(id);
  }, [breathing]);

  const demo = (
    <div className="skeuo-card rounded-3xl overflow-hidden">
      <div
        style={{ background: selected.bg, color: selected.text }}
        className="p-8 sm:p-12 transition-all duration-500 flex flex-col items-center justify-center text-center min-h-[290px]"
      >
        {/* Translucent Glassmorphic / Skeuomorphic Breathing Sphere */}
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
          className="w-28 h-28 rounded-full border border-white/35 flex items-center justify-center backdrop-blur-md bg-white/15 shadow-[inset_0_4px_12px_rgba(255,255,255,0.45),0_12px_28px_rgba(0,0,0,0.28)] mb-6"
        >
          <span className="font-mono text-[11px] uppercase tracking-widest font-bold">
            {breathing ? BREATH_PHASES[phaseIndex] : "Ready"}
          </span>
        </motion.div>

        <div className="font-mono text-xs uppercase tracking-widest opacity-80">
          Living Theme · {selected.code}
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1">{selected.name}</h3>

        <button
          type="button"
          onClick={() => {
            playSfx("chime");
            setBreathing((b) => !b);
          }}
          className="mt-5 px-5 py-2 rounded-full border border-current/50 bg-white/10 backdrop-blur-sm text-xs font-mono uppercase tracking-wider hover:bg-white/20 active:scale-95 transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
        >
          {breathing ? "Pause Breath Orb" : "Start Box Breath Preview"}
        </button>
      </div>

      <div className="bg-[#EFEAE0] p-4 flex flex-wrap items-center justify-center gap-2 border-t border-ink/15">
        <SegmentedPillGroup
          layoutGroupId="instilll-theme"
          surface="light"
          value={selected.code}
          onChange={(code) => {
            const found = LIVING_THEMES.find((t) => t.code === code);
            if (found) setSelected(found);
          }}
          options={LIVING_THEMES.map((t) => ({
            value: t.code,
            label: `${t.code} · ${t.name}`,
          }))}
        />
      </div>
    </div>
  );

  return <ProjectPageLayout project={project} interactiveDemo={demo} />;
};
