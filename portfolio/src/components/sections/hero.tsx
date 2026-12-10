import { ArrowDown, ArrowUpRight } from "lucide-react";

import { bestCreativeSlug, creatives, hero, profile } from "~/content/site";
import type { Locale } from "~/content/site";
import { CreativePicture } from "~/components/ui/creative-picture";

export function Hero({ locale }: { locale: Locale }) {
  const home = locale === "en" ? "/" : "/fr";
  const feature = creatives.find((creative) => creative.slug === bestCreativeSlug) ?? creatives[0];

  return (
    <section className="relative overflow-hidden">
      <div className="container-page grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.82fr)] lg:items-end lg:gap-16 lg:py-24">
        <div className="relative z-10">
          <p className="text-muted flex items-center gap-3 text-[0.68rem] font-semibold tracking-[0.18em] uppercase">
            <span className="bg-signal inline-block size-2 rounded-full" aria-hidden="true" />
            {hero.kicker[locale]}
          </p>

          <h1 className="mt-7 max-w-3xl font-serif text-[clamp(3.6rem,9vw,8.5rem)] leading-[0.86] tracking-[-0.035em]">
            {hero.headline[locale]}
          </h1>

          <p className="text-muted mt-8 max-w-xl text-base leading-7 md:text-lg md:leading-8">
            {hero.intro[locale]}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href={`${home}#work`} className="btn btn-primary">
              {hero.primaryCta[locale]}
              <ArrowDown className="size-3.5" aria-hidden="true" />
            </a>
            <a href={`${home}#contact`} className="btn btn-secondary">
              {hero.secondaryCta[locale]}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <ul className="border-line text-muted mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t pt-5 text-xs font-medium tracking-[0.14em] uppercase">
            {hero.proof.map((item) => (
              <li key={item.en} className="flex items-center gap-2">
                <span className="bg-signal inline-block size-1 rounded-full" aria-hidden="true" />
                {item[locale]}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:mr-0">
          <div
            className="border-line absolute -inset-3 translate-x-3 translate-y-3 border"
            aria-hidden="true"
          />
          <figure className="border-line bg-surface relative overflow-hidden border">
            <CreativePicture
              slug={feature?.slug ?? bestCreativeSlug}
              alt={feature?.alt[locale] ?? ""}
              sizes="(min-width: 1024px) 36vw, 90vw"
              priority
            />
            <figcaption className="border-line bg-raised text-muted flex items-center justify-between gap-4 border-t px-4 py-3 text-[0.65rem] font-semibold tracking-[0.14em] uppercase">
              <span>MorHolidays · {feature?.title[locale]}</span>
              <span className="text-signal">01</span>
            </figcaption>
          </figure>
          <p className="mt-4 font-serif text-2xl leading-tight tracking-tight">
            {locale === "fr"
              ? "Des campagnes qui rendent une marque reconnaissable."
              : "Campaigns that make a brand recognisable."}
          </p>
        </div>
      </div>

      <div className="container-page">
        <div className="border-line text-muted flex flex-wrap items-center justify-between gap-4 border-t py-5 text-[0.65rem] font-semibold tracking-[0.16em] uppercase">
          <span>{profile.location[locale]}</span>
          <span>{profile.availability[locale]}</span>
          <span className="text-signal">Portfolio 2026</span>
        </div>
      </div>
    </section>
  );
}
