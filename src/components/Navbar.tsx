import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { SPRING_SNAPPY, EASE_SILK } from "../lib/motion";
import { playSfx, toggleSfx, useSfxEnabled } from "../lib/sfx";

const NAV_LINKS = [
  { label: "inSTILLL", path: "/projects/instilll" },
  { label: "SwipePlay", path: "/projects/swipeplay" },
  { label: "SpyCam Pro", path: "/projects/spycam-pro" },
  { label: "atripscape.", path: "/projects/atripscape" },
  { label: "Lab", path: "/lab" },
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const sfxEnabled = useSfxEnabled();

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: EASE_SILK }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-3 pointer-events-none"
    >
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-full skeuo-card backdrop-blur-md bg-[#F6F3EC]/92 text-ink max-w-full overflow-x-auto"
      >
        <Link
          to="/"
          onClick={() => playSfx("click")}
          className="font-display font-bold tracking-tight text-sm sm:text-base flex items-center gap-2 shrink-0 pl-1 pr-1.5"
        >
          <span className="p-0.5 rounded-lg skeuo-well inline-flex">
            <img
              src="/logo-64.png"
              alt="ZypByte Pvt. Ltd. logo"
              width={24}
              height={24}
              className="w-6 h-6 rounded-md object-cover"
            />
          </span>
          <span>ZypByte</span>
        </Link>

        {/* Recessed Track for Nav Links */}
        <div className="flex items-center gap-0.5 p-1 rounded-full skeuo-well text-xs sm:text-sm font-medium shrink-0">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.path || pathname.startsWith(`${item.path}/`);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => playSfx("switch")}
                className={`relative px-3 py-1 rounded-full transition-colors whitespace-nowrap z-10 ${
                  active ? "text-ink font-semibold" : "text-inkMuted hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="zypbyte-nav-thumb"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#EAE4D8] border border-ink/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_4px_rgba(28,27,24,0.12)] -z-10"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Hardware SFX Toggle Keycap */}
        <button
          type="button"
          onClick={toggleSfx}
          aria-pressed={sfxEnabled}
          aria-label={sfxEnabled ? "Mute tactile sound effects" : "Enable tactile sound effects"}
          title={sfxEnabled ? "SFX On" : "SFX Muted"}
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full skeuo-btn font-mono text-[11px] font-semibold shrink-0"
        >
          <span
            className={`skeuo-led ${
              sfxEnabled
                ? "bg-[#10B981] shadow-[0_0_6px_rgba(16,185,129,0.55)]"
                : "bg-[#A8A29E]"
            }`}
          />
          <span>{sfxEnabled ? "SFX" : "MUTE"}</span>
        </button>

        <Link
          to="/projects"
          onClick={() => playSfx("click")}
          className="hidden md:inline-flex items-center text-xs font-bold px-4 py-1.5 rounded-full skeuo-btn-amber shrink-0"
        >
          All Projects
        </Link>
      </nav>
    </motion.header>
  );
};
