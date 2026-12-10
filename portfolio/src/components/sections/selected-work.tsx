import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

import { publishedCaseStudies } from "~/content/site";
import type { Locale } from "~/content/site";
import { CreativePicture } from "~/components/ui/creative-picture";
import { Section } from "~/components/ui/section";

export function SelectedWork({ locale }: { locale: Locale }) {
  const studies = publishedCaseStudies();
  const home = locale === "en" ? "/" : "/fr";
  const casePath = (slug: string) => `${home === "/" ? "" : home}/work/${slug}`;

  return (
    <Section
      id="work"
      label={locale === "fr" ? "Travail sélectionné" : "Selected work"}
      title={locale === "fr" ? "Campagnes pensées pour être vues." : "Campaigns built to be seen."}
      intro={
        locale === "fr"
          ? "Une sélection de projets où stratégie, contenu et exécution se rencontrent. Les études de cas sont ajoutées au fur et à mesure de la vérification des résultats."
          : "A selection of projects where strategy, content and execution meet. Case studies are added as results are verified."
      }
    >
      <div className="grid gap-6">
        {studies.map((study) => {
          const summary = study.summary.value?.[locale];
          return (
            <article
              key={study.slug}
              className="group border-line bg-raised grid overflow-hidden border md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
            >
              <Link
                to={casePath(study.slug)}
                className="bg-surface relative flex items-center justify-center overflow-hidden"
              >
                {study.coverCreativeSlug ? (
                  <CreativePicture
                    slug={study.coverCreativeSlug}
                    alt={study.coverAlt[locale]}
                    sizes="(min-width: 768px) 46vw, 100vw"
                    className="transition-transform duration-500 group-hover:scale-[1.025]"
                  />
                ) : (
                  <img
                    src={study.cover}
                    alt={study.coverAlt[locale]}
                    className="aspect-square h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                  />
                )}
                <span className="sr-only">
                  {study.client} — {locale === "fr" ? "voir l'étude de cas" : "view case study"}
                </span>
              </Link>

              <div className="flex flex-col justify-between gap-8 p-6 md:p-10">
                <div>
                  <p className="label">
                    {study.industry[locale]} · {study.location[locale]}
                  </p>
                  <h3 className="mt-4 font-serif text-4xl leading-none tracking-tight md:text-5xl">
                    {study.client}
                  </h3>
                  {summary ? (
                    <p className="text-muted mt-5 max-w-xl text-sm leading-7 md:text-base">
                      {summary}
                    </p>
                  ) : null}
                </div>

                <div className="border-line flex flex-wrap items-center justify-between gap-4 border-t pt-5">
                  <div className="text-muted flex flex-wrap gap-x-6 gap-y-2 text-[0.65rem] font-semibold tracking-[0.14em] uppercase">
                    {study.role.value ? <span>{study.role.value[locale]}</span> : null}
                    {study.period.value ? <span>{study.period.value}</span> : null}
                    <span>{locale === "fr" ? "Étude de cas" : "Case study"}</span>
                  </div>
                  <Link
                    to={casePath(study.slug)}
                    className="text-signal inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.14em] uppercase"
                  >
                    {locale === "fr" ? "Lire l'étude" : "Read the study"}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="border-line bg-surface text-muted mt-8 flex flex-wrap items-center justify-between gap-4 border px-5 py-4 text-xs">
        <p>
          {locale === "fr"
            ? "Italset, Chez Massimo et KH Global Tax Advisory sont en cours de documentation."
            : "Italset, Chez Massimo and KH Global Tax Advisory are being documented."}
        </p>
        <a
          href={`${home}#creatives`}
          className="text-ink hover:text-signal font-semibold tracking-[0.14em] uppercase"
        >
          {locale === "fr" ? "Voir les créations" : "See the creative work"}
        </a>
      </div>
    </Section>
  );
}
