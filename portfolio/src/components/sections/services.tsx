import { services } from "~/content/site";
import type { Locale } from "~/content/site";
import { Section } from "~/components/ui/section";

export function Services({ locale }: { locale: Locale }) {
  return (
    <Section
      id="services"
      label={locale === "fr" ? "Services" : "Services"}
      title={
        locale === "fr" ? "De la stratégie à l'exécution." : "From strategy to the thing itself."
      }
      intro={
        locale === "fr"
          ? "Un mix pratique de réflexion, de production et de coordination — pensé pour les marques qui doivent avancer, pas seulement paraître occupées."
          : "A practical mix of thinking, making and coordination — built for brands that need to move, not just look busy."
      }
    >
      <div className="border-line border-t">
        {services.map((service, index) => (
          <article
            key={service.id}
            className="group border-line grid gap-3 border-b py-7 md:grid-cols-[4rem_minmax(0,0.72fr)_minmax(0,1.28fr)] md:items-start md:gap-8 md:py-9"
          >
            <span className="text-muted group-hover:text-signal font-serif text-xl transition-colors md:text-2xl">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-xl leading-tight font-medium tracking-tight md:text-2xl">
              {service.title[locale]}
            </h3>
            <p className="text-muted max-w-2xl text-sm leading-7 md:text-base">
              {service.description[locale]}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
