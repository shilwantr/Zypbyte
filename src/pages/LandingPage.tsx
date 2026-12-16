import React from "react";
import { Navbar } from "../components/Navbar";
import { ZYPBYTE_PROJECTS } from "../data/projects";
import { Link } from "react-router-dom";

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-paper text-ink bg-halftone">
      <Navbar />
      <main className="max-w-5xl mx-auto px-6 pt-28 pb-20">
        <div className="comic-card rounded-2xl p-8 bg-white">
          <p className="font-mono text-xs uppercase tracking-widest text-inkMuted mb-3">
            ZypByte Interactive Product Studio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Step 1 Architecture Ready
          </h1>
          <p className="text-inkMuted max-w-2xl mb-8">
            Core design system, routing, and project metadata are configured.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {ZYPBYTE_PROJECTS.map((project) => (
              <Link
                key={project.slug}
                to={project.path}
                className="comic-card rounded-xl p-5 block"
              >
                <span className="font-mono text-xs text-inkMuted">
                  {project.category}
                </span>
                <h2 className="font-display text-xl font-bold mt-1">
                  {project.name}
                </h2>
                <p className="text-sm text-inkMuted mt-2">{project.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
