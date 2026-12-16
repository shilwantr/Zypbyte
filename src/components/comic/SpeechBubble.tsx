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
            className="w-2 h-2 rounded-full"
          />
          {tag}
        </span>
      )}

      <div className="font-comic text-xl sm:text-2xl text-ink leading-snug">{children}</div>

      {/* Flat 2D Card Tail */}
      <div
        aria-hidden="true"
        className={`hidden sm:block absolute top-8 w-4 h-4 bg-[#FCFDFE] rotate-45 ${
          tailSide === "left"
            ? "-left-2 border-l border-b border-[#D5D9E1]"
            : "-right-2 border-r border-t border-[#D5D9E1]"
        }`}
      />
    </motion.div>
  );
};
