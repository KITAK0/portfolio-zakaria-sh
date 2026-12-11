import { ArrowDownToLine } from "lucide-react";

import { about, education, experience, profile } from "~/content/site";
import type { Locale } from "~/content/site";
import { Section } from "~/components/ui/section";

export function About({ locale }: { locale: Locale }) {
  return (
    <Section id="about" label={about.label[locale]} title={about.title[locale]}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
        <aside>
          <div className="border-line bg-surface sticky top-24 rounded-card border p-4 md:p-5">
            <div className="bg-ink text-background border-line relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-card border p-5">
              <span className="text-background/60 text-[0.6rem] font-semibold tracking-[0.18em] uppercase">
                {profile.role[locale]}
              </span>
              <span className="font-serif text-[clamp(4.5rem,12vw,8rem)] leading-[0.7] tracking-[-0.06em]">
                ZS
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[0.62rem] font-semibold tracking-[0.16em] uppercase">
                  {profile.location[locale]}
                </p>
                <p className="text-muted mt-1 text-[0.62rem]">
                  {profile.availability[locale]}
                </p>
              </div>
              <a
                href={profile.cvPath}
                download
                className="btn btn-secondary shrink-0 !min-h-10 !px-4 !text-[0.68rem]"
              >
                {locale === "fr" ? "CV" : "CV"}
                <ArrowDownToLine className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>

        <div>
          <div className="max-w-2xl space-y-4">
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph.en}
                className="text-muted text-base leading-8 md:text-lg md:leading-9"
              >
                {paragraph[locale]}
              </p>
            ))}
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div>
              <p className="label">{locale === "fr" ? "Expérience" : "Experience"}</p>
              <ul className="mt-4 space-y-3">
                {experience.map((item) => (
                  <li
                    key={`${item.company}-${item.period}`}
                    className="border-line flex items-baseline justify-between gap-4 border-b pb-3"
                  >
                    <div>
                      <p className="text-sm font-medium">{item.role[locale]}</p>
                      <p className="text-muted mt-0.5 text-xs">{item.company}</p>
                    </div>
                    <span className="text-muted text-[0.65rem] font-semibold tracking-[0.12em]">
                      {item.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="label">{locale === "fr" ? "Formation" : "Education"}</p>
              <ul className="mt-4 space-y-3">
                {education.map((item) => (
                  <li key={item.school} className="border-line border-b pb-3">
                    <p className="text-sm leading-snug font-medium">{item.degree[locale]}</p>
                    <p className="text-muted mt-0.5 text-xs">
                      {item.school} · {item.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </Section>
  );
}
