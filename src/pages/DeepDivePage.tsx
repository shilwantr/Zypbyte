import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SEOHead } from "../components/seo/SEOHead";
import { PageTransition } from "../components/PageTransition";
import { ALL_SEO_ROUTES, SITE_URL, type SeoRouteConfig } from "../data/seoRoutes";
import { getProjectBySlug } from "../data/projects";
import { SketchCharacter } from "../components/comic/SketchCharacter";
import { SpeechBubble } from "../components/comic/SpeechBubble";
import { playSfx } from "../lib/sfx";

interface DeepDivePageProps {
  route: SeoRouteConfig;
}

export const DeepDivePage: React.FC<DeepDivePageProps> = ({ route }) => {
  const parent = route.parentProject ? getProjectBySlug(route.parentProject) : undefined;
  const siblings = ALL_SEO_ROUTES.filter(
    (r) => r.parentProject === route.parentProject && r.path !== route.path
  );

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ZypByte", item: `${SITE_URL}/` },
      ...(parent
        ? [{ "@type": "ListItem", position: 2, name: parent.name, item: `${SITE_URL}${parent.path}` }]
        : []),
      {
        "@type": "ListItem",
        position: parent ? 3 : 2,
        name: route.h1 ?? route.title,
        item: `${SITE_URL}${route.path}`,
      },
    ],
  };

  return (
    <PageTransition>
      <div className="bg-tactile-desk text-ink">
        <SEOHead route={route} jsonLd={breadcrumbSchema} />

        <main className="max-w-4xl mx-auto px-6 pt-28 pb-24">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-inkMuted mb-8">
            <Link to="/" onClick={() => playSfx("click")} className="hover:text-ink">
              ZypByte
            </Link>
            <span>/</span>
            {parent && (
              <>
                <Link to={parent.path} onClick={() => playSfx("click")} className="hover:text-ink">
                  {parent.name}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-ink font-semibold">{route.eyebrow ?? "Deep Dive"}</span>
          </div>

          <header className="pb-10">
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink">
              {route.h1 ?? route.title}
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-inkMuted leading-relaxed">
              {route.description}
            </p>
            <hr className="skeuo-divider mt-10" />
          </header>

          {/* Sketch Character Callout */}
          {route.characterNote && (
            <section className="py-8 flex flex-col sm:flex-row items-center gap-6">
              <SketchCharacter
                character={route.characterSpeaker ?? "pip"}
                pose="idea"
                size={128}
              />
              <SpeechBubble
                tailSide="left"
                tag="Studio Note"
                accentColor={parent?.secondaryHex ?? "#EAB308"}
                className="flex-1"
              >
                {route.characterNote}
              </SpeechBubble>
            </section>
          )}

          {/* Editorial Content Sections */}
          <article className="space-y-10 py-6">
            {route.sections?.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-ink">{sec.heading}</h2>
                <p className="text-base text-inkMuted leading-relaxed">{sec.body}</p>
                {sec.bullets && (
                  <ul className="space-y-2 pt-2">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm sm:text-base text-ink/90">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-ink shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>

          {/* Internal SEO Cross-Links to Sibling Pages */}
          {siblings.length > 0 && (
            <section className="mt-12 pt-10">
              <hr className="skeuo-divider mb-10" />
              <h3 className="font-mono text-xs uppercase tracking-widest text-inkMuted mb-5">
                More on {parent?.name}
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {siblings.map((sib) => (
                  <Link
                    key={sib.path}
                    to={sib.path}
                    onClick={() => playSfx("click")}
                    className="skeuo-card skeuo-card-interactive rounded-2xl p-4 flex items-center justify-between"
                  >
                    <span className="font-display font-semibold text-sm text-ink">
                      {sib.h1 ?? sib.title}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0 text-inkMuted" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {parent && (
            <div className="mt-10">
              <Link
                to={parent.path}
                onClick={() => playSfx("click")}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink hover:underline"
              >
                <ArrowLeft className="w-4 h-4" /> Back to {parent.name} Overview
              </Link>
            </div>
          )}
        </main>
      </div>
    </PageTransition>
  );
};
