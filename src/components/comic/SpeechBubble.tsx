import React from "react";
import { motion } from "framer-motion";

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
  accentColor = "#FACC15",
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={`relative bg-white border-2 border-ink rounded-2xl p-5 sm:p-6 shadow-comic ${className}`}
    >
      {tag && (
        <span
          style={{ backgroundColor: accentColor }}
          className="inline-block font-mono text-[11px] font-bold uppercase tracking-wider text-ink px-2.5 py-0.5 rounded-md border border-ink mb-2.5"
        >
          {tag}
        </span>
      )}

      <div className="font-comic text-xl sm:text-2xl text-ink leading-snug">{children}</div>

      {/* Comic Tail Pointer */}
      <div
        aria-hidden="true"
        className={`hidden sm:block absolute top-8 w-4 h-4 bg-white border-ink rotate-45 ${
          tailSide === "left"
            ? "-left-2.5 border-l-2 border-b-2"
            : "-right-2.5 border-r-2 border-t-2"
        }`}
      />
    </motion.div>
  );
};
