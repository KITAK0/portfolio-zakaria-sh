import { ArrowDownToLine } from "lucide-react";

import {
  about,
  capabilities,
  education,
  experience,
  languages,
  profile,
  software,
} from "~/content/site";
import type { Locale } from "~/content/site";
import { Section } from "~/components/ui/section";

export function About({ locale }: { locale: Locale }) {
  return (
    <Section
      id="about"
      label={about.label[locale]}
      title={about.title[locale]}
      intro={about.paragraphs[0][locale]}
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
        <aside className="relative">
          <div className="border-line bg-surface sticky top-24 border p-6 md:p-8">
            <div className="border-line bg-background flex aspect-square items-end justify-between border p-5">
              <span className="font-serif text-[clamp(5rem,14vw,10rem)] leading-[0.72] tracking-[-0.06em]">
                ZS
              </span>
              <span className="text-muted text-right text-[0.62rem] leading-5 font-semibold tracking-[0.16em] uppercase">
                {profile.role[locale]}
                <br />
                {profile.location[locale]}
              </span>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="border-line flex justify-between gap-4 border-b pb-3">
                <dt className="text-muted">{locale === "fr" ? "Disponibilité" : "Availability"}</dt>
                <dd className="text-right font-medium">{profile.availability[locale]}</dd>
              </div>
              <div className="border-line flex justify-between gap-4 border-b pb-3">
                <dt className="text-muted">{locale === "fr" ? "Langues" : "Languages"}</dt>
                <dd className="text-right font-medium">
                  {languages.map((item) => item.name[locale]).join(" · ")}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">{locale === "fr" ? "Basé à" : "Based in"}</dt>
                <dd className="text-right font-medium">{profile.location[locale]}</dd>
              </div>
            </dl>
            <a href={profile.cvPath} download className="btn btn-secondary mt-6 w-full">
              {locale === "fr" ? "Télécharger le CV" : "Download CV"}
              <ArrowDownToLine className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </aside>

        <div>
          <div className="grid gap-6 md:grid-cols-2">
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph.en}
                className="text-muted text-sm leading-7 md:text-base md:leading-8"
              >
                {paragraph[locale]}
              </p>
            ))}
          </div>

          <div className="border-line bg-line mt-10 grid gap-px border sm:grid-cols-3">
            {about.principles.map((principle) => (
              <article key={principle.title.en} className="bg-background p-5">
                <h3 className="text-sm font-semibold tracking-tight">{principle.title[locale]}</h3>
                <p className="text-muted mt-2 text-xs leading-6">{principle.body[locale]}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div>
              <p className="label">{locale === "fr" ? "Expérience" : "Experience"}</p>
              <ol className="mt-5 space-y-6">
                {experience.map((item) => (
                  <li key={`${item.company}-${item.period}`} className="border-line border-l pl-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold">{item.role[locale]}</h3>
                      <span className="text-muted text-[0.65rem] font-semibold tracking-[0.14em] uppercase">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-signal mt-0.5 text-xs font-medium tracking-[0.12em] uppercase">
                      {item.company}
                    </p>
                    <p className="text-muted mt-2 text-sm leading-6">{item.details[locale]}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-8">
              <div>
                <p className="label">{locale === "fr" ? "Formation" : "Education"}</p>
                <ul className="mt-5 space-y-4">
                  {education.map((item) => (
                    <li key={item.school} className="border-line border-b pb-3 last:border-0">
                      <p className="text-sm leading-snug font-medium">{item.degree[locale]}</p>
                      <p className="text-muted mt-1 text-xs">
                        {item.school} · {item.period}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="label">{locale === "fr" ? "Compétences" : "Capabilities"}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {capabilities.map((capability) => (
                    <li
                      key={capability.en}
                      className="border-line text-muted border px-2.5 py-1 text-[0.68rem] font-medium"
                    >
                      {capability[locale]}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="label">{locale === "fr" ? "Outils" : "Software"}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {software.map((tool) => (
                    <li
                      key={tool}
                      className="border-line bg-surface text-ink border px-2.5 py-1 text-[0.68rem] font-medium"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
