import { useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Variants } from "framer-motion";
import type React from "react";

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
 * Smooth, spring-damped 3D tilt for sculpted hardware showcase panels.
 * Automatically disabled when prefersReducedMotion is true.
 */
export function useTactileTilt(maxDeg = 4, disabled = false) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [maxDeg, -maxDeg]), {
    stiffness: 210,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-maxDeg, maxDeg]), {
    stiffness: 210,
    damping: 24,
  });

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return {
    style: disabled ? undefined : { rotateX, rotateY, transformPerspective: 1100 },
    handlers: disabled ? {} : { onPointerMove, onPointerLeave },
  };
}
