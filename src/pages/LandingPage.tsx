import React, { useState } from "react";
import { Navbar } from "../components/Navbar";
import { LiquidScrollShowcase } from "../components/landing/LiquidScrollShowcase";
import { ComicStorySection } from "../components/landing/ComicStorySection";
import { SEOHead } from "../components/seo/SEOHead";
import { SITE_URL, getSeoRoute } from "../data/seoRoutes";

export const LandingPage: React.FC = () => {
  const [isLiquidMode, setIsLiquidMode] = useState<boolean>(true);
  const route = getSeoRoute("/")!;
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ZypByte",
    url: `${SITE_URL}/`,
    description: route.description,
  };

  return (
    <main className="min-h-screen bg-paper">
      <SEOHead route={route} jsonLd={websiteSchema} />
      <Navbar isLiquidMode={isLiquidMode} />
      <LiquidScrollShowcase onLiquidModeChange={setIsLiquidMode} />
      <ComicStorySection />
    </main>
  );
};
