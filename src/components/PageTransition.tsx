import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_SILK } from "../lib/motion";

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  className = "",
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
      transition={{ duration: 0.36, ease: EASE_SILK }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
