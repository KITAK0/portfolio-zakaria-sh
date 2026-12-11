import { BarChart3, Hammer, Search, Target } from "lucide-react";

import { process } from "~/content/site";
import type { Locale } from "~/content/site";

const icons = [Search, Target, Hammer, BarChart3];

export function Process({ locale }: { locale: Locale }) {
  return (
    <section className="border-line bg-ink text-background border-t">
      <div className="container-page py-14 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-signal-bright text-[0.6875rem] font-semibold tracking-[0.18em] uppercase">
              {locale === "fr" ? "Méthode" : "Process"}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95] tracking-[-0.02em]">
              {locale === "fr" ? "Quatre étapes." : "Four steps."}
            </h2>
          </div>
        </div>

        <ol className="border-background/15 mt-10 grid gap-px border-t sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => {
            const Icon = icons[index] ?? Search;
            return (
              <li
                key={step.number}
                className="border-background/15 flex items-center justify-between gap-4 border-b py-6 sm:border-b-0 sm:py-8 sm:pr-4 lg:border-r lg:pr-6 lg:last:border-r-0"
              >
                <div>
                  <p className="text-background/50 text-[0.65rem] font-semibold tracking-[0.16em]">
                    {step.number}
                  </p>
                  <h3 className="mt-2 text-lg font-medium tracking-tight">{step.title[locale]}</h3>
                </div>
                <Icon className="text-signal-bright size-6 shrink-0" aria-hidden="true" />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
