import { useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Variants } from "framer-motion";
import type React from "react";

/** Crisp, weighted mechanical switch spring */
export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.75,
};

/** Plush, organic spring for cards, bubbles, and Pip & Mina entrances */
export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 240,
  damping: 24,
  mass: 0.9,
};

/** Ultra-smooth exponential ease-out for editorial reveals */
export const EASE_SILK = [0.16, 1, 0.3, 1] as const;

export const VIEWPORT_SAFE = { once: true, amount: 0.16 } as const;

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.52, ease: EASE_SILK },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.065, delayChildren: 0.04 },
  },
};

export const tactileCardHover = {
  y: -4,
  transition: SPRING_TACTILE,
};

export const tactilePress = {
  y: 1,
  scale: 0.985,
  transition: { duration: 0.1 },
};

/**
 * Smooth, spring-damped 3D tilt for skeuomorphic showcase cards.
 * Disabled automatically when prefersReducedMotion is true.
 */
export function useTactileTilt(maxDeg = 5, disabled = false) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [maxDeg, -maxDeg]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-maxDeg, maxDeg]), {
    stiffness: 220,
    damping: 22,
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
    style: disabled ? undefined : { rotateX, rotateY, transformPerspective: 1000 },
    handlers: disabled ? {} : { onPointerMove, onPointerLeave },
  };
}
