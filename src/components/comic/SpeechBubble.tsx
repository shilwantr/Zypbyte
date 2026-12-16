import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SPRING_TACTILE } from "../../lib/motion";

interface SpeechBubbleProps {
  children: React.ReactNode;
  tailSide?: "left" | "right";
  tag?: string;
  accentColor?: string;
  className?: string;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  children,
  tailSide = "left",
  tag,
  accentColor = "#C4653E",
  className = "",
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={SPRING_TACTILE}
      className={`relative hw-panel rounded-2xl p-5 sm:p-6 ${className}`}
    >
      {tag && (
        <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink px-2.5 py-1 rounded-full hw-well mb-3">
          <span
            style={{ backgroundColor: accentColor }}
            className="w-2 h-2 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]"
          />
          {tag}
        </span>
      )}

      <div className="font-comic text-xl sm:text-2xl text-ink leading-snug">{children}</div>

      {/* Subtle Sculpted Card Tail */}
      <div
        aria-hidden="true"
        className={`hidden sm:block absolute top-8 w-4 h-4 bg-[#F7F8FA] rotate-45 ${
          tailSide === "left"
            ? "-left-2 border-l border-b border-white/80 shadow-[-3px_3px_6px_rgba(30,36,48,0.05)]"
            : "-right-2 border-r border-t border-white/80 shadow-[3px_-3px_6px_rgba(30,36,48,0.05)]"
        }`}
      />
    </motion.div>
  );
};
