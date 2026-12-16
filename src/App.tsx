import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { LandingPage } from "./pages/LandingPage";
import { InstilllPage } from "./pages/InstilllPage";
import { SwipePlayPage } from "./pages/SwipePlayPage";
import { SpyCamProPage } from "./pages/SpyCamProPage";
import { AtripscapePage } from "./pages/AtripscapePage";
import { LabPage } from "./pages/LabPage";
import { PrivacyIndexPage, SpyCamPrivacyPage, TermsPage } from "./pages/PrivacyPages";
import { DeepDivePage } from "./pages/DeepDivePage";
import {
  ProjectsIndexPage,
  AboutPage,
  CraftPage,
  FaqPage,
  ContactPage,
} from "./pages/StudioStaticPages";
import { ALL_SEO_ROUTES } from "./data/seoRoutes";
import { CustomCursor } from "./components/CustomCursor";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { SketchSvgDefs } from "./components/comic/SketchCharacter";
import { Navbar } from "./components/Navbar";

const deepDiveRoutes = ALL_SEO_ROUTES.filter((r) => Boolean(r.parentProject));

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
};

const NotFoundPage: React.FC = () => (
  <div className="min-h-screen bg-paper text-ink flex flex-col">
    <Navbar isLiquidMode={false} />
    <main className="flex-1 flex flex-col items-center justify-center px-6 text-center pt-20">
      <span className="font-mono text-xs uppercase tracking-widest px-3 py-1 bg-[#FACC15] border-2 border-ink shadow-comic-sm mb-4">
        404 · Page Not Found
      </span>
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink">
        This page drifted off the glass.
      </h1>
      <p className="mt-3 text-inkMuted max-w-md">
        Head back to the ZypByte studio landing page or explore our full project directory.
      </p>
      <div className="mt-8 flex flex-wrap gap-3 justify-center">
        <Link to="/" className="comic-card px-5 py-2.5 rounded-full text-sm font-semibold">
          Return Home →
        </Link>
        <Link
          to="/projects"
          className="px-5 py-2.5 rounded-full border border-zinc-300 hover:border-ink text-sm font-semibold"
        >
          Browse Projects
        </Link>
      </div>
    </main>
  </div>
);

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/projects" element={<ProjectsIndexPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/craft" element={<CraftPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/projects/instilll" element={<InstilllPage />} />
        <Route path="/projects/swipeplay" element={<SwipePlayPage />} />
        <Route path="/projects/spycam-pro" element={<SpyCamProPage />} />
        <Route path="/projects/atripscape" element={<AtripscapePage />} />
        <Route path="/lab" element={<LabPage />} />
        <Route path="/privacy-policy" element={<PrivacyIndexPage />} />
        <Route path="/privacy-policy/spycam-pro" element={<SpyCamPrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        {deepDiveRoutes.map((route) => (
          <Route key={route.path} path={route.path} element={<DeepDivePage route={route} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* Global SVG filter defs for subtle hand-drawn ink edges */}
      <SketchSvgDefs />
      <ScrollProgressBar />
      <CustomCursor />
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
