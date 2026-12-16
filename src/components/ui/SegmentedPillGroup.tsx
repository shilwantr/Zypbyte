import { motion, useReducedMotion } from "framer-motion";
import { SPRING_SNAPPY } from "../../lib/motion";
import { playSfx } from "../../lib/sfx";

interface PillOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedPillGroupProps<T extends string> {
  options: PillOption<T>[];
  value: T;
  onChange: (val: T) => void;
  layoutGroupId: string;
  surface?: "light" | "dark";
}

export function SegmentedPillGroup<T extends string>({
  options,
  value,
  onChange,
  layoutGroupId,
  surface = "light",
}: SegmentedPillGroupProps<T>) {
  const prefersReducedMotion = useReducedMotion();

  const trackClass =
    surface === "dark"
      ? "bg-[#16181D] border border-white/10 shadow-[inset_0_2px_6px_rgba(0,0,0,0.72)]"
      : "hw-well";

  return (
    <div
      role="radiogroup"
      className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-full ${trackClass}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        const textClass =
          surface === "dark"
            ? active
              ? "text-ink font-semibold"
              : "text-zinc-300 hover:text-white"
            : active
            ? "text-ink font-semibold"
            : "text-inkMuted hover:text-ink";

        const thumbClass =
          surface === "dark"
            ? "bg-gradient-to-b from-[#FFFFFF] to-[#E6E9EE] border border-white/40 shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-b from-[#FFFFFF] to-[#F1F3F6] border border-[#2D3138]/28 shadow-hw-thumb";

        return (
          <motion.button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            onClick={() => {
              if (!active) playSfx("switch");
              onChange(opt.value);
            }}
            className={`relative px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors z-10 ${textClass}`}
          >
            {active && (
              <motion.span
                layoutId={layoutGroupId}
                transition={prefersReducedMotion ? { duration: 0.1 } : SPRING_SNAPPY}
                className={`absolute inset-0 rounded-full -z-10 ${thumbClass}`}
              />
            )}
            {opt.label}
          </motion.button>
        );
      })}
    </div>
  );
}
