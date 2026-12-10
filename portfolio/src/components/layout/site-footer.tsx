import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

import { navigation, profile } from "~/content/site";
import type { Locale } from "~/content/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const home = locale === "en" ? "/" : "/fr";
  const year = new Date().getFullYear();

  return (
    <footer className="border-line bg-surface border-t">
      <div className="container-page py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)]">
          <div>
            <p className="label">{profile.shortRole[locale]}</p>
            <a
              href={`${home}#contact`}
              className="hover:text-signal mt-5 inline-flex max-w-3xl items-start gap-4 font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-[-0.03em] transition-colors"
            >
              {locale === "fr"
                ? "Parlons de votre prochain projet."
                : "Let's talk about what comes next."}
              <ArrowUpRight className="mt-3 size-8 shrink-0 md:size-12" aria-hidden="true" />
            </a>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-8 text-sm sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div>
              <p className="label">{locale === "fr" ? "Navigation" : "Navigate"}</p>
              <ul className="mt-4 space-y-2">
                {navigation.map((item) => (
                  <li key={item.id}>
                    <a href={`${home}${item.href}`} className="text-muted hover:text-ink">
                      {item.label[locale]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label">{locale === "fr" ? "Coordonnées" : "Contact"}</p>
              <ul className="mt-4 space-y-2">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-muted hover:text-ink break-words"
                  >
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a href={profile.phoneHref} className="text-muted hover:text-ink">
                    {profile.phone}
                  </a>
                </li>
                <li className="text-muted">{profile.location[locale]}</li>
                <li>
                  <a href={profile.cvPath} download className="text-signal hover:underline">
                    {locale === "fr" ? "Télécharger le CV" : "Download CV"}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-line text-muted mt-16 flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}.{" "}
            {locale === "fr" ? "Tous droits réservés." : "All rights reserved."}
          </p>
          <Link to={home} className="hover:text-ink tracking-[0.14em] uppercase">
            {locale === "fr" ? "Retour en haut" : "Back to top"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
