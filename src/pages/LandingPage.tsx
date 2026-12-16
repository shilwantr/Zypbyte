import React, { useState } from "react";
import { Navbar } from "../components/Navbar";
import { LiquidScrollShowcase } from "../components/landing/LiquidScrollShowcase";

export const LandingPage: React.FC = () => {
  const [isLiquidMode, setIsLiquidMode] = useState(true);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar isLiquidMode={isLiquidMode} />
      <main>
        <LiquidScrollShowcase onLiquidModeChange={setIsLiquidMode} />
      </main>
    </div>
  );
};
