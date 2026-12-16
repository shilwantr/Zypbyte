import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getProjectBySlug } from "../data/projects";
import { ProjectPageLayout } from "../components/project/ProjectPageLayout";
import { SegmentedPillGroup } from "../components/ui/SegmentedPillGroup";
import { HardwareToggle } from "../components/ui/HardwareControls";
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
    <div className="hw-panel rounded-[28px] overflow-hidden">
      <div
        style={{ background: selected.bg, color: selected.text }}
        className="p-8 sm:p-12 transition-all duration-500 flex flex-col items-center justify-center text-center min-h-[290px]"
      >
        {/* Sculpted Translucent Alabaster Breathing Sphere */}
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
          className="w-28 h-28 rounded-full border border-white/40 flex items-center justify-center backdrop-blur-md bg-white/15 shadow-[inset_0_3px_10px_rgba(255,255,255,0.5),0_14px_30px_rgba(0,0,0,0.28)] mb-6"
        >
          <span className="font-mono text-[11px] uppercase tracking-widest font-bold">
            {breathing ? BREATH_PHASES[phaseIndex] : "Ready"}
          </span>
        </motion.div>

        <div className="font-mono text-xs uppercase tracking-widest opacity-80">
          Living Theme · {selected.code}
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1">{selected.name}</h3>
      </div>

      <div className="bg-[#F3F5F8] p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10">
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

        <HardwareToggle
          label="BREATH"
          checked={breathing}
          onChange={(next) => {
            if (next) playSfx("chime");
            setBreathing(next);
          }}
        />
      </div>
    </div>
  );

  return <ProjectPageLayout project={project} interactiveDemo={demo} />;
};
