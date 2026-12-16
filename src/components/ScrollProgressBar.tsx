import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[4px] bg-[#D6CFC2]/80 shadow-[inset_0_1px_2px_rgba(28,27,24,0.2)] z-[60] pointer-events-none"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left bg-gradient-to-r from-[#0EA5E9] via-[#EAB308] to-[#10B981] shadow-[0_0_8px_rgba(14,165,233,0.45)]"
      />
    </div>
  );
};
