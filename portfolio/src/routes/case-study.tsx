import { useLoaderData } from "react-router";

import { SiteShell } from "~/components/layout/site-shell";
import { CaseStudyPage, findCaseStudy } from "~/components/pages/case-study-page";
import { canonicalUrl, languageAlternates, pageDescription } from "~/lib/seo";

import type { Route } from "./+types/case-study";

export async function loader({ params }: Route.LoaderArgs) {
  const study = findCaseStudy(params.slug);

  if (!study) {
    throw new Response("Case study not found", { status: 404 });
  }

  return { study };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData?.study) return [];

  const { study } = loaderData;
  const path = `/work/${study.slug}`;

  return [
    { title: `${study.client} — Zakaria Souhar` },
    { name: "description", content: study.summary.value?.en ?? pageDescription("en") },
    { tagName: "link", rel: "canonical", href: canonicalUrl("en", path) },
    ...languageAlternates(path).map((alternate) => ({
      tagName: "link" as const,
      rel: "alternate",
      hrefLang: alternate.hrefLang,
      href: alternate.href,
    })),
  ];
}

export default function CaseStudyRoute() {
  const { study } = useLoaderData<typeof loader>();

  return (
    <SiteShell locale="en">
      <CaseStudyPage study={study} locale="en" />
    </SiteShell>
  );
}
