import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

import { caseStudies, publishedCaseStudies } from "~/content/site";
import type { CaseStudy, Locale } from "~/content/site";
import { CreativePicture } from "~/components/ui/creative-picture";

export function CaseStudyPage({ study, locale }: { study: CaseStudy; locale: Locale }) {
  const home = locale === "en" ? "/" : "/fr";
  const casePath = (slug: string) => `${home === "/" ? "" : home}/work/${slug}`;
  const published = publishedCaseStudies();
  const currentIndex = published.findIndex((item) => item.slug === study.slug);
  const next = published[(currentIndex + 1) % published.length];

  const sections = [
    {
      label: locale === "fr" ? "Le défi" : "The challenge",
      value: study.challenge.value?.[locale],
    },
    {
      label: locale === "fr" ? "La stratégie" : "The strategy",
      value: study.strategy.value?.[locale],
    },
    {
      label: locale === "fr" ? "L'exécution" : "The execution",
      value: study.execution.value?.[locale],
    },
  ].filter((section) => Boolean(section.value));

  const confirmedResults = study.results
    .filter((result) => result.value.status === "confirmed")
    .map((result) => ({
      label: result.label[locale],
      value: result.value.status === "confirmed" ? result.value.value : "",
    }));

  return (
    <div className="bg-background text-ink min-h-screen">
      <div className="container-page py-8 md:py-12">
        <Link
          to={`${home}#work`}
          className="text-muted hover:text-ink inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.14em] uppercase"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          {locale === "fr" ? "Retour aux projets" : "Back to work"}
        </Link>

        <header className="border-line mt-10 grid gap-8 border-b pb-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-end">
          <div>
            <p className="label">
              {study.industry[locale]} · {study.location[locale]}
            </p>
            <h1 className="mt-4 font-serif text-[clamp(3.5rem,10vw,9rem)] leading-[0.86] tracking-[-0.035em]">
              {study.client}
            </h1>
            {study.summary.value ? (
              <p className="text-muted mt-6 max-w-2xl text-base leading-8 md:text-lg">
                {study.summary.value[locale]}
              </p>
            ) : null}
          </div>

          <dl className="border-line grid gap-3 border-t pt-5 text-sm md:border-t-0 md:pt-0">
            {study.role.value ? (
              <div className="border-line flex justify-between gap-4 border-b pb-3">
                <dt className="text-muted">{locale === "fr" ? "Rôle" : "Role"}</dt>
                <dd className="max-w-[60%] text-right font-medium">{study.role.value[locale]}</dd>
              </div>
            ) : null}
            {study.period.value ? (
              <div className="border-line flex justify-between gap-4 border-b pb-3">
                <dt className="text-muted">{locale === "fr" ? "Période" : "Period"}</dt>
                <dd className="text-right font-medium">{study.period.value}</dd>
              </div>
            ) : null}
            <div className="flex justify-between gap-4">
              <dt className="text-muted">{locale === "fr" ? "Statut" : "Status"}</dt>
              <dd className="text-right font-medium">{locale === "fr" ? "Publié" : "Published"}</dd>
            </div>
            {study.liveUrl.value ? (
              <a
                href={study.liveUrl.value}
                target="_blank"
                rel="noreferrer noopener"
                className="text-signal mt-2 inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.14em] uppercase"
              >
                {locale === "fr" ? "Voir le site" : "Visit the live site"}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </dl>
        </header>

        <figure className="border-line bg-surface mt-10 overflow-hidden border">
          {study.coverCreativeSlug ? (
            <CreativePicture
              slug={study.coverCreativeSlug}
              alt={study.coverAlt[locale]}
              sizes="(min-width: 1024px) 90vw, 100vw"
              priority
            />
          ) : (
            <img
              src={study.cover}
              alt={study.coverAlt[locale]}
              className="h-auto w-full object-cover"
            />
          )}
          <figcaption className="border-line bg-raised text-muted border-t px-4 py-3 text-[0.62rem] font-semibold tracking-[0.14em] uppercase">
            {study.client} · {study.industry[locale]}
          </figcaption>
        </figure>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div className="space-y-10">
            {sections.map((section) => (
              <section key={section.label}>
                <h2 className="text-signal text-[0.68rem] font-semibold tracking-[0.16em] uppercase">
                  {section.label}
                </h2>
                <p className="text-muted mt-3 max-w-3xl text-base leading-8 md:text-lg">
                  {section.value}
                </p>
              </section>
            ))}
          </div>

          <aside>
            <div className="border-line bg-surface border p-6">
              <p className="label">{locale === "fr" ? "Résultats" : "Results"}</p>
              {confirmedResults.length > 0 ? (
                <dl className="mt-4 space-y-3">
                  {confirmedResults.map((result) => (
                    <div
                      key={result.label}
                      className="border-line flex items-baseline justify-between gap-4 border-b pb-2"
                    >
                      <dt className="text-muted text-sm">{result.label}</dt>
                      <dd className="font-serif text-2xl">{result.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="text-muted mt-3 text-sm leading-6">
                  {locale === "fr"
                    ? "Les résultats chiffrés sont en cours de vérification et ne sont pas publiés avant confirmation."
                    : "Numeric results are being verified and are not published before confirmation."}
                </p>
              )}
            </div>
          </aside>
        </div>

        {next && next.slug !== study.slug ? (
          <Link
            to={casePath(next.slug)}
            className="group border-line mt-16 flex flex-col gap-4 border-t pt-8 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="label">{locale === "fr" ? "Projet suivant" : "Next project"}</p>
              <p className="group-hover:text-signal mt-3 font-serif text-4xl leading-none tracking-tight transition-colors md:text-6xl">
                {next.client}
              </p>
            </div>
            <ArrowUpRight
              className="text-muted size-8 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </Link>
        ) : null}

        <div className="border-line mt-12 border-t pt-6">
          <Link to={`${home}#contact`} className="btn btn-primary">
            {locale === "fr" ? "Démarrer une conversation" : "Start a conversation"}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function findCaseStudy(slug: string | undefined) {
  return caseStudies.find((study) => study.slug === slug && study.status === "published");
}
