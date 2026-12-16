import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  STUDIO_PREMISE_LINES,
  STUDIO_PRINCIPLES,
  ECOSYSTEM_NODES,
  UPCOMING_PRODUCTS,
  LAB_EXPERIMENTS,
} from "../../data/romalabsMergedData";

export const StudioManifestoAndEcosystem: React.FC = () => {
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="max-w-6xl mx-auto px-6 space-y-28 pb-24">
      {/* 1. Kinetic Blur-Reveal Premise */}
      <section className="py-12 border-y-2 border-ink">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-inkMuted mb-8">
          ✳ Small Team. Serious Technology. Beautiful Products.
        </div>
        <div className="space-y-2">
          {STUDIO_PREMISE_LINES.map((line, i) => (
            <motion.div
              key={line}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0.12, filter: "blur(8px)", y: 28 }
              }
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`font-display text-4xl sm:text-6xl font-bold tracking-tight leading-none ${
                i === 1 || i === 3
                  ? "text-transparent [-webkit-text-stroke:2px_#18181B]"
                  : "text-ink"
              }`}
            >
              {line}
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2. Three Core Studio Principles */}
      <section>
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-inkMuted">
            What Guides Us
          </span>
          <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink mt-1">
            Built <span className="italic font-normal">Differently.</span>
          </h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {STUDIO_PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
              className="comic-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between font-mono text-xs text-inkMuted mb-6">
                <span>{item.number} / 03</span>
                <span className="text-lg text-ink">{item.symbol}</span>
              </div>
              <div>
                <h4 className="font-display text-2xl font-bold text-ink">{item.name}</h4>
                <p className="text-sm text-inkMuted mt-2 leading-relaxed">{item.statement}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Interactive 8-Node ZypByte Ecosystem Constellation */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-inkMuted">
              Connected Thinking
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink mt-1">
              One Studio. <span className="italic font-normal">Many Possibilities.</span>
            </h3>
          </div>
          <p className="text-sm text-inkMuted max-w-xs">
            Not one app—an expanding universe of useful technology. Hover or tap any node.
          </p>
        </div>

        <div
          onPointerLeave={() => setActiveNode(null)}
          className="relative h-[420px] sm:h-[460px] rounded-3xl bg-white border-2 border-ink shadow-comic overflow-hidden bg-halftone"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {ECOSYSTEM_NODES.map((node, i) => (
              <line
                key={node.label}
                x1="50"
                y1="50"
                x2={node.x}
                y2={node.y}
                stroke="#18181B"
                strokeWidth={activeNode === i ? "0.6" : "0.28"}
                strokeOpacity={activeNode === null || activeNode === i ? 0.65 : 0.14}
              />
            ))}
          </svg>

          {/* Center ZypByte Core */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-5 py-3 rounded-full bg-ink text-white border-2 border-ink text-center shadow-lg flex items-center gap-2.5">
            <img
              src="/logo-64.png"
              alt="ZypByte logo"
              width={28}
              height={28}
              className="w-7 h-7 rounded-full border border-white/30 object-cover"
            />
            <div className="text-left">
              <div className="font-display font-bold text-sm tracking-tight">ZYPBYTE</div>
              <div className="font-mono text-[9px] uppercase tracking-widest text-sky-300">
                Pvt. Ltd.
              </div>
            </div>
          </div>

          {/* Orbiting Interactive Nodes */}
          {ECOSYSTEM_NODES.map((node, i) => {
            const isSelected = activeNode === i;
            return (
              <button
                key={node.label}
                type="button"
                onPointerEnter={() => setActiveNode(i)}
                onFocus={() => setActiveNode(i)}
                onClick={() => setActiveNode(isSelected ? null : i)}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full font-mono text-[10px] sm:text-xs font-bold border-2 border-ink transition-all ${
                  isSelected
                    ? "bg-[#FACC15] text-ink scale-110 shadow-comic-sm z-20"
                    : "bg-white text-ink hover:bg-sky-50 z-10"
                }`}
              >
                {node.label}
              </button>
            );
          })}

          {/* Live Caption Strip */}
          <motion.div
            key={activeNode ?? "idle"}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto bg-white border-2 border-ink rounded-xl px-4 py-2.5 shadow-comic-sm"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-inkMuted block">
              {activeNode !== null
                ? `FIELD / 0${activeNode + 1} · ${ECOSYSTEM_NODES[activeNode].label}`
                : "FIELD / 00"}
            </span>
            <p className="text-sm font-medium text-ink">
              {activeNode !== null
                ? ECOSYSTEM_NODES[activeNode].detail
                : "Select any field to explore ZypByte's thinking."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4. Upcoming Products & From The Lab */}
      <section className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-inkMuted">
            On The Horizon
          </span>
          <h3 className="font-display text-3xl font-bold text-ink">Upcoming Products</h3>
          <div className="space-y-3 pt-2">
            {UPCOMING_PRODUCTS.map((p) => (
              <div
                key={p.number}
                className="bg-white border border-zinc-200 hover:border-ink rounded-xl p-4 transition-colors"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-inkMuted">
                  <span>
                    {p.number} · {p.category}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-zinc-100 text-ink font-semibold">
                    {p.status}
                  </span>
                </div>
                <div className="font-display text-lg font-bold text-ink mt-1">{p.name}</div>
                <p className="text-xs text-inkMuted mt-1">{p.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-inkMuted">
                Work In Progress
              </span>
              <h3 className="font-display text-3xl font-bold text-ink">From The Lab</h3>
            </div>
            <Link
              to="/lab"
              className="comic-card px-4 py-2 rounded-full text-xs font-mono font-bold inline-flex items-center gap-1.5"
            >
              Play 4 Lab Games <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-zinc-200 border-y-2 border-ink bg-white rounded-2xl overflow-hidden">
            {LAB_EXPERIMENTS.map((exp) => (
              <div
                key={exp.number}
                className="px-5 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:bg-paper transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-inkMuted">{exp.number}</span>
                  <span className="font-display font-bold text-base text-ink w-32">
                    {exp.name}
                  </span>
                  <span className="text-sm text-inkMuted">{exp.detail}</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-ink bg-[#FAF9F6] text-ink shrink-0">
                  {exp.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
