import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

import { publishedCaseStudies } from "~/content/site";
import type { CaseStudy, Locale } from "~/content/site";
import { CreativePicture, SitePicture } from "~/components/ui/creative-picture";
import { Section } from "~/components/ui/section";

function host(study: CaseStudy) {
  if (!study.liveUrl.value) return study.client.toLowerCase().replace(/\s+/g, "") + ".ma";
  try {
    return new URL(study.liveUrl.value).hostname.replace(/^www\./, "");
  } catch {
    return study.client.toLowerCase().replace(/\s+/g, "") + ".ma";
  }
}

export function SelectedWork({ locale }: { locale: Locale }) {
  const studies = publishedCaseStudies();
  const home = locale === "en" ? "/" : "/fr";
  const casePath = (slug: string) => `${home === "/" ? "" : home}/work/${slug}`;

  return (
    <Section
      id="work"
      label={locale === "fr" ? "Projets sélectionnés" : "Selected work"}
      title={locale === "fr" ? "Quatre projets, quatre univers." : "Four projects, four worlds."}
    >
      <div className="grid gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-14">
        {studies.map((study, index) => {
          const isSocial = Boolean(study.coverCreativeSlug);
          const cardClass = "group block focus-visible:outline-offset-8";
          const content = (
            <>
              <div className="border-line bg-raised overflow-hidden border">
                {!isSocial ? (
                  <div className="border-line bg-surface flex items-center gap-2 border-b px-3 py-2.5">
                    <span className="flex gap-1.5" aria-hidden="true">
                      <span className="bg-line size-2 rounded-full" />
                      <span className="bg-line size-2 rounded-full" />
                      <span className="bg-line size-2 rounded-full" />
                    </span>
                    <span className="text-muted mx-auto truncate text-[0.6rem] font-semibold tracking-[0.12em] uppercase">
                      {host(study)}
                    </span>
                    <span className="text-muted w-8 text-right text-[0.6rem] font-semibold tracking-[0.12em]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                ) : null}

                <div
                  className={`bg-surface relative overflow-hidden [container-type:size] ${
                    isSocial ? "aspect-[4/3]" : "aspect-[16/11]"
                  }`}
                >
                  {study.screens ? (
                    <SitePicture
                      slug={study.screens.full}
                      alt={study.coverAlt[locale]}
                      sizes="(min-width: 768px) 46vw, 92vw"
                      className="site-scroll absolute inset-x-0 top-0 w-full object-cover object-top"
                    />
                  ) : study.coverCreativeSlug ? (
                    <CreativePicture
                      slug={study.coverCreativeSlug}
                      alt={study.coverAlt[locale]}
                      sizes="(min-width: 768px) 46vw, 92vw"
                      fill
                      className="transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : null}
                </div>
              </div>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-3xl leading-none tracking-tight md:text-4xl">
                    {study.client}
                  </h3>
                  <p className="text-muted mt-2 text-[0.65rem] font-semibold tracking-[0.14em] uppercase">
                    {isSocial
                      ? locale === "fr"
                        ? "Créations sociales"
                        : "Social creatives"
                      : study.industry[locale]}
                  </p>
                </div>
                <span className="border-line text-muted group-hover:border-signal group-hover:text-signal inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </div>
            </>
          );

          return isSocial ? (
            <a key={study.slug} href={`${home}#creative`} className={cardClass}>
              {content}
            </a>
          ) : (
            <Link key={study.slug} to={casePath(study.slug)} className={cardClass}>
              {content}
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
