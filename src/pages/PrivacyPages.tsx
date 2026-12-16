import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SEOHead } from "../components/seo/SEOHead";
import { PageTransition } from "../components/PageTransition";
import { getSeoRoute } from "../data/seoRoutes";
import { appPrivacyPolicies, findPrivacyPolicy } from "../data/privacyPolicies";
import { playSfx } from "../lib/sfx";

const STUDIO_POLICY_SUMMARIES = [
  {
    name: "ZypByte Website (zypbyte.com)",
    badge: "STUDIO · WEB",
    summary:
      "Static-first web portfolio and browser Lab games with zero ad trackers, zero third-party ad cookies, and local-only interaction.",
  },
  {
    name: "inSTILLL",
    badge: "PRODUCT 01 · WELLNESS",
    summary:
      "Mindful presence, Living Canvas shaders, and breathwork designed for calm daily check-ins and user-controlled reflection.",
  },
  {
    name: "SwipePlay",
    badge: "PRODUCT 02 · ARCADE",
    summary:
      "147 offline-ready Jetpack Compose Canvas mini-games focused on instant local play without invasive ad-profiling SDKs.",
  },
  {
    name: "atripscape.",
    badge: "PRODUCT 04 · TRAVEL",
    summary:
      "Curated expedition discovery and wishlist preferences with transparent user-initiated booking inquiries.",
  },
];

