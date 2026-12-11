import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import { useState } from "react";

import { moreWebsites, type MoreWebsite } from "~/content/site";
import type { Locale } from "~/content/site";
import { SitePicture } from "~/components/ui/creative-picture";

function siteUrl(domain: string) {
  return `https://${domain}`;
}

export function MoreWebsites({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<MoreWebsite | null>(null);

  return (
    <section id="more-websites" className="border-line border-t">
      <div className="container-page py-12 md:py-16">
        <h2 className="font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95] tracking-[-0.02em]">
          {locale === "fr" ? "Autres sites" : "More websites"}
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {moreWebsites.map((website) =>
            website.screens ? (
              <button
                key={website.domain}
                type="button"
                onClick={() => setActive(website)}
                className="group block text-left focus-visible:outline-offset-4"
              >
                <div className="border-line overflow-hidden rounded-card border">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#11120e]">
                    <SitePicture
                      slug={website.screens.desktop}
                      alt={`${website.domain} homepage`}
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
                      fill
                      fit="contain"
                      className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
                <div className="mt-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium tracking-tight">{website.domain}</p>
                    <p className="text-muted mt-1 text-[0.6rem] font-semibold tracking-[0.12em] uppercase">
                      {website.category[locale]}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="text-muted mt-0.5 size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ) : (
              <a
                key={website.domain}
                href={siteUrl(website.domain)}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-line hover:bg-surface flex aspect-[16/10] flex-col justify-between rounded-card border p-4 transition-colors"
              >
                <div>
                  <p className="text-sm font-medium tracking-tight">{website.domain}</p>
                  <p className="text-muted mt-1 text-[0.6rem] font-semibold tracking-[0.12em] uppercase">
                    {website.category[locale]}
                  </p>
                </div>
                <ArrowUpRight
                  className="text-muted self-end size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ),
          )}
        </div>
      </div>

      <Dialog.Root
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setActive(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="bg-ink/85 fixed inset-0 z-50 backdrop-blur-sm" />
          <Dialog.Content
            className="bg-background fixed inset-x-0 top-0 bottom-0 z-50 flex flex-col outline-none md:inset-8 md:rounded-card md:border md:border-line"
            aria-describedby={undefined}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-8">
              <div>
                <Dialog.Title className="font-serif text-2xl leading-tight tracking-tight md:text-3xl">
                  {active?.domain}
                </Dialog.Title>
                <p className="text-muted mt-1 text-[0.62rem] font-semibold tracking-[0.14em] uppercase">
                  {active?.category[locale]}
                </p>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="hover:bg-surface inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors"
                  aria-label={locale === "fr" ? "Fermer l'aperçu" : "Close preview"}
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </Dialog.Close>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4 md:px-8 md:pb-8">
              {active?.screens ? (
                <figure className="border-line bg-raised mx-auto max-w-5xl rounded-card border p-2 shadow-sm md:p-3">
                  <div className="border-line overflow-hidden rounded-xl border">
                    <div className="border-line bg-surface flex items-center gap-2 border-b px-3 py-2.5">
                      <span className="flex gap-1.5" aria-hidden="true">
                        <span className="bg-line size-2 rounded-full" />
                        <span className="bg-line size-2 rounded-full" />
                        <span className="bg-line size-2 rounded-full" />
                      </span>
                      <span className="text-muted mx-auto truncate text-[0.6rem] font-semibold tracking-[0.12em] uppercase">
                        {active.domain}
                      </span>
                    </div>
                    <SitePicture
                      slug={active.screens.full}
                      alt={`${active.domain} full homepage`}
                      sizes="(min-width: 1024px) 80vw, 96vw"
                      priority
                      fit="contain"
                      pictureClassName="block bg-[#11120e]"
                    />
                  </div>
                  <div className="bg-line mx-auto mt-3 h-1.5 w-28 rounded-full" aria-hidden="true" />
                </figure>
              ) : null}
            </div>

            <div className="border-line flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4 md:px-8">
              <p className="text-muted text-xs">
                {locale === "fr" ? "Aperçu du site" : "Website preview"}
              </p>
              {active ? (
                <a
                  href={siteUrl(active.domain)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  {locale === "fr" ? "Voir le site" : "Visit site"}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
