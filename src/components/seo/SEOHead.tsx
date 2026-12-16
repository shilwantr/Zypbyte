import React, { useEffect } from "react";
import { SITE_URL, type SeoRouteConfig } from "../../data/seoRoutes";

interface SEOHeadProps {
  route: SeoRouteConfig;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export const SEOHead: React.FC<SEOHeadProps> = ({ route, jsonLd }) => {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${route.path === "/" ? "/" : route.path}`;

    document.title = route.title;
    upsertMeta("name", "description", route.description);
    upsertMeta("name", "keywords", route.keywords.join(", "));
    upsertMeta("name", "author", "ZypByte Pvt. Ltd.");
    upsertMeta("name", "publisher", "ZypByte Pvt. Ltd.");
    upsertMeta("name", "robots", "index, follow, max-image-preview:large");

    // Open Graph & Twitter Card
    upsertMeta("property", "og:site_name", "ZypByte Pvt. Ltd.");
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:title", route.title);
    upsertMeta("property", "og:description", route.description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", `${SITE_URL}/og-zypbyte.png`);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", route.title);
    upsertMeta("name", "twitter:description", route.description);

    // Canonical Tag
    let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;

    // JSON-LD Structured Data
    const existingScript = document.getElementById("zypbyte-jsonld");
    if (existingScript) existingScript.remove();

    const baseOrg = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "ZypByte Pvt. Ltd.",
      legalName: "ZypByte Pvt. Ltd.",
      alternateName: "ZypByte",
      url: SITE_URL,
      logo: `${SITE_URL}/logo-192.png`,
    };

    const payload = jsonLd ? (Array.isArray(jsonLd) ? [baseOrg, ...jsonLd] : [baseOrg, jsonLd]) : [baseOrg];
    const script = document.createElement("script");
    script.id = "zypbyte-jsonld";
    script.type = "application/ld+json";
    script.text = JSON.stringify(payload);
    document.head.appendChild(script);
  }, [route, jsonLd]);

  return null;
};
