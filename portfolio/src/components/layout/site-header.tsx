import * as Dialog from "@radix-ui/react-dialog";
import { ArrowDownToLine, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Link, useLocation } from "react-router";

import { navigation, profile } from "~/content/site";
import type { Locale } from "~/content/site";
import { switchLocalePath, useTheme } from "~/hooks/use-theme";

export function SiteHeader({ locale }: { locale: Locale }) {
  const location = useLocation();
  const { toggleTheme } = useTheme();
  const targetLocale: Locale = locale === "en" ? "fr" : "en";
  const targetHref = switchLocalePath(location.pathname, targetLocale);
  const home = locale === "en" ? "/" : "/fr";

  return (
    <header className="border-line bg-background/90 sticky top-0 z-40 border-b backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to={home} className="group flex items-baseline gap-2.5">
          <span className="font-serif text-2xl leading-none tracking-tight">ZS</span>
          <span className="text-muted hidden text-[0.65rem] leading-tight font-semibold tracking-[0.16em] uppercase sm:block">
            {profile.name}
          </span>
        </Link>

        <nav
          aria-label={locale === "fr" ? "Navigation principale" : "Primary navigation"}
          className="hidden items-center gap-7 lg:flex"
        >
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`${home}${item.href}`}
              className="text-muted hover:text-ink text-[0.7rem] font-semibold tracking-[0.14em] uppercase transition-colors"
            >
              {item.label[locale]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="text-muted hover:bg-surface hover:text-ink inline-flex size-11 items-center justify-center rounded-full transition-colors"
            aria-label={locale === "fr" ? "Changer de thème" : "Toggle theme"}
          >
            <Sun className="size-4 dark:hidden" aria-hidden="true" />
            <Moon className="hidden size-4 dark:block" aria-hidden="true" />
          </button>

          <Link
            to={targetHref}
            hrefLang={targetLocale}
            className="text-muted hover:bg-surface hover:text-ink inline-flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-[0.7rem] font-semibold tracking-[0.14em] uppercase transition-colors"
            aria-label={`${targetLocale.toUpperCase()} — ${locale === "fr" ? "Switch to English" : "Passer en français"}`}
          >
            {targetLocale.toUpperCase()}
          </Link>

          <a
            href={profile.cvPath}
            download
            className="text-muted hover:bg-surface hover:text-ink ml-1 hidden h-11 items-center gap-1.5 rounded-full px-3 text-[0.7rem] font-semibold tracking-[0.14em] uppercase transition-colors lg:inline-flex"
          >
            CV
            <ArrowDownToLine className="size-3.5" aria-hidden="true" />
          </a>

          <a
            href={`${home}#contact`}
            className="btn btn-primary ml-2 hidden !min-h-11 sm:inline-flex"
          >
            {locale === "fr" ? "Parlons" : "Let's talk"}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>

          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="text-ink hover:bg-surface inline-flex size-11 items-center justify-center rounded-full transition-colors lg:hidden"
                aria-label={locale === "fr" ? "Ouvrir le menu" : "Open menu"}
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="bg-ink/50 fixed inset-0 z-50 backdrop-blur-sm" />
              <Dialog.Content className="border-line bg-background fixed inset-y-0 right-0 z-50 flex w-[min(22rem,90vw)] flex-col border-l p-6 shadow-2xl">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="font-serif text-2xl tracking-tight">
                    {profile.name}
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="hover:bg-surface inline-flex size-11 items-center justify-center rounded-full"
                      aria-label={locale === "fr" ? "Fermer le menu" : "Close menu"}
                    >
                      <X className="size-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <nav
                  aria-label={locale === "fr" ? "Navigation mobile" : "Mobile navigation"}
                  className="mt-10 flex flex-col gap-1"
                >
                  {navigation.map((item) => (
                    <Dialog.Close asChild key={item.id}>
                      <a
                        href={`${home}${item.href}`}
                        className="border-line hover:text-signal border-b py-4 font-serif text-3xl tracking-tight transition-colors"
                      >
                        {item.label[locale]}
                      </a>
                    </Dialog.Close>
                  ))}
                </nav>

                <div className="border-line mt-auto space-y-3 border-t pt-6 text-sm">
                  <a href={`mailto:${profile.email}`} className="text-muted hover:text-ink block">
                    {profile.email}
                  </a>
                  <a href={profile.phoneHref} className="text-muted hover:text-ink block">
                    {profile.phone}
                  </a>
                  <a
                    href={profile.cvPath}
                    download
                    className="text-muted hover:text-ink flex items-center gap-2"
                  >
                    {locale === "fr" ? "Télécharger le CV" : "Download CV"}
                    <ArrowDownToLine className="size-3.5" aria-hidden="true" />
                  </a>
                  <Link
                    to={targetHref}
                    className="text-signal inline-block text-xs font-semibold tracking-[0.14em] uppercase"
                  >
                    {locale === "fr" ? "Switch to English" : "Passer en français"}
                  </Link>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
