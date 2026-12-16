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
  accentColor = "#EAB308",
  className = "",
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 14 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={SPRING_TACTILE}
      className={`relative skeuo-card rounded-2xl p-5 sm:p-6 ${className}`}
    >
      {tag && (
        <span
          style={{ backgroundColor: accentColor }}
          className="inline-block font-mono text-[11px] font-bold uppercase tracking-wider text-ink px-2.5 py-0.5 rounded-md border border-ink/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_1px_2px_rgba(28,27,24,0.12)] mb-3"
        >
          {tag}
        </span>
      )}

      <div className="font-comic text-xl sm:text-2xl text-ink leading-snug">{children}</div>

      {/* Physical Die-Cut Cardstock Tail */}
      <div
        aria-hidden="true"
        className={`hidden sm:block absolute top-8 w-4 h-4 bg-[#F5F1E9] border-ink/15 rotate-45 ${
          tailSide === "left"
            ? "-left-2 border-l border-b shadow-[-2px_2px_4px_rgba(28,27,24,0.06)]"
            : "-right-2 border-r border-t shadow-[2px_-2px_4px_rgba(28,27,24,0.06)]"
        }`}
      />
    </motion.div>
  );
};
