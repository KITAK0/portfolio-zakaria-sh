import { services } from "~/content/site";
import type { Locale } from "~/content/site";
import { Section } from "~/components/ui/section";

export function Services({ locale }: { locale: Locale }) {
  return (
    <Section
      id="services"
      label="Services"
      title={locale === "fr" ? "Ce que je fais." : "What I do."}
      intro={locale === "fr" ? "Stratégie, contenu, campagnes, design, reporting." : "Strategy, content, campaigns, design, reporting."}
    >
      <div className="border-line border-t">
        {services.map((service, index) => (
          <article
            key={service.id}
            className="group border-line grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-4 gap-y-1 border-b py-5 md:grid-cols-[3.5rem_minmax(0,1fr)] md:gap-8 md:py-6"
          >
            <span className="text-muted group-hover:text-signal font-serif text-lg transition-colors md:text-xl">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-lg leading-tight font-medium tracking-tight md:text-xl">
              {service.title[locale]}
            </h3>
          </article>
        ))}
      </div>
    </Section>
  );
}
