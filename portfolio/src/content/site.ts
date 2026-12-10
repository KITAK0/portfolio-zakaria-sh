export type Locale = "en" | "fr";

export type Localized = Record<Locale, string>;

export const defaultLocale: Locale = "en";

export const todo = (note: string) => `TODO: ${note}`;

export type Claim<T> =
  | { readonly status: "confirmed"; readonly value: T }
  | { readonly status: "pending"; readonly value: null; readonly note: string };

export const confirmed = <T>(value: T): Claim<T> => ({ status: "confirmed", value });

export const pending = <T = never>(note: string): Claim<T> => ({
  status: "pending",
  value: null,
  note: todo(note),
});

export const profile = {
  name: "Zakaria Souhar",
  role: {
    en: "Strategic & Digital Marketer",
    fr: "Marketing stratégique et digital",
  },
  intro: {
    en: "Marketing specialist with experience in strategic planning, content production and campaign execution for Moroccan and international brands.",
    fr: "Spécialiste marketing avec de l'expérience en planification stratégique, production de contenu et exécution de campagnes pour des marques marocaines et internationales.",
  },
  location: {
    en: "El Jadida, Morocco",
    fr: "El Jadida, Maroc",
  },
  email: "sh.kzakaria98@gmail.com",
  phone: "0613031413",
  phoneHref: "tel:+212613031413",
  address: "79 Rue 1 Hay Erryad, El Jadida",
  cvPath: "/zakaria-souhar.pdf",
  cvUpdated: pending<string>("Confirm the latest CV PDF before launch"),
} as const;

export function localePath(locale: Locale, path = "/"): string {
  if (locale === "en") return path;
  return path === "/" ? "/fr" : `/fr${path}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "fr" : "en";
}

export function localized(value: Localized, locale: Locale): string {
  return value[locale];
}
