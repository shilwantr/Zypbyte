import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "../Navbar";
import { type ProjectMeta, ZYPBYTE_PROJECTS } from "../../data/projects";
import { SketchCharacter } from "../comic/SketchCharacter";
import { SpeechBubble } from "../comic/SpeechBubble";
import { SEOHead } from "../seo/SEOHead";
import { ALL_SEO_ROUTES, SITE_URL, getSeoRoute } from "../../data/seoRoutes";

interface ProjectPageLayoutProps {
  project: ProjectMeta;
  interactiveDemo: React.ReactNode;
}

export const ProjectPageLayout: React.FC<ProjectPageLayoutProps> = ({
  project,
  interactiveDemo,
}) => {
  const currentIdx = ZYPBYTE_PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = ZYPBYTE_PROJECTS[(currentIdx + 1) % ZYPBYTE_PROJECTS.length];
  const seoRoute = getSeoRoute(project.path)!;
  const deepDives = ALL_SEO_ROUTES.filter((r) => r.parentProject === project.slug);
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    applicationCategory: project.category,
    description: project.summary,
    url: `${SITE_URL}${project.path}`,
    operatingSystem: project.slug === "instilll" ? "Web" : "Android",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-paper text-ink"
    >
      <SEOHead route={seoRoute} jsonLd={softwareSchema} />
      <Navbar isLiquidMode={false} />

      <main className="max-w-5xl mx-auto px-6 pt-28 pb-24">
        {/* Back Breadcrumb */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-inkMuted hover:text-ink transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to ZypByte Landing
        </Link>

        {/* Minimal Hero Header */}
        <header className="space-y-5 pb-12 border-b border-zinc-200">
          <div className="flex flex-wrap items-center gap-3">
            <span
              style={{ backgroundColor: project.secondaryHex }}
              className="font-mono text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md border border-ink text-ink"
            >
              {project.category}
            </span>
            <span className="font-mono text-xs text-inkMuted">zypbyte.dev{project.path}</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-ink">
            {project.name}
          </h1>

          <p className="text-xl sm:text-2xl text-inkMuted font-normal max-w-3xl leading-relaxed">
            {project.summary}
          </p>

          {/* Clean Stat Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
            {project.stats.map((s) => (
              <div
                key={s.label}
                className="bg-white border border-zinc-200 rounded-xl p-4"
              >
                <div className="font-display text-xl font-bold text-ink">{s.value}</div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-inkMuted mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* Interactive Product Sandbox */}
        <section className="py-14">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-2xl font-bold text-ink">Interactive Preview</h2>
            <span className="font-mono text-xs text-inkMuted uppercase tracking-wider">
              Live UI Sandbox
            </span>
          </div>
          {interactiveDemo}
        </section>

        {/* 2D Sketch Character Concept Note */}
        <section className="py-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
          <SketchCharacter
            character={project.characterSpeaker}
            pose="point"
            size={136}
          />
          <SpeechBubble
            tailSide="left"
            tag="Behind the Build"
            accentColor={project.secondaryHex}
            className="flex-1"
          >
            {project.characterQuote}
          </SpeechBubble>
        </section>

        {/* Minimal Core Highlights Grid */}
        <section className="py-12 border-t border-zinc-200">
          <h2 className="font-display text-2xl font-bold text-ink mb-8">Key Architecture</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {project.highlights.map((h, i) => (
              <div
                key={h.title}
                className="bg-white border border-zinc-200 rounded-2xl p-6 hover:border-ink transition-colors"
              >
                <span className="font-mono text-xs text-inkMuted">0{i + 1}</span>
                <h3 className="font-display text-lg font-bold text-ink mt-2">{h.title}</h3>
                <p className="text-sm text-inkMuted mt-2 leading-relaxed">{h.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack Pills */}
        <section className="py-8 flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-inkMuted mr-2">
            Built with:
          </span>
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-3 py-1 rounded-full bg-white border border-zinc-300 text-ink"
            >
              {tech}
            </span>
          ))}
        </section>

        {/* Deep-Dive Subpages */}
        {deepDives.length > 0 && (
          <section className="py-10 border-t border-zinc-200">
            <h2 className="font-mono text-xs uppercase tracking-widest text-inkMuted mb-5">
              Explore {project.name} Deep Dives
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {deepDives.map((sub) => (
                <Link
                  key={sub.path}
                  to={sub.path}
                  className="bg-white border border-zinc-200 hover:border-ink rounded-xl p-4 flex items-center justify-between gap-2 transition-colors"
                >
                  <span className="font-display font-semibold text-sm text-ink">
                    {sub.h1 ?? sub.title}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-inkMuted" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Next Project Portal */}
        <section className="mt-14 pt-10 border-t-2 border-ink flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-inkMuted">
              Next Project
            </span>
            <h3 className="font-display text-3xl font-bold text-ink mt-1">
              {nextProject.name}
            </h3>
          </div>
          <Link
            to={nextProject.path}
            className="comic-card inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-ink"
          >
            Visit {nextProject.name}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>
    </motion.div>
  );
};
