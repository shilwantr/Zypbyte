import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SPRING_SNAPPY } from "../lib/motion";

const NAV_LINKS = [
  { label: "inSTILLL", path: "/projects/instilll" },
  { label: "SwipePlay", path: "/projects/swipeplay" },
  { label: "SpyCam Pro", path: "/projects/spycam-pro" },
  { label: "atripscape.", path: "/projects/atripscape" },
  { label: "Lab", path: "/lab" },
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-3 pointer-events-none"
    >
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto flex items-center gap-1.5 sm:gap-3 px-3 sm:px-5 py-2 rounded-full bg-white/95 backdrop-blur-md border-2 border-[#18181B] text-[#18181B] shadow-[4px_4px_0px_#18181B] max-w-full overflow-x-auto"
      >
        <Link
          to="/"
          className="font-display font-bold tracking-tight text-sm sm:text-base flex items-center gap-2 shrink-0 pr-1"
        >
          <img
            src="/logo-64.png"
            alt="ZypByte Pvt. Ltd. logo"
            width={26}
            height={26}
            className="w-6 h-6 rounded-md border border-[#18181B] object-cover"
          />
          <span>ZypByte</span>
        </Link>

        <div className="h-4 w-px bg-zinc-300 shrink-0 hidden sm:block" />

        <div className="flex items-center gap-1 text-xs sm:text-sm font-medium shrink-0">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.path || pathname.startsWith(`${item.path}/`);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 py-1 rounded-full transition-colors whitespace-nowrap ${
                  active
                    ? "text-white font-semibold"
                    : "text-zinc-700 hover:text-[#18181B] hover:bg-zinc-100"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="zypbyte-nav-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-[#18181B] -z-10"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </div>

        <Link
          to="/projects"
          className="hidden md:inline-flex items-center gap-1 text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#FACC15] text-[#18181B] border-2 border-[#18181B] hover:-translate-y-0.5 active:translate-y-0 transition-transform shrink-0"
        >
          All Projects
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </nav>
    </motion.header>
  );
};
