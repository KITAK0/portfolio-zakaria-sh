import { localePath, profile } from "~/content/site";
import type { Locale } from "~/content/site";

export function HomePage({ locale }: { locale: Locale }) {
  const nav = [
    { href: "#work", label: locale === "fr" ? "Projets" : "Work" },
    { href: "#about", label: locale === "fr" ? "À propos" : "About" },
    { href: "#contact", label: locale === "fr" ? "Contact" : "Contact" },
  ];

  return (
    <div className="bg-background text-ink min-h-screen">
      <header className="border-line/80 bg-background/90 sticky top-0 z-40 border-b backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-6">
          <a
            href={localePath(locale)}
            className="text-sm font-semibold tracking-[0.12em] uppercase"
          >
            {profile.name}
          </a>
          <nav
            aria-label={locale === "fr" ? "Navigation principale" : "Primary navigation"}
            className="hidden gap-7 md:flex"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-muted hover:text-ink text-xs font-medium tracking-[0.12em] uppercase"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={localePath(locale === "en" ? "fr" : "en")}
            className="btn btn-secondary !min-h-9 !px-4 !text-[0.65rem]"
          >
            {locale === "en" ? "FR" : "EN"}
          </a>
        </div>
      </header>

      <main>
        <section className="container-page py-20 md:py-28">
          <p className="label">
            {profile.role[locale]} · {profile.location[locale]}
          </p>
          <h1 className="mt-6 max-w-5xl font-serif text-[clamp(3rem,9vw,8rem)] leading-[0.9] tracking-[-0.03em]">
            {profile.name}
          </h1>
          <p className="text-muted mt-8 max-w-2xl text-lg leading-relaxed md:text-xl">
            {profile.intro[locale]}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-primary">
              {locale === "fr" ? "Voir les projets" : "View selected work"}
            </a>
            <a href="#contact" className="btn btn-secondary">
              {locale === "fr" ? "Démarrer une conversation" : "Start a conversation"}
            </a>
          </div>
        </section>

        <section id="work" className="container-page border-line border-t py-16">
          <p className="label">{locale === "fr" ? "Travail sélectionné" : "Selected work"}</p>
          <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
            {locale === "fr" ? "Campagnes et créations" : "Campaigns and creative"}
          </h2>
          <p className="text-muted mt-4 max-w-xl">
            {locale === "fr"
              ? "Cette section sera complétée avec les études de cas vérifiées."
              : "This section will be completed with verified case studies."}
          </p>
        </section>

        <section id="about" className="container-page border-line border-t py-16">
          <p className="label">{locale === "fr" ? "À propos" : "About"}</p>
          <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
            {locale === "fr" ? "Stratégie, contenu, exécution." : "Strategy, content, execution."}
          </h2>
        </section>

        <section id="contact" className="container-page border-line border-t py-16">
          <p className="label">Contact</p>
          <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
            {locale === "fr" ? "Travaillons ensemble." : "Let's work together."}
          </h2>
          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="decoration-signal underline decoration-2 underline-offset-4"
            >
              {profile.email}
            </a>
            <a
              href={profile.phoneHref}
              className="decoration-signal underline decoration-2 underline-offset-4"
            >
              {profile.phone}
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
