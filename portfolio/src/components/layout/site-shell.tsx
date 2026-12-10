import type { ReactNode } from "react";

import { SiteFooter } from "~/components/layout/site-footer";
import { SiteHeader } from "~/components/layout/site-header";
import type { Locale } from "~/content/site";

export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <div className="bg-background text-ink min-h-screen">
      <a
        href="#main"
        className="bg-ink text-background sr-only z-50 rounded-full px-4 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {locale === "fr" ? "Aller au contenu" : "Skip to content"}
      </a>
      <SiteHeader locale={locale} />
      <main id="main">{children}</main>
      <SiteFooter locale={locale} />
    </div>
  );
}
