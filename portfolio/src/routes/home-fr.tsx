import { HomePage } from "~/components/home-page";
import { pageDescription, pageTitle } from "~/lib/seo";

import type { Route } from "./+types/home-fr";

export function meta(_: Route.MetaArgs) {
  return [
    { title: pageTitle("fr") },
    { name: "description", content: pageDescription("fr") },
    { tagName: "link", rel: "alternate", hrefLang: "fr", href: "/fr" },
    { tagName: "link", rel: "alternate", hrefLang: "en", href: "/" },
  ];
}

export default function HomeFrRoute() {
  return <HomePage locale="fr" />;
}
