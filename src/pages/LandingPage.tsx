import React from "react";
import { HeroSection } from "../components/landing/HeroSection";
import { ComicStorySection } from "../components/landing/ComicStorySection";
import { SEOHead } from "../components/seo/SEOHead";
import { PageTransition } from "../components/PageTransition";
import { SITE_URL, getSeoRoute } from "../data/seoRoutes";

export const LandingPage: React.FC = () => {
  const route = getSeoRoute("/")!;
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ZypByte Pvt. Ltd.",
    url: `${SITE_URL}/`,
    description: route.description,
  };

  return (
    <PageTransition>
      <main className="bg-tactile-desk">
        <SEOHead route={route} jsonLd={websiteSchema} />
        <HeroSection />
        <ComicStorySection />
      </main>
    </PageTransition>
  );
};
