import { HomePage } from "~/components/home-page";
import { profile, seo } from "~/content/site";
import { canonicalUrl, pageDescription, pageTitle } from "~/lib/seo";

import type { Route } from "./+types/home-fr";

export function meta(_: Route.MetaArgs) {
  const canonical = canonicalUrl("fr");
  return [
    { title: pageTitle("fr") },
    { name: "description", content: pageDescription("fr") },
    { tagName: "link", rel: "canonical", href: canonical },
    { tagName: "link", rel: "alternate", hrefLang: "fr", href: canonical },
    { tagName: "link", rel: "alternate", hrefLang: "en", href: canonicalUrl("en") },
    { tagName: "link", rel: "alternate", hrefLang: "x-default", href: canonicalUrl("en") },
    { property: "og:type", content: "website" },
    { property: "og:title", content: pageTitle("fr") },
    { property: "og:description", content: pageDescription("fr") },
    { property: "og:url", content: canonical },
    { property: "og:image", content: `${seo.siteUrl}${seo.ogImage}` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: pageTitle("fr") },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: `${seo.siteUrl}${seo.ogImage}` },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.name,
        url: seo.siteUrl,
        jobTitle: profile.role.fr,
        description: seo.description.fr,
        email: `mailto:${profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "El Jadida",
          addressCountry: "MA",
        },
        knowsLanguage: ["ar", "fr", "en"],
      },
    },
  ];
}

export default function HomeFrRoute() {
  return <HomePage locale="fr" />;
}
