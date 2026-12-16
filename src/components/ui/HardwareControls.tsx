import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SPRING_SNAPPY } from "../../lib/motion";
import { playSfx } from "../../lib/sfx";

/** Physical pill toggle switch matching the reference "ADV" switch */
interface HardwareToggleProps {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

export const HardwareToggle: React.FC<HardwareToggleProps> = ({
  label,
  checked,
  onChange,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => {
        playSfx("switch");
        onChange(!checked);
      }}
      className="inline-flex items-center gap-3 group focus:outline-none"
    >
      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
        {label}
      </span>
      <span
        className={`relative w-11 h-6 rounded-full p-0.5 transition-colors duration-200 flex items-center ${
          checked
            ? "bg-[#2D3138] shadow-[inset_0_2px_4px_rgba(0,0,0,0.45),0_1px_0_rgba(255,255,255,0.9)]"
            : "bg-[#D5D9E0] shadow-[inset_0_2px_4px_rgba(30,36,48,0.16),0_1px_0_rgba(255,255,255,0.95)]"
        }`}
      >
        <motion.span
          layout
          transition={prefersReducedMotion ? { duration: 0.1 } : SPRING_SNAPPY}
          className={`w-5 h-5 rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#EAECEF] border border-[#2D3138]/15 shadow-[inset_0_1px_0_#FFFFFF,0_2px_4px_rgba(30,36,48,0.22)] ${
            checked ? "ml-auto" : "mr-auto"
          }`}
        />
      </span>
    </button>
  );
};

/** Sculpted rotary dial knob with radial tick marks (matching LEVEL / DRIVE dials) */
interface HardwareDialProps {
  label: string;
  valueLabel: string;
  angleDeg?: number;
  size?: number;
  onClick?: () => void;
}

export const HardwareDial: React.FC<HardwareDialProps> = ({
  label,
  valueLabel,
  angleDeg = -45,
  size = 76,
  onClick,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="inline-flex flex-col items-center gap-2 select-none">
      <button
        type="button"
        onClick={() => {
          playSfx("tick");
          onClick?.();
        }}
        aria-label={`${label}: ${valueLabel}`}
        style={{ width: size + 20, height: size + 20 }}
        className="relative flex items-center justify-center rounded-full focus:outline-none group"
      >
        {/* Radial Tick Marks Ring */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {Array.from({ length: 24 }).map((_, i) => {
            const deg = i * 15;
            return (
              <line
                key={deg}
                x1="50"
                y1="4"
                x2="50"
                y2="7.5"
                stroke="#B8BFC9"
                strokeWidth="1.2"
                strokeLinecap="round"
                transform={`rotate(${deg} 50 50)`}
              />
            );
          })}
        </svg>

        {/* Raised Alabaster Dial Face with Graphite Rim */}
        <motion.div
          animate={{ rotate: angleDeg }}
          transition={prefersReducedMotion ? { duration: 0.1 } : SPRING_SNAPPY}
          style={{ width: size, height: size }}
          className="relative rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#F2F4F7] border-[1.5px] border-[#3A3F47] shadow-hw-knob flex items-start justify-center pt-2.5 group-hover:scale-[1.02] transition-transform"
        >
          {/* Indicator Pip */}
          <span className="w-1.5 h-3 rounded-full bg-[#2D3138]" />
        </motion.div>
      </button>

      <div className="text-center leading-tight">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
          {label}
        </div>
        <div className="font-mono text-[10px] text-inkMuted mt-0.5">{valueLabel}</div>
      </div>
    </div>
  );
};
