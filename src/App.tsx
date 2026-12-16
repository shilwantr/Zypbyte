import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { LandingPage } from "./pages/LandingPage";
import { InstilllPage } from "./pages/InstilllPage";
import { SwipePlayPage } from "./pages/SwipePlayPage";
import { AtripscapePage } from "./pages/AtripscapePage";
import { CustomCursor } from "./components/CustomCursor";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { SketchSvgDefs } from "./components/comic/SketchCharacter";

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/projects/instilll" element={<InstilllPage />} />
        <Route path="/projects/swipeplay" element={<SwipePlayPage />} />
        <Route path="/projects/atripscape" element={<AtripscapePage />} />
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
