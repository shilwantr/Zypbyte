import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, Mic, Monitor, LockKeyhole, ShieldCheck } from "lucide-react";
import { SPYCAM_PRO_PROJECT } from "../data/romalabsMergedData";
import { ProjectPageLayout } from "../components/project/ProjectPageLayout";

type CaptureMode = "CAMERA" | "VOICE" | "SCREEN";

export const SpyCamProPage: React.FC = () => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [mode, setMode] = useState<CaptureMode>("CAMERA");
  const [recording, setRecording] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setTilt({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 10,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * -10,
    });
  };

  const demo = (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className="comic-card rounded-2xl overflow-hidden bg-[#0F0F12] text-white p-8 sm:p-10"
    >
      <div className="grid md:grid-cols-12 gap-8 items-center">
        {/* 3D Tilting SC•PRO Viewfinder Shell */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotateY: tilt.x, rotateX: tilt.y }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          style={{ transformPerspective: 900 }}
          className="md:col-span-7 rounded-2xl border border-zinc-700 bg-gradient-to-br from-zinc-900 to-black p-6 shadow-2xl relative"
        >
          <div className="flex items-center justify-between font-mono text-xs mb-8">
            <span className="font-bold tracking-wider">
              SC<span className="text-amber-400">•</span>PRO
            </span>
            <span className="inline-flex items-center gap-2 text-zinc-300">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  recording
                    ? prefersReducedMotion
                      ? "bg-red-500"
                      : "bg-red-500 animate-pulse"
                    : "bg-zinc-600"
                }`}
              />
              {recording ? "LOCAL REC" : "STANDBY"}
            </span>
          </div>

          <div className="h-40 rounded-xl border border-dashed border-zinc-700 flex flex-col items-center justify-center text-center px-4">
            {mode === "CAMERA" && <Camera className="w-8 h-8 text-amber-400 mb-2" />}
            {mode === "VOICE" && <Mic className="w-8 h-8 text-amber-400 mb-2" />}
            {mode === "SCREEN" && <Monitor className="w-8 h-8 text-amber-400 mb-2" />}
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-300">
              {mode} CAPTURE · ON-DEVICE VAULT
            </span>
            <span className="text-[11px] text-zinc-500 mt-1">
              Zero cloud sync · Stored locally on user hardware
            </span>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
              <LockKeyhole className="w-3.5 h-3.5" />
              ENCRYPTED LOCAL
            </div>
            <button
              type="button"
              onClick={() => setRecording((r) => !r)}
              className={`px-4 py-1.5 rounded-full font-mono text-xs font-bold transition-colors ${
                recording
                  ? "bg-red-600 text-white"
                  : "bg-amber-400 text-ink hover:bg-amber-300"
              }`}
            >
              {recording ? "Stop Preview" : "Test Capture"}
            </button>
          </div>
        </motion.div>

        {/* Mode Switcher & Privacy Link */}
        <div className="md:col-span-5 space-y-5">
          <div className="font-mono text-xs uppercase tracking-widest text-zinc-400">
            Select Capture Module
          </div>
          <div className="flex flex-wrap gap-2">
            {(["CAMERA", "VOICE", "SCREEN"] as CaptureMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-xs border transition-colors ${
                  mode === m
                    ? "bg-white text-ink border-white font-bold"
                    : "bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-zinc-400"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <p className="text-sm text-zinc-400 leading-relaxed">
            Built with intention: every permission is opt-in and explained in plain language.
          </p>

          <Link
            to="/privacy-policy/spycam-pro"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 hover:underline"
          >
            <ShieldCheck className="w-4 h-4" />
            Read SpyCam Pro Privacy Policy →
          </Link>
        </div>
      </div>
    </div>
  );

  return <ProjectPageLayout project={SPYCAM_PRO_PROJECT} interactiveDemo={demo} />;
};
