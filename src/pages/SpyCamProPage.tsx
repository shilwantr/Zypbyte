import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, Mic, Monitor } from "lucide-react";
import { SPYCAM_PRO_PROJECT } from "../data/romalabsMergedData";
import { ProjectPageLayout } from "../components/project/ProjectPageLayout";
import { SegmentedPillGroup } from "../components/ui/SegmentedPillGroup";
import { playSfx } from "../lib/sfx";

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
      className="skeuo-chassis rounded-3xl overflow-hidden text-white p-8 sm:p-10"
    >
      <div className="grid md:grid-cols-12 gap-8 items-center">
        {/* 3D Tilting SC•PRO Viewfinder Shell */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotateY: tilt.x, rotateX: tilt.y }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          style={{ transformPerspective: 900 }}
          className="md:col-span-7 rounded-2xl skeuo-chassis p-6 relative"
        >
          <div className="flex items-center justify-between font-mono text-xs mb-6">
            <span className="font-bold tracking-wider">
              SC<span className="text-amber-400">•</span>PRO
            </span>
            <span className="inline-flex items-center gap-2 text-zinc-300">
              <span
                className={`skeuo-led ${
                  recording
                    ? prefersReducedMotion
                      ? "bg-[#DC2626] shadow-[0_0_8px_rgba(220,38,38,0.7)]"
                      : "bg-[#DC2626] shadow-[0_0_10px_rgba(220,38,38,0.85)] animate-pulse"
                    : "bg-zinc-600"
                }`}
              />
              {recording ? "LOCAL REC" : "STANDBY"}
            </span>
          </div>

          <div className="h-44 rounded-xl skeuo-oled flex flex-col items-center justify-center text-center px-4">
            {mode === "CAMERA" && <Camera className="w-8 h-8 text-amber-400 mb-2" />}
            {mode === "VOICE" && <Mic className="w-8 h-8 text-amber-400 mb-2" />}
            {mode === "SCREEN" && <Monitor className="w-8 h-8 text-amber-400 mb-2" />}
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-200">
              {mode} CAPTURE · ON-DEVICE VAULT
            </span>
            <span className="text-[11px] text-zinc-400 mt-1">
              Zero cloud sync · Stored locally on user hardware
            </span>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400">
              <span className="skeuo-led bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.65)]" />
              ENCRYPTED LOCAL
            </div>
            <button
              type="button"
              onClick={() => {
                playSfx("shutter");
                setRecording((r) => !r);
              }}
              className={`px-4 py-1.5 rounded-full font-mono text-xs font-bold transition-all active:translate-y-0.5 ${
                recording
                  ? "bg-gradient-to-b from-[#EF4444] to-[#B91C1C] text-white border border-red-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_8px_rgba(220,38,38,0.4)]"
                  : "skeuo-btn-amber"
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
          <SegmentedPillGroup<CaptureMode>
            layoutGroupId="spycam-mode"
            surface="dark"
            value={mode}
            onChange={(next) => {
              playSfx("shutter");
              setMode(next);
            }}
            options={[
              { value: "CAMERA", label: "CAMERA" },
              { value: "VOICE", label: "VOICE" },
              { value: "SCREEN", label: "SCREEN" },
            ]}
          />

          <p className="text-sm text-zinc-300 leading-relaxed">
            Built with intention: every permission is opt-in and explained in plain language.
          </p>

          <Link
            to="/privacy-policy/spycam-pro"
            onClick={() => playSfx("click")}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 hover:underline"
          >
            <span className="skeuo-led bg-[#10B981]" />
            Read SpyCam Pro Privacy Policy →
          </Link>
        </div>
      </div>
    </div>
  );

  return <ProjectPageLayout project={SPYCAM_PRO_PROJECT} interactiveDemo={demo} />;
};
