import { HomePage } from "~/components/home-page";
import { profile, seo } from "~/content/site";
import { canonicalUrl, pageDescription, pageTitle } from "~/lib/seo";

import type { Route } from "./+types/home";

export function meta(_: Route.MetaArgs) {
  const canonical = canonicalUrl("en");
  return [
    { title: pageTitle("en") },
    { name: "description", content: pageDescription("en") },
    { tagName: "link", rel: "canonical", href: canonical },
    { tagName: "link", rel: "alternate", hrefLang: "en", href: canonical },
    { tagName: "link", rel: "alternate", hrefLang: "fr", href: canonicalUrl("fr") },
    { tagName: "link", rel: "alternate", hrefLang: "x-default", href: canonical },
    { property: "og:type", content: "website" },
    { property: "og:title", content: pageTitle("en") },
    { property: "og:description", content: pageDescription("en") },
    { property: "og:url", content: canonical },
    { property: "og:image", content: `${seo.siteUrl}${seo.ogImage}` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: pageTitle("en") },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: `${seo.siteUrl}${seo.ogImage}` },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.name,
        url: seo.siteUrl,
        jobTitle: profile.role.en,
        description: seo.description.en,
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

export default function HomeRoute() {
  return <HomePage locale="en" />;
}
