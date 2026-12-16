import { motion, useReducedMotion } from "framer-motion";
import { SPRING_SNAPPY } from "../../lib/motion";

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
  surface = "light",
}: SegmentedPillGroupProps<T>) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex flex-wrap items-center gap-2">
      {options.map((opt) => {
        const active = opt.value === value;
        const activeClass =
          surface === "dark"
            ? "bg-[#FACC15] text-[#18181B] border-[#FACC15] font-bold"
            : "bg-[#18181B] text-white border-[#18181B] font-bold";
        const inactiveClass =
          surface === "dark"
            ? "bg-zinc-900 text-zinc-200 border-zinc-600 hover:border-white"
            : "bg-white text-[#18181B] border-zinc-400 hover:border-[#18181B]";

        return (
          <motion.button
            key={opt.value}
            type="button"
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            transition={SPRING_SNAPPY}
            onClick={() => onChange(opt.value)}
            className={`px-3.5 py-1.5 rounded-full font-mono text-xs border-2 transition-colors ${
              active ? activeClass : inactiveClass
            }`}
          >
            {opt.label}
          </motion.button>
        );
      })}
    </div>
  );
}
