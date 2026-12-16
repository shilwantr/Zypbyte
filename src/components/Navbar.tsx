import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ZYPBYTE_PROJECTS } from "../data/projects";

interface NavbarProps {
  /** True while the user is still inside the full-bleed liquid hero/scroll showcase */
  isLiquidMode?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ isLiquidMode = false }) => {
  const { pathname } = useLocation();

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
    >
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto flex items-center gap-2 sm:gap-4 px-3 sm:px-6 py-2 rounded-full max-w-full overflow-x-auto transition-all duration-300 ${
          isLiquidMode
            ? "bg-white/15 backdrop-blur-md border border-white/30 text-white shadow-lg"
            : "bg-white border-2 border-ink text-ink shadow-comic-sm"
        }`}
      >
        <Link
          to="/"
          className="font-display font-bold tracking-tight text-base sm:text-lg flex items-center gap-2 shrink-0"
        >
          <img
            src="/logo-64.png"
            alt="ZypByte Pvt. Ltd. logo"
            width={28}
            height={28}
            className={`w-7 h-7 rounded-full object-cover ${
              isLiquidMode ? "border border-white/50" : "border border-ink"
            }`}
          />
          ZypByte
        </Link>

        <div className="h-4 w-px bg-current opacity-20 hidden sm:block" />

        <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium">
          {ZYPBYTE_PROJECTS.map((project) => {
            const active = pathname === project.path;
            return (
              <Link
                key={project.slug}
                to={project.path}
                className={`px-3 py-1 rounded-full transition-colors ${
                  active
                    ? isLiquidMode
                      ? "bg-white text-ink font-semibold"
                      : "bg-ink text-white font-semibold"
                    : isLiquidMode
                    ? "hover:bg-white/15 text-white/90"
                    : "hover:bg-zinc-100 text-inkMuted hover:text-ink"
                }`}
              >
                {project.name}
              </Link>
            );
          })}
          <Link
            to="/lab"
            className={`px-3 py-1 rounded-full transition-colors ${
              pathname === "/lab"
                ? isLiquidMode
                  ? "bg-white text-ink font-semibold"
                  : "bg-ink text-white font-semibold"
                : isLiquidMode
                ? "hover:bg-white/15 text-white/90"
                : "hover:bg-zinc-100 text-inkMuted hover:text-ink"
            }`}
          >
            Lab
          </Link>
        </div>

        <Link
          to="/projects/atripscape"
          className={`hidden md:inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full transition-transform active:scale-95 ${
            isLiquidMode
              ? "bg-white text-ink hover:bg-sky-50"
              : "bg-[#FACC15] text-ink border border-ink hover:-translate-y-0.5"
          }`}
        >
          Explore
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </nav>
    </motion.header>
  );
};
