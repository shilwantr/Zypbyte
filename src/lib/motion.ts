import type { Variants } from "framer-motion";

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 360,
  damping: 28,
  mass: 0.8,
};

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: EASE_EDITORIAL },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

export const comicCardHover = {
  y: -4,
  x: -2,
  transition: SPRING_SNAPPY,
};

export const VIEWPORT_SAFE = { once: true, amount: 0.12 } as const;
