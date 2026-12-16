import React from "react";
import { Navbar } from "../components/Navbar";
import { getProjectBySlug } from "../data/projects";

export const InstilllPage: React.FC = () => {
  const project = getProjectBySlug("instilll")!;
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 pt-28 pb-16">
        <h1 className="font-display text-4xl font-bold">{project.name}</h1>
        <p className="text-inkMuted mt-2">{project.summary}</p>
      </main>
    </div>
  );
};
