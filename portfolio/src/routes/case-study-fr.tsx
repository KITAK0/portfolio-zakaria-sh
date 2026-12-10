import { useLoaderData } from "react-router";

import { SiteShell } from "~/components/layout/site-shell";
import { CaseStudyPage, findCaseStudy } from "~/components/pages/case-study-page";
import { canonicalUrl, pageDescription } from "~/lib/seo";

import type { Route } from "./+types/case-study-fr";

export async function loader({ params }: Route.LoaderArgs) {
  const study = findCaseStudy(params.slug);

  if (!study) {
    throw new Response("Étude de cas introuvable", { status: 404 });
  }

  return { study };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData?.study) return [];

  const { study } = loaderData;
  const path = `/work/${study.slug}`;

  return [
    { title: `${study.client} — Zakaria Souhar` },
    { name: "description", content: study.summary.value?.fr ?? pageDescription("fr") },
    { tagName: "link", rel: "canonical", href: canonicalUrl("fr", path) },
    { tagName: "link", rel: "alternate", hrefLang: "fr", href: canonicalUrl("fr", path) },
    { tagName: "link", rel: "alternate", hrefLang: "en", href: canonicalUrl("en", path) },
    { tagName: "link", rel: "alternate", hrefLang: "x-default", href: canonicalUrl("en", path) },
  ];
}

export default function CaseStudyFrRoute() {
  const { study } = useLoaderData<typeof loader>();

  return (
    <SiteShell locale="fr">
      <CaseStudyPage study={study} locale="fr" />
    </SiteShell>
  );
}
