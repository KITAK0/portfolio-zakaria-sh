import type { Locale } from "~/content/site";
import { profile } from "~/content/site";

export type MetaArgs = {
  locale: Locale;
};

export function pageTitle(locale: Locale) {
  return locale === "fr"
    ? `${profile.name} — Marketing stratégique et digital`
    : `${profile.name} — Strategic & Digital Marketer`;
}

export function pageDescription(locale: Locale) {
  return profile.intro[locale];
}
