import type { Variants } from "framer-motion";

/** Precision tactile detent spring (matches pill switches & ADV toggles) */
export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 440,
  damping: 34,
  mass: 0.72,
};

/** Plush studio-hardware spring for cards, bubbles, and Pip & Mina */
export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 230,
  damping: 25,
  mass: 0.9,
};

/** Silky exponential ease-out for editorial reveals & route transitions */
export const EASE_SILK = [0.16, 1, 0.3, 1] as const;

export const VIEWPORT_SAFE = { once: true, amount: 0.16 } as const;

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.988 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE_SILK },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

export const tactileCardHover = {
  y: -3,
  transition: SPRING_TACTILE,
};

/**
 * 2D-flat stub preserving the hook signature without 3D perspective tilt.
 */
export function useTactileTilt(_maxDeg = 4, _disabled = false) {
  return {
    style: undefined,
    handlers: {},
  };
}
