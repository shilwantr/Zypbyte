import React, { useState } from "react";
import { Navbar } from "../components/Navbar";
import { LiquidScrollShowcase } from "../components/landing/LiquidScrollShowcase";
import { ComicStorySection } from "../components/landing/ComicStorySection";

export const LandingPage: React.FC = () => {
  const [isLiquidMode, setIsLiquidMode] = useState<boolean>(true);

  return (
    <main className="min-h-screen bg-paper">
      <Navbar isLiquidMode={isLiquidMode} />
      <LiquidScrollShowcase onLiquidModeChange={setIsLiquidMode} />
      <ComicStorySection />
    </main>
  );
};
