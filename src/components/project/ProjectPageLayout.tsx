import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { type ProjectMeta, ZYPBYTE_PROJECTS } from "../../data/projects";
import { SketchCharacter } from "../comic/SketchCharacter";
import { SpeechBubble } from "../comic/SpeechBubble";
import { SEOHead } from "../seo/SEOHead";
import { ALL_SEO_ROUTES, SITE_URL, getSeoRoute } from "../../data/seoRoutes";
import { EASE_SILK } from "../../lib/motion";
import { playSfx } from "../../lib/sfx";

interface ProjectPageLayoutProps {
  project: ProjectMeta;
  interactiveDemo: React.ReactNode;
}

export const ProjectPageLayout: React.FC<ProjectPageLayoutProps> = ({
  project,
  interactiveDemo,
}) => {
  const prefersReducedMotion = useReducedMotion();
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
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
      transition={{ duration: 0.36, ease: EASE_SILK }}
      className="bg-tactile-desk text-ink"
    >
      <SEOHead route={seoRoute} jsonLd={softwareSchema} />

      <main className="max-w-5xl mx-auto px-6 pt-28 pb-24">
        {/* Back Breadcrumb */}
        <Link
          to="/"
          onClick={() => playSfx("click")}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-inkMuted hover:text-ink transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to ZypByte Landing
        </Link>

        {/* Tactile Hero Header */}
        <header className="space-y-5 pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span
              style={{ backgroundColor: project.secondaryHex }}
              className="font-mono text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md border border-ink/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] text-ink"
            >
              {project.category}
            </span>
            <span className="font-mono text-xs text-inkMuted">zypbyte.com{project.path}</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-ink">
            {project.name}
          </h1>

          <p className="text-xl sm:text-2xl text-inkMuted font-normal max-w-3xl leading-relaxed">
            {project.summary}
          </p>

          {/* Recessed Stat Wells */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
            {project.stats.map((s) => (
              <div key={s.label} className="skeuo-well rounded-xl p-4">
                <div className="font-display text-xl font-bold text-ink">{s.value}</div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-inkMuted mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </header>

        <hr className="skeuo-divider" />

        {/* Interactive Product Sandbox */}
        <section className="py-14">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-2xl font-bold text-ink">Interactive Preview</h2>
            <span className="font-mono text-xs text-inkMuted uppercase tracking-wider px-3 py-1 rounded-full skeuo-well">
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

        <hr className="skeuo-divider my-6" />

        {/* Tactile Core Highlights Grid */}
        <section className="py-10">
          <h2 className="font-display text-2xl font-bold text-ink mb-8">Key Architecture</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {project.highlights.map((h, i) => (
              <div
                key={h.title}
                className="skeuo-card skeuo-card-interactive rounded-2xl p-6"
              >
                <span className="font-mono text-xs text-inkMuted px-2 py-0.5 rounded-full skeuo-well">
                  0{i + 1}
                </span>
                <h3 className="font-display text-lg font-bold text-ink mt-3">{h.title}</h3>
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
              className="font-mono text-xs px-3 py-1 rounded-full skeuo-badge text-ink font-medium"
            >
              {tech}
            </span>
          ))}
        </section>

        {/* Deep-Dive Subpages */}
        {deepDives.length > 0 && (
          <section className="py-10">
            <hr className="skeuo-divider mb-10" />
            <h2 className="font-mono text-xs uppercase tracking-widest text-inkMuted mb-5">
              Explore {project.name} Deep Dives
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {deepDives.map((sub) => (
                <Link
                  key={sub.path}
                  to={sub.path}
                  onClick={() => playSfx("click")}
                  className="skeuo-card skeuo-card-interactive rounded-2xl p-4 flex items-center justify-between gap-2"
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
        <hr className="skeuo-divider mt-10 mb-10" />
        <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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
            onClick={() => playSfx("click")}
            className="skeuo-btn-dark inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm"
          >
            Visit {nextProject.name}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>
    </motion.div>
  );
};
