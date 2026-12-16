import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Droplets, Volume2, VolumeX } from "lucide-react";
import { WaterLiquidCanvas } from "./WaterLiquidCanvas";
import { ZYPBYTE_PROJECTS } from "../../data/projects";
import { waterSoundEngine } from "../../utils/waterSoundEngine";

interface LiquidScrollShowcaseProps {
  onLiquidModeChange: (isLiquid: boolean) => void;
}

export const LiquidScrollShowcase: React.FC<LiquidScrollShowcaseProps> = ({
  onLiquidModeChange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const lastSampleRef = useRef<{ val: number; time: number }>({ val: 0, time: 0 });
  const prefersReducedMotion = useReducedMotion();

  const [activeStage, setActiveStage] = useState<number>(0);
  const [soundOn, setSoundOn] = useState<boolean>(() => waterSoundEngine.isEnabled());

  const toggleSound = () => {
    const next = waterSoundEngine.toggle();
    setSoundOn(next);
    if (next) {
      waterSoundEngine.playRippleDrop(true);
    }
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    lastSampleRef.current.time = performance.now();
    return scrollYProgress.on("change", (latest) => {
      const now = performance.now();
      const dt = Math.max(16, now - lastSampleRef.current.time);
      const dv = latest - lastSampleRef.current.val;
      velocityRef.current = dv / dt;
      lastSampleRef.current = { val: latest, time: now };

      progressRef.current = latest;

      // Sync text swap right as each rising liquid passes ~55% screen height
      let nextStage = 0;
      if (latest < 0.23) nextStage = 0;
      else if (latest < 0.43) nextStage = 1;
      else if (latest < 0.62) nextStage = 2;
      else if (latest < 0.79) nextStage = 3;
      else if (latest < 0.91) nextStage = 4;
      else nextStage = 5;

      setActiveStage((prev) => {
        if (prev !== nextStage) {
          waterSoundEngine.playStageSurge(nextStage);
          return nextStage;
        }
        return prev;
      });
      onLiquidModeChange(latest < 0.91);
    });
  }, [scrollYProgress, onLiquidModeChange]);

  const activeProject = activeStage >= 1 && activeStage <= 4 ? ZYPBYTE_PROJECTS[activeStage - 1] : null;

  return (
    <section
      ref={containerRef}
      aria-label="ZypByte Interactive Liquid Showcase"
      className="relative h-[520vh] bg-paper bg-halftone"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Underlying 2D Comic Reveal Preview (exposed as the emerald water drips off the glass) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] px-3 py-1 bg-[#FACC15] border-2 border-ink shadow-comic-sm mb-4">
            Glass Cleared · 2D Studio Mode
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-ink max-w-2xl leading-tight">
            Now let our sketch crew walk you through the craft.
          </h2>
          <p className="mt-4 text-inkMuted max-w-md text-base">
            Keep scrolling into our 2D comic studio where Pip &amp; Mina break down how ZypByte builds products.
          </p>
        </div>

        {/* Realistic WebGL Caustics + Rising Height Spring Liquid + Glass Drip */}
        <WaterLiquidCanvas progressRef={progressRef} velocityRef={velocityRef} />

        {/* Sound SFX Toggle Pill */}
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? "Mute fluid sound effects" : "Enable fluid sound effects"}
          className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-mono font-semibold transition-all ${
            activeStage < 5
              ? "bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-md"
              : "bg-white text-ink border-2 border-ink shadow-comic-sm hover:-translate-y-0.5"
          }`}
        >
          {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span>{soundOn ? "SFX On" : "SFX Off"}</span>
        </button>

        {/* Foreground Interactive Content */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6">
          <AnimatePresence mode="wait">
            {activeStage === 0 && (
              <motion.div
                key="hero"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -28 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-center text-white"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-xs font-mono uppercase tracking-widest mb-6">
                  <Droplets className="w-3.5 h-3.5 text-sky-200" />
                  Move or click to ripple · Scroll to rise next liquid
                </div>

                <img
                  src="/logo-192.png"
                  alt="ZypByte Pvt. Ltd. logo"
                  width={76}
                  height={76}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-white/40 shadow-lg mx-auto mb-5 object-cover"
                />

                <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-[0.95] drop-shadow-sm">
                  ZypByte
                </h1>

                <p className="mt-6 text-lg sm:text-xl text-sky-50/95 max-w-2xl mx-auto font-normal leading-relaxed">
                  Fluid interactive software crafted with tactile physics, minimal precision, and a playful 2D comic soul.
                </p>

                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                  {ZYPBYTE_PROJECTS.map((proj) => (
                    <Link
                      key={proj.slug}
                      to={proj.path}
                      className="px-4 py-2 rounded-full bg-white/15 hover:bg-white hover:text-ink border border-white/30 text-sm font-semibold backdrop-blur-md transition-all"
                    >
                      {proj.name} →
                    </Link>
                  ))}
                </div>

                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { repeat: Infinity, duration: 1.8, ease: "easeInOut" }
                  }
                  className="mt-14 inline-flex flex-col items-center text-xs font-mono uppercase tracking-widest text-white/80"
                >
                  <span>Scroll to fill next project</span>
                  <ChevronDown className="w-5 h-5 mt-1" />
                </motion.div>
              </motion.div>
            )}

            {activeProject && (
              <motion.div
                key={activeProject.slug}
                initial={{ opacity: 0, y: 36, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -32, scale: 0.97 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid md:grid-cols-12 gap-8 items-center text-white"
              >
                <div className="md:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-white/15 border border-white/25 backdrop-blur-md">
                    <span>0{activeStage} / 04</span>
                    <span>·</span>
                    <span>{activeProject.category}</span>
                  </div>

                  <h2 className="font-display text-5xl sm:text-6xl font-bold tracking-tight">
                    {activeProject.name}
                  </h2>

                  <p className="text-xl text-white/95 font-medium">{activeProject.tagline}</p>

                  <p className="text-base text-white/85 leading-relaxed max-w-xl">
                    {activeProject.summary}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Link
                      to={activeProject.path}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-ink font-semibold text-sm shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-transform"
                    >
                      Open {activeProject.name} Page
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    {activeStage === 4 && (
                      <span className="text-xs font-mono uppercase tracking-wider text-white/90">
                        Keep scrolling to drip off the glass ↓
                      </span>
                    )}
                  </div>
                </div>

                <div className="md:col-span-5 grid grid-cols-2 gap-3">
                  {activeProject.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="p-4 rounded-2xl bg-white/12 backdrop-blur-md border border-white/25"
                    >
                      <div className="font-display text-xl sm:text-2xl font-bold text-white">
                        {stat.value}
                      </div>
                      <div className="text-xs font-mono uppercase tracking-wider text-white/75 mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Minimal Stage Indicator Rail */}
        {activeStage < 5 && (
          <div className="hidden sm:flex flex-col gap-2.5 fixed right-6 top-1/2 -translate-y-1/2 z-30">
            {["ZypByte", "inSTILLL", "SwipePlay", "SpyCam Pro", "atripscape."].map((label, idx) => (
              <div key={label} className="flex items-center justify-end gap-2">
                <span
                  className={`text-[11px] font-mono uppercase tracking-wider transition-opacity ${
                    activeStage === idx ? "opacity-100 text-white font-semibold" : "opacity-0"
                  }`}
                >
                  {label}
                </span>
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    activeStage === idx ? "w-2.5 h-6 bg-white" : "w-2 h-2 bg-white/40"
                  }`}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
