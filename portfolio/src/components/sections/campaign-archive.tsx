import { campaigns } from "~/content/site";
import type { Locale } from "~/content/site";
import { CampaignPicture } from "~/components/ui/creative-picture";
import { Section } from "~/components/ui/section";

function slugFromSrc(src: string) {
  return (
    src
      .split("/")
      .pop()
      ?.replace(/\.[^.]+$/, "") ?? ""
  );
}

export function CampaignArchive({ locale }: { locale: Locale }) {
  return (
    <Section
      id="archive"
      label={locale === "fr" ? "Archives" : "Archive"}
      title={
        locale === "fr" ? "D'autres campagnes, d'autres formats." : "More campaigns, more formats."
      }
      intro={
        locale === "fr"
          ? "Une archive de travaux sociaux réalisés pour des marques au Maroc. Les résultats ne sont affichés que lorsqu'ils sont vérifiés."
          : "An archive of social work produced for brands in Morocco. Results are only shown once they are verified."
      }
    >
      <div className="grid gap-6 md:grid-cols-2">
        {campaigns.map((campaign) => (
          <article key={campaign.id} className="border-line bg-raised border">
            <div className="bg-line grid grid-cols-2 gap-px">
              {campaign.images.slice(0, 2).map((image, index) => (
                <div
                  key={image.src}
                  className={
                    campaign.images.length === 1
                      ? "bg-surface col-span-2 aspect-[4/3] overflow-hidden"
                      : "bg-surface aspect-[4/5] overflow-hidden"
                  }
                >
                  <CampaignPicture
                    slug={slugFromSrc(image.src)}
                    alt={image.alt[locale]}
                    sizes="(min-width: 768px) 25vw, 45vw"
                    fill
                    priority={index === 0 && campaign.id === "morholidays"}
                  />
                </div>
              ))}
            </div>
            <div className="p-5 md:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-muted text-[0.62rem] font-semibold tracking-[0.14em] uppercase">
                  {campaign.sector[locale]}
                </p>
                <p className="text-muted text-[0.62rem] font-semibold tracking-[0.14em] uppercase">
                  {String(campaign.images.length).padStart(2, "0")}{" "}
                  {locale === "fr" ? "visuels" : "visuals"}
                </p>
              </div>
              <h3 className="mt-2 font-serif text-3xl leading-none tracking-tight">
                {campaign.client}
              </h3>
              <p className="text-muted mt-3 max-w-lg text-sm leading-6">
                {campaign.description[locale]}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
