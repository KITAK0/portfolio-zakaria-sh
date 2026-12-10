import { seo } from "~/content/site";
import type { Locale } from "~/content/site";

export function pageTitle(locale: Locale): string {
  return seo.title[locale];
}

export function pageDescription(locale: Locale): string {
  return seo.description[locale];
}

export function canonicalUrl(locale: Locale, path = "/"): string {
  const suffix = locale === "en" ? path : path === "/" ? "/fr" : `/fr${path}`;
  return `${seo.siteUrl}${suffix === "/" ? "/" : suffix}`;
}

export function languageAlternates(path = "/") {
  return [
    { hrefLang: "en", href: canonicalUrl("en", path) },
    { hrefLang: "fr", href: canonicalUrl("fr", path) },
    { hrefLang: "x-default", href: canonicalUrl("en", path) },
  ];
}
