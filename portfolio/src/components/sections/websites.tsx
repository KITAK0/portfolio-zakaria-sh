import { ArrowUpRight } from "lucide-react";

import { websites } from "~/content/site";
import type { Locale } from "~/content/site";
import { Section } from "~/components/ui/section";

export function Websites({ locale }: { locale: Locale }) {
  return (
    <Section
      id="websites"
      label={locale === "fr" ? "Sites web" : "Websites"}
      title={locale === "fr" ? "Une liste de sites en circulation." : "A working list of websites."}
      intro={
        locale === "fr"
          ? "Des sites liés à mon environnement de travail. Les rôles et périmètres exacts sont en cours de confirmation."
          : "Websites connected to my working environment. Exact roles and scope are being confirmed."
      }
    >
      <ul className="border-line grid border-t sm:grid-cols-2">
        {websites.map((website) => (
          <li key={website.name} className="border-line border-b sm:odd:border-r">
            <a
              href={website.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group hover:bg-surface flex min-h-16 items-center justify-between gap-4 px-2 py-4 text-sm transition-colors md:px-4"
            >
              <span className="font-medium">{website.name}</span>
              <ArrowUpRight
                className="text-muted size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
