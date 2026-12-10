import { process } from "~/content/site";
import type { Locale } from "~/content/site";

export function Process({ locale }: { locale: Locale }) {
  return (
    <section className="border-line bg-ink text-background border-t">
      <div className="container-page py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-end">
          <div>
            <p className="text-signal-bright text-[0.6875rem] font-semibold tracking-[0.18em] uppercase">
              {locale === "fr" ? "Méthode" : "Process"}
            </p>
            <h2 className="mt-4 max-w-xl font-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.95] tracking-[-0.02em]">
              {locale === "fr" ? "Quatre temps. Aucun détour." : "Four steps. No detours."}
            </h2>
          </div>
          <p className="text-background/65 max-w-xl text-sm leading-7 md:text-base">
            {locale === "fr"
              ? "Chaque mission avance par étapes courtes et lisibles, pour garder la stratégie, la création et la mesure dans la même conversation."
              : "Every engagement moves in short, legible steps so strategy, creative and measurement stay in the same conversation."}
          </p>
        </div>

        <ol className="border-background/15 bg-background/15 mt-12 grid gap-px border sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step) => (
            <li key={step.number} className="bg-ink p-6 md:p-7">
              <p className="text-signal-bright font-serif text-3xl">{step.number}</p>
              <h3 className="mt-8 text-lg font-medium tracking-tight">{step.title[locale]}</h3>
              <p className="text-background/60 mt-3 text-sm leading-6">
                {step.description[locale]}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
