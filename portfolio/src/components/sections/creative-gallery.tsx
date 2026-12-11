import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useRef, useState } from "react";

import { creativeClients, creatives, type CreativeClient } from "~/content/site";
import type { Locale } from "~/content/site";
import { CreativePicture } from "~/components/ui/creative-picture";
import { Section } from "~/components/ui/section";
import { cn } from "~/lib/cn";

type Filter = CreativeClient | "all";

const INITIAL_COUNT = 9;

export function CreativeGallery({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const visibleCreatives = useMemo(() => creatives.filter((creative) => !creative.hidden), []);

  const filtered = useMemo(
    () =>
      filter === "all"
        ? visibleCreatives
        : visibleCreatives.filter((creative) => creative.clientKey === filter),
    [filter, visibleCreatives],
  );

  const displayed = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);
  const active = activeIndex === null ? null : (filtered[activeIndex] ?? null);

  function changeFilter(next: Filter) {
    setFilter(next);
    setShowAll(false);
    setActiveIndex(null);
  }

  function openCreative(slug: string) {
    setActiveIndex(filtered.findIndex((creative) => creative.slug === slug));
  }

  function go(delta: number) {
    if (activeIndex === null || filtered.length === 0) return;
    setActiveIndex((activeIndex + delta + filtered.length) % filtered.length);
  }

  function onTouchStart(event: React.TouchEvent) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function onTouchEnd(event: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 50) return;
    go(delta < 0 ? 1 : -1);
  }

  return (
    <Section
      id="creatives"
      label={locale === "fr" ? "Créations" : "Creative work"}
      title={locale === "fr" ? "Créations pour le feed." : "Feed-ready creative."}
    >
      <span id="creative" aria-hidden="true" />
      <div
        className="mb-8 flex flex-wrap gap-2"
        role="group"
        aria-label={locale === "fr" ? "Filtrer par client" : "Filter by client"}
      >
        {creativeClients.map((client) => {
          const count =
            client.id === "all"
              ? visibleCreatives.length
              : visibleCreatives.filter((creative) => creative.clientKey === client.id).length;
          if (count === 0) return null;
          const selected = filter === client.id;
          return (
            <button
              key={client.id}
              type="button"
              aria-pressed={selected}
              onClick={() => changeFilter(client.id)}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[0.68rem] font-semibold tracking-[0.14em] uppercase transition-colors",
                selected
                  ? "border-ink bg-ink text-background"
                  : "border-line text-muted hover:border-ink hover:text-ink bg-transparent",
              )}
            >
              {client.label[locale]}
              <span
                className={cn("text-[0.6rem]", selected ? "text-background/60" : "text-muted/70")}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <AnimatePresence initial={false}>
          {displayed.map((creative) => (
            <motion.button
              key={creative.slug}
              type="button"
              layout
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
              transition={{ duration: reduceMotion ? 0 : 0.28 }}
              onClick={() => openCreative(creative.slug)}
              data-testid="creative-thumbnail"
              aria-haspopup="dialog"
              aria-label={`${locale === "fr" ? "Ouvrir" : "Open"} ${creative.title[locale]}`}
              className="group block text-left focus-visible:outline-offset-4"
            >
              <motion.div
                layoutId={`creative-${creative.slug}`}
                className="relative aspect-square overflow-hidden border border-line bg-[#11120e]"
              >
                <CreativePicture
                  slug={creative.slug}
                  alt={creative.alt[locale]}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 46vw"
                  fill
                  fit="contain"
                  className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02]"
                />
              </motion.div>
              <div className="mt-3 flex items-start justify-between gap-3">
                <div>
                  <p className="text-muted text-[0.6rem] font-semibold tracking-[0.14em] uppercase">
                    {creative.client}
                  </p>
                  <p className="mt-1 text-sm leading-tight font-medium">{creative.title[locale]}</p>
                </div>
                <ArrowRight
                  className="text-muted mt-0.5 size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {!showAll && filtered.length > INITIAL_COUNT ? (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="btn btn-secondary"
          >
            {locale === "fr" ? "Tout afficher" : "Show all"} ({filtered.length})
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <Dialog.Root
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="bg-ink/85 fixed inset-0 z-50 backdrop-blur-sm" />
          <Dialog.Content
            className="fixed inset-0 z-50 flex flex-col outline-none"
            aria-describedby={undefined}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                go(1);
              }
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                go(-1);
              }
            }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <Dialog.Title className="sr-only">
              {active ? `${active.client} — ${active.title[locale]}` : "Creative work"}
            </Dialog.Title>

            <div className="text-background flex items-center justify-between gap-4 px-4 py-4 md:px-8">
              <p className="text-background/70 text-[0.65rem] font-semibold tracking-[0.16em] uppercase">
                {active ? active.client : ""}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-background/70 text-[0.65rem] font-semibold tracking-[0.16em] uppercase">
                  {activeIndex === null
                    ? ""
                    : `${String(activeIndex + 1).padStart(2, "0")} / ${String(filtered.length).padStart(2, "0")}`}
                </span>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    className="text-background hover:bg-background/10 inline-flex size-11 items-center justify-center rounded-full transition-colors"
                    aria-label={locale === "fr" ? "Fermer la création" : "Close creative"}
                  >
                    <X className="size-5" aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center gap-3 px-3 pb-3 md:gap-6 md:px-8">
              <button
                type="button"
                onClick={() => go(-1)}
                className="border-background/25 text-background hover:bg-background/10 hidden size-11 shrink-0 items-center justify-center rounded-full border transition-colors md:inline-flex"
                aria-label={locale === "fr" ? "Création précédente" : "Previous creative"}
              >
                <ArrowLeft className="size-5" aria-hidden="true" />
              </button>

              <div className="relative flex min-h-0 flex-1 items-center justify-center">
                {active ? (
                  <motion.div
                    key={active.slug}
                    layoutId={`creative-${active.slug}`}
                    transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="border-background/15 max-w-full overflow-hidden border bg-[#11120e]"
                    style={{ width: "min(100%, calc(100dvh - 11rem))", aspectRatio: "1 / 1" }}
                  >
                    <CreativePicture
                      slug={active.slug}
                      alt={active.alt[locale]}
                      sizes="(min-width: 1024px) 78vw, 88vw"
                      fill
                      fit="contain"
                      priority
                      pictureClassName="block h-full w-full"
                    />
                  </motion.div>
                ) : null}
              </div>

              <button
                type="button"
                onClick={() => go(1)}
                className="border-background/25 text-background hover:bg-background/10 hidden size-11 shrink-0 items-center justify-center rounded-full border transition-colors md:inline-flex"
                aria-label={locale === "fr" ? "Création suivante" : "Next creative"}
              >
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="border-background/15 text-background border-t px-4 py-4 md:px-8">
              <p className="font-serif text-2xl leading-tight tracking-tight md:text-3xl">
                {active?.title[locale]}
              </p>
              {active ? <p className="text-background/60 mt-1 text-xs">{active.client}</p> : null}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </Section>
  );
}
