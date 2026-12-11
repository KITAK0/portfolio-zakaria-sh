import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

import { caseStudies, publishedCaseStudies } from "~/content/site";
import type { CaseStudy, Locale } from "~/content/site";
import { CreativePicture, SitePicture } from "~/components/ui/creative-picture";

function projectHost(study: CaseStudy) {
  if (!study.liveUrl.value) return study.client.toLowerCase().replace(/\s+/g, "") + ".ma";
  try {
    return new URL(study.liveUrl.value).hostname.replace(/^www\./, "");
  } catch {
    return study.client.toLowerCase().replace(/\s+/g, "") + ".ma";
  }
}

export function CaseStudyPage({ study, locale }: { study: CaseStudy; locale: Locale }) {
  const home = locale === "en" ? "/" : "/fr";
  const casePath = (slug: string) => `${home === "/" ? "" : home}/work/${slug}`;
  const published = publishedCaseStudies();
  const currentIndex = published.findIndex((item) => item.slug === study.slug);
  const next = published[(currentIndex + 1) % published.length];

  const bullets = study.bullets
    .map((bullet) => bullet.value?.[locale])
    .filter((value): value is string => Boolean(value));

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
            <p className="label">{study.industry[locale]}</p>
            <h1 className="mt-4 font-serif text-[clamp(3.5rem,10vw,9rem)] leading-[0.86] tracking-[-0.035em]">
              {study.client}
            </h1>
          </div>

          <div className="md:pb-2">
            {study.summary.value ? (
              <p className="text-muted max-w-xl text-base leading-8 md:text-lg">
                {study.summary.value[locale]}
              </p>
            ) : null}
            {study.liveUrl.value ? (
              <a
                href={study.liveUrl.value}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-6"
              >
                {locale === "fr" ? "Voir le site" : "Visit live site"}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </header>

        {study.screens ? (
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.45fr)] lg:items-start">
            <figure className="border-line bg-raised rounded-2xl border p-2 shadow-sm md:p-3">
              <div className="border-line overflow-hidden rounded-xl border">
                <div className="border-line bg-surface flex items-center gap-2 border-b px-3 py-2.5">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="bg-line size-2 rounded-full" />
                    <span className="bg-line size-2 rounded-full" />
                    <span className="bg-line size-2 rounded-full" />
                  </span>
                  <span className="text-muted mx-auto truncate text-[0.6rem] font-semibold tracking-[0.12em] uppercase">
                    {projectHost(study)}
                  </span>
                </div>
                <div className="max-h-[62vh] overflow-y-auto overscroll-contain">
                  <SitePicture
                    slug={study.screens.full}
                    alt={study.coverAlt[locale]}
                    sizes="(min-width: 1024px) 68vw, 92vw"
                    priority
                    className="w-full"
                  />
                </div>
              </div>
              <div className="bg-line mx-auto mt-3 h-1.5 w-28 rounded-full" aria-hidden="true" />
              <figcaption className="sr-only">
                {locale === "fr" ? "Aperçu du site" : "Website preview"} — {study.client}
              </figcaption>
            </figure>

            <figure className="mx-auto w-full max-w-[270px]">
              <div className="border-line bg-raised rounded-[2rem] border p-1.5 shadow-sm">
                <div className="border-line overflow-hidden rounded-[1.55rem] border">
                  <div className="max-h-[52vh] overflow-y-auto overscroll-contain">
                    <SitePicture
                      slug={study.screens.mobile}
                      alt={study.coverAlt[locale]}
                      sizes="270px"
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
              <figcaption className="text-muted mt-3 text-center text-[0.6rem] font-semibold tracking-[0.14em] uppercase">
                {locale === "fr" ? "Mobile" : "Mobile"}
              </figcaption>
            </figure>
          </div>
        ) : study.coverCreativeSlug ? (
          <figure className="border-line bg-raised mt-10 overflow-hidden rounded-2xl border p-2 md:p-3">
            <div className="border-line overflow-hidden rounded-xl border">
              <CreativePicture
                slug={study.coverCreativeSlug}
                alt={study.coverAlt[locale]}
                sizes="(min-width: 1024px) 86vw, 96vw"
                priority
              />
            </div>
          </figure>
        ) : null}

        {bullets.length > 0 ? (
          <ul className="border-line mt-12 grid gap-6 border-t pt-8 md:grid-cols-3">
            {bullets.map((bullet) => (
              <li key={bullet} className="text-muted text-sm leading-7">
                {bullet}
              </li>
            ))}
          </ul>
        ) : null}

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