export const PrivacyIndexPage: React.FC = () => {
  const route = getSeoRoute("/privacy-policy")!;

  return (
    <PageTransition>
      <div className="bg-tactile-desk text-ink">
        <SEOHead route={route} />

        <main className="max-w-4xl mx-auto px-6 pt-28 pb-24">
          <Link
            to="/"
            onClick={() => playSfx("click")}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-inkMuted hover:text-ink transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to ZypByte Landing
          </Link>

          <header className="pb-10">
            <span className="inline-block font-mono text-xs uppercase tracking-widest px-3.5 py-1.5 rounded-full skeuo-badge mb-4 font-semibold">
              ZypByte Pvt. Ltd. · Legal &amp; Transparency
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink">
              App Privacy Policies
            </h1>
            <p className="mt-4 text-lg text-inkMuted leading-relaxed">
              Plain-English privacy disclosures written to be read, not skimmed past.
            </p>
            <hr className="skeuo-divider mt-10" />
          </header>

          <div className="grid gap-6 mt-4">
            {appPrivacyPolicies.map((policy) => (
              <Link
                key={policy.slug}
                to={`/privacy-policy/${policy.slug}`}
                onClick={() => playSfx("click")}
                className="skeuo-card skeuo-card-interactive rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-inkMuted mb-2">
                    <span className="skeuo-led bg-[#10B981] shadow-[0_0_6px_rgba(16,185,129,0.5)]" />
                    <span>
                      PRODUCT 03 · {policy.category}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-ink">{policy.appName}</h2>
                  <p className="text-sm text-inkMuted mt-1 max-w-xl">{policy.tagline}</p>
                </div>
                <span className="skeuo-btn-dark inline-flex items-center font-mono text-xs font-bold px-5 py-2.5 rounded-full shrink-0">
                  Read Full Policy
                </span>
              </Link>
            ))}

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {STUDIO_POLICY_SUMMARIES.map((item) => (
                <div key={item.name} className="skeuo-card rounded-2xl p-5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-inkMuted mb-1.5">
                    {item.badge}
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink">{item.name}</h3>
                  <p className="text-sm text-inkMuted mt-1.5 leading-relaxed">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </PageTransition>
  );
};

export const SpyCamPrivacyPage: React.FC = () => {
  const route = getSeoRoute("/privacy-policy/spycam-pro")!;
  const policy = findPrivacyPolicy("spycam-pro")!;

  return (
    <PageTransition>
      <div className="bg-tactile-desk text-ink">
        <SEOHead route={route} />

        <main className="max-w-4xl mx-auto px-6 pt-28 pb-24">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-inkMuted mb-8">
            <Link to="/privacy-policy" onClick={() => playSfx("click")} className="hover:text-ink">
              Privacy Policies
            </Link>
            <span>/</span>
            <span className="text-ink font-semibold">{policy.appName}</span>
          </div>

          <header className="pb-10">
            <div className="font-mono text-xs uppercase tracking-widest text-inkMuted mb-2">
              Product {policy.productNumber} · {policy.category} · Effective {policy.effectiveDate}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink">
              {policy.appName} Privacy Policy
            </h1>
            <p className="mt-4 text-lg text-inkMuted leading-relaxed">{policy.tagline}</p>
            <hr className="skeuo-divider mt-10" />
          </header>

          <section className="py-8 space-y-4">
            {policy.intro.map((p) => (
              <p key={p} className="text-base text-ink/90 leading-relaxed">
                {p}
              </p>
            ))}
            <hr className="skeuo-divider pt-4" />
          </section>

          <div className="space-y-10 py-6">
            {policy.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-ink">{sec.title}</h2>
                {sec.blocks.map((block, bIdx) =>
                  block.kind === "text" ? (
                    <div key={bIdx} className="space-y-2">
                      {block.heading && (
                        <h3 className="font-display text-lg font-semibold text-ink pt-1">
                          {block.heading}
                        </h3>
                      )}
                      {block.paragraphs.map((p) => (
                        <p key={p} className="text-sm sm:text-base text-inkMuted leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <ul key={bIdx} className="space-y-2 pl-2">
                      {block.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-ink/90"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-ink shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )
                )}
              </section>
            ))}
          </div>

          <section className="skeuo-card rounded-2xl p-6 space-y-3 mt-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {policy.contact.map((c) => (
                <div key={c.label}>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-inkMuted">
                    {c.label}
                  </div>
                  <div className="font-display font-bold text-ink">{c.value}</div>
                </div>
              ))}
            </div>
            <p className="pt-3 border-t border-ink/10 font-mono text-xs text-inkMuted">
              {policy.closing}
            </p>
          </section>
        </main>
      </div>
    </PageTransition>
  );
};

export const TermsPage: React.FC = () => {
  const route = getSeoRoute("/terms")!;

  return (
    <PageTransition>
      <div className="bg-tactile-desk text-ink">
        <SEOHead route={route} />

        <main className="max-w-4xl mx-auto px-6 pt-28 pb-24">
          <Link
            to="/"
            onClick={() => playSfx("click")}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-inkMuted hover:text-ink transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to ZypByte Landing
          </Link>

          <header className="pb-10">
            <span className="inline-block font-mono text-xs uppercase tracking-widest px-3.5 py-1.5 rounded-full skeuo-badge mb-4 font-semibold">
              ZypByte · Legal
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink">
              Terms of Use
            </h1>
            <p className="mt-4 text-lg text-inkMuted leading-relaxed">
              General terms governing ZypByte websites, interactive browser experiments, and studio software.
            </p>
            <hr className="skeuo-divider mt-10" />
          </header>

          <article className="space-y-8 py-6">
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-ink">1. Acceptance of Terms</h2>
              <p className="text-base text-inkMuted leading-relaxed">
                By accessing https://www.zypbyte.com/ or using ZypByte applications and interactive lab experiments, you agree to these Terms of Use and applicable laws.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-ink">2. Responsible &amp; Lawful Use</h2>
              <p className="text-base text-inkMuted leading-relaxed">
                You are solely responsible for ensuring that your use of ZypByte utilities—including SpyCam Pro, inSTILLL, SwipePlay, and atripscape.—complies with all local, state, and national regulations.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-ink">3. Disclaimer</h2>
              <p className="text-base text-inkMuted leading-relaxed">
                ZypByte software and web previews are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind, to the extent permitted by applicable law.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-ink">4. Contact</h2>
              <p className="text-base text-inkMuted leading-relaxed">
                Questions regarding these terms may be sent to{" "}
                <a href="mailto:care@zypbyte.com" className="text-ink underline">
                  care@zypbyte.com
                </a>
                .
              </p>
            </section>
          </article>
        </main>
      </div>
    </PageTransition>
  );
};
