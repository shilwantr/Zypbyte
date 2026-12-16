import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { playSfx } from "../../lib/sfx";

export type CharacterId = "pip" | "mina";
export type CharacterPose = "wave" | "point" | "idea" | "celebrate";

/** Mount once inside App.tsx to give SVG lines a subtle hand-drawn ink feel */
export const SketchSvgDefs: React.FC = () => (
  <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
    <defs>
      <filter id="zypbyte-sketch-wobble">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.035"
          numOctaves="2"
          result="noise"
        />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" />
      </filter>
    </defs>
  </svg>
);

interface SketchCharacterProps {
  character: CharacterId;
  pose?: CharacterPose;
  size?: number;
  className?: string;
}

export const SketchCharacter: React.FC<SketchCharacterProps> = ({
  character,
  pose = "wave",
  size = 148,
  className = "",
}) => {
  const isPip = character === "pip";
  const accentFill = isPip ? "#FACC15" : "#38BDF8"; // Pip wears yellow hoodie; Mina wears sky tunic
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, rotate: isPip ? -2 : 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      whileHover={prefersReducedMotion ? undefined : { y: -6, rotate: isPip ? -2 : 2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      onClick={() => playSfx("tick")}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className={`inline-flex flex-col items-center select-none cursor-pointer ${className}`}
    >
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 160 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="ink-wobble overflow-visible drop-shadow-[0_10px_12px_rgba(28,27,24,0.14)]"
        animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={
          prefersReducedMotion ? undefined : { repeat: Infinity, duration: 3.8, ease: "easeInOut" }
        }
        role="img"
        aria-label={isPip ? "Pip, ZypByte sketch engineer character" : "Mina, ZypByte sketch designer character"}
      >
        {/* Ground shadow doodle */}
        <ellipse cx="80" cy="158" rx="34" ry="6" fill="#18181B" fillOpacity="0.12" />

        {/* Legs */}
        <path d="M68 122 L64 152 M92 122 L96 152" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />
        {/* Sneakers */}
        <path d="M56 152 Q64 148 70 154" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M90 154 Q98 148 106 152" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />

        {/* Torso / Shirt */}
        <path
          d="M54 82 Q80 74 106 82 L102 126 Q80 131 58 126 Z"
          fill={accentFill}
          stroke="#18181B"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Minimal shirt emblem */}
        {isPip ? (
          <path d="M74 102 L80 96 L86 102 L80 108 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
        ) : (
          <circle cx="80" cy="102" r="6" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
        )}

        {/* Left Arm */}
        <motion.path
          d={
            pose === "celebrate"
              ? "M54 88 Q34 72 28 48"
              : "M54 88 Q40 100 44 114"
          }
          stroke="#18181B"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Right Animated Action Arm */}
        <motion.path
          d={
            pose === "wave"
              ? "M106 88 Q128 74 134 50"
              : pose === "point"
              ? "M106 88 Q126 86 144 82"
              : pose === "idea"
              ? "M106 88 Q124 72 118 48"
              : "M106 88 Q128 70 134 46"
          }
          stroke="#18181B"
          strokeWidth="3.2"
          strokeLinecap="round"
          animate={
            prefersReducedMotion
              ? undefined
              : pose === "wave"
              ? { rotate: [0, 10, -6, 10, 0] }
              : pose === "point"
              ? { x: [0, 3, 0] }
              : { y: [0, -3, 0] }
          }
          style={{ originX: "106px", originY: "88px" }}
          transition={
            prefersReducedMotion ? undefined : { repeat: Infinity, duration: 2.2, ease: "easeInOut" }
          }
        />

        {/* Idea Lightbulb Spark */}
        {pose === "idea" && (
          <motion.g
            animate={prefersReducedMotion ? undefined : { scale: [0.95, 1.12, 0.95], opacity: [0.85, 1, 0.85] }}
            transition={prefersReducedMotion ? undefined : { repeat: Infinity, duration: 1.6 }}
            style={{ originX: "126px", originY: "26px" }}
          >
            <circle cx="126" cy="26" r="9" fill="#FACC15" stroke="#18181B" strokeWidth="2.4" />
            <path
              d="M126 9 V13 M141 26 H145 M111 26 H107 M137 15 L140 12"
              stroke="#18181B"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </motion.g>
        )}

        {/* Head */}
        <circle cx="80" cy="50" r="26" fill="#FFFFFF" stroke="#18181B" strokeWidth="3.2" />

        {/* Hair — Pip gets messy comic spikes; Mina gets bob + pencil bun */}
        {isPip ? (
          <path
            d="M55 42 Q58 20 74 23 Q82 14 92 24 Q106 22 105 42"
            fill="#18181B"
            stroke="#18181B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        ) : (
          <>
            <path
              d="M53 52 Q52 22 80 22 Q108 22 107 52 Q103 34 80 34 Q57 34 53 52 Z"
              fill="#18181B"
              stroke="#18181B"
              strokeWidth="2.2"
            />
            <circle cx="80" cy="18" r="7" fill="#18181B" />
            <path d="M68 18 L94 14" stroke="#FF5A5F" strokeWidth="2.6" strokeLinecap="round" />
          </>
        )}

        {/* Glasses for Pip */}
        {isPip && (
          <g stroke="#18181B" strokeWidth="2.2" fill="none">
            <rect x="63" y="44" width="13" height="10" rx="3" />
            <rect x="84" y="44" width="13" height="10" rx="3" />
            <line x1="76" y1="49" x2="84" y2="49" />
          </g>
        )}

        {/* Blinking Eyes */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
          transition={
            prefersReducedMotion
              ? undefined
              : { repeat: Infinity, duration: 4.2, times: [0, 0.46, 0.49, 0.52, 1] }
          }
          style={{ originY: "49px" }}
        >
          <circle cx="70" cy="49" r="2.6" fill="#18181B" />
          <circle cx="90" cy="49" r="2.6" fill="#18181B" />
        </motion.g>

        {/* Expressive Smile */}
        <path
          d={isPip ? "M71 60 Q80 68 89 60" : "M72 60 Q80 66 88 59"}
          stroke="#18181B"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Rosy Sketch Cheeks */}
        <circle cx="62" cy="56" r="3" fill="#FF5A5F" fillOpacity="0.35" />
        <circle cx="98" cy="56" r="3" fill="#FF5A5F" fillOpacity="0.35" />
      </motion.svg>

      <span className="mt-1.5 font-mono text-[11px] uppercase tracking-widest px-3 py-0.5 rounded-full skeuo-badge text-ink font-semibold">
        {isPip ? "Pip · Systems" : "Mina · Design"}
      </span>
    </motion.div>
  );
};
