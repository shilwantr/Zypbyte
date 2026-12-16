import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  STUDIO_PREMISE_LINES,
  STUDIO_PRINCIPLES,
  ECOSYSTEM_NODES,
  UPCOMING_PRODUCTS,
  LAB_EXPERIMENTS,
} from "../../data/romalabsMergedData";
import { VIEWPORT_SAFE, EASE_SILK, SPRING_SNAPPY } from "../../lib/motion";
import { playSfx } from "../../lib/sfx";

export const StudioManifestoAndEcosystem: React.FC = () => {
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleSelectNode = (idx: number | null) => {
    if (idx !== activeNode && idx !== null) {
      playSfx("tick");
    }
    setActiveNode(idx);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 space-y-28 pb-24">
      {/* 1. Kinetic Blur-Reveal Premise */}
      <section>
        <hr className="skeuo-divider mb-12" />
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-inkMuted mb-8 flex items-center gap-2.5">
          <span className="skeuo-led bg-[#EAB308] shadow-[0_0_6px_rgba(234,179,8,0.5)]" />
          Small Team. Serious Technology. Tactile Products.
        </div>
        <div className="space-y-2">
          {STUDIO_PREMISE_LINES.map((line, i) => (
            <motion.div
              key={line}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.48, delay: i * 0.07, ease: EASE_SILK }}
              className={`font-display text-4xl sm:text-6xl font-bold tracking-tight leading-none ${
                i === 1 || i === 3
                  ? "text-transparent [-webkit-text-stroke:2px_#1C1B18]"
                  : "text-ink"
              }`}
            >
              {line}
            </motion.div>
          ))}
        </div>
        <hr className="skeuo-divider mt-12" />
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
              viewport={VIEWPORT_SAFE}
              transition={{ delay: idx * 0.08, duration: 0.45, ease: EASE_SILK }}
              className="skeuo-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between font-mono text-xs text-inkMuted mb-6">
                <span>{item.number} / 03</span>
                <span className="skeuo-led bg-[#0EA5E9] shadow-[0_0_6px_rgba(14,165,233,0.45)]" />
              </div>
              <div>
                <h4 className="font-display text-xl font-bold text-ink">{item.name}</h4>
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
          className="relative h-[420px] sm:h-[460px] rounded-3xl skeuo-well overflow-hidden"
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
                stroke="#1C1B18"
                strokeWidth={activeNode === i ? "0.65" : "0.28"}
                strokeOpacity={activeNode === null || activeNode === i ? 0.55 : 0.14}
              />
            ))}
          </svg>

          {/* Center ZypByte Machined Core Medallion */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-5 py-3 rounded-full skeuo-chassis text-white text-center flex items-center gap-2.5 z-10">
            <img
              src="/logo-64.png"
              alt="ZypByte logo"
              width={28}
              height={28}
              className="w-7 h-7 rounded-full border border-white/25 object-cover"
            />
            <div className="text-left">
              <div className="font-display font-bold text-sm tracking-tight">ZYPBYTE</div>
              <div className="font-mono text-[9px] uppercase tracking-widest text-sky-300">
                Pvt. Ltd.
              </div>
            </div>
          </div>

          {/* Orbiting Interactive Keycap Nodes */}
          {ECOSYSTEM_NODES.map((node, i) => {
            const isSelected = activeNode === i;
            return (
              <motion.button
                key={node.label}
                type="button"
                onPointerEnter={() => handleSelectNode(i)}
                onFocus={() => handleSelectNode(i)}
                onClick={() => {
                  playSfx("click");
                  setActiveNode(isSelected ? null : i);
                }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: isSelected ? 1.08 : 1 }
                }
                transition={SPRING_SNAPPY}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full font-mono text-[10px] sm:text-xs font-bold ${
                  isSelected ? "skeuo-btn-amber z-20" : "skeuo-btn z-10"
                }`}
              >
                {node.label}
              </motion.button>
            );
          })}

          {/* Live Caption Strip */}
          <motion.div
            key={activeNode ?? "idle"}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EASE_SILK }}
            className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto skeuo-card rounded-xl px-4 py-2.5"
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
                className="skeuo-card rounded-2xl p-4"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-inkMuted">
                  <span>
                    {p.number} · {p.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full skeuo-well text-ink font-semibold text-[10px]">
                    {p.status}
                  </span>
                </div>
                <div className="font-display text-lg font-bold text-ink mt-1.5">{p.name}</div>
                <p className="text-xs text-inkMuted mt-1 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-inkMuted">
                Work In Progress
              </span>
              <h3 className="font-display text-3xl font-bold text-ink">From The Lab</h3>
            </div>
            <Link
              to="/lab"
              onClick={() => playSfx("click")}
              className="skeuo-btn px-4 py-2 rounded-full text-xs font-mono font-bold inline-flex items-center gap-2"
            >
              <span className="skeuo-led bg-[#10B981]" />
              Play 4 Lab Games
            </Link>
          </div>

          <div className="skeuo-card rounded-2xl divide-y divide-ink/10 overflow-hidden">
            {LAB_EXPERIMENTS.map((exp) => (
              <div
                key={exp.number}
                className="px-5 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:bg-white/40 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-inkMuted">{exp.number}</span>
                  <span className="font-display font-bold text-base text-ink w-32">
                    {exp.name}
                  </span>
                  <span className="text-sm text-inkMuted">{exp.detail}</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full skeuo-well text-ink shrink-0 font-semibold">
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
