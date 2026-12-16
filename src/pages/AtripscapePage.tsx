import React, { useState } from "react";
import { motion } from "framer-motion";
import { Compass, Dices } from "lucide-react";
import { getProjectBySlug } from "../data/projects";
import { ProjectPageLayout } from "../components/project/ProjectPageLayout";

const TERRAINS = [
  {
    id: "HIKING",
    label: "Hiking",
    bg: "#ECFDF5",
    accent: "#10B981",
    trip: "Dolomites Cloudline Traverse",
    place: "Seceda & Cortina, Italy · 6 Days",
    note: "High-altitude rifugios, dramatic limestone spires, and sunset espresso above the clouds.",
  },
  {
    id: "WATER",
    label: "Water",
    bg: "#ECFEFF",
    accent: "#22D3EE",
    trip: "Milos Sea Caves & Kayak Odyssey",
    place: "Cyclades Islands, Greece",
    note: "Kayaking inside glowing turquoise sea arches and hidden volcanic coves.",
  },
  {
    id: "DESERT",
    label: "Desert",
    bg: "#FFFBEB",
    accent: "#F59E0B",
    trip: "Erg Chebbi Starlight Caravan",
    place: "Merzouga & Atlas, Morocco",
    note: "Golden sand ridges at dusk and the quietest stargazing horizon on Earth.",
  },
  {
    id: "SNOW",
    label: "Snow",
    bg: "#F0F9FF",
    accent: "#38BDF8",
    trip: "Lofoten Arctic Peaks & Aurora",
    place: "Reine & Svolvær, Norway",
    note: "Arctic cold plunges followed by emerald aurora dancing over fjord peaks.",
  },
  {
    id: "FOREST",
    label: "Forest",
    bg: "#F0FDF4",
    accent: "#22C55E",
    trip: "Yakushima Moss Forest Immersion",
    place: "Yakushima Island, Japan",
    note: "Ancient cedar groves, misty boardwalk trails, and tranquil cedar valleys.",
  },
];

export const AtripscapePage: React.FC = () => {
  const project = getProjectBySlug("atripscape")!;
  const [activeIdx, setActiveIdx] = useState(0);
  const current = TERRAINS[activeIdx];

  const rollDice = () => {
    let next = activeIdx;
    while (next === activeIdx) {
      next = Math.floor(Math.random() * TERRAINS.length);
    }
    setActiveIdx(next);
  };

  const demo = (
    <div className="comic-card rounded-2xl overflow-hidden">
      <motion.div
        key={current.id}
        initial={{ opacity: 0.4, scale: 0.99 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.28 }}
        style={{ backgroundColor: current.bg }}
        className="p-8 sm:p-10 transition-colors duration-300"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <span
            style={{ backgroundColor: current.accent }}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase px-3 py-1 rounded-md border border-ink text-ink"
          >
            <Compass className="w-3.5 h-3.5" />
            Terrain · {current.label}
          </span>

          <button
            type="button"
            onClick={rollDice}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-ink text-xs font-mono font-bold shadow-comic-sm hover:-translate-y-0.5 active:translate-y-0 transition-transform"
          >
            <Dices className="w-4 h-4" />
            Roll the Dice
          </button>
        </div>

        <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">{current.trip}</h3>
        <p className="font-mono text-xs text-inkMuted mt-1">{current.place}</p>
        <p className="text-base text-ink/85 mt-4 max-w-2xl leading-relaxed">{current.note}</p>
      </motion.div>

      <div className="bg-white p-4 flex flex-wrap items-center justify-center gap-2 border-t-2 border-ink">
        {TERRAINS.map((t, idx) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-colors ${
              idx === activeIdx
                ? "bg-ink text-white border-ink"
                : "bg-paper text-ink border-zinc-300 hover:border-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );

  return <ProjectPageLayout project={project} interactiveDemo={demo} />;
};
