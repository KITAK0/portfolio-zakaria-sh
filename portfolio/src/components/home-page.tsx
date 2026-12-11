import { About } from "~/components/sections/about";
import { Contact } from "~/components/sections/contact";
import { CreativeGallery } from "~/components/sections/creative-gallery";
import { Hero } from "~/components/sections/hero";
import { MoreWebsites } from "~/components/sections/more-websites";
import { Process } from "~/components/sections/process";
import { SelectedWork } from "~/components/sections/selected-work";
import { Services } from "~/components/sections/services";
import { SiteShell } from "~/components/layout/site-shell";
import type { Locale } from "~/content/site";

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <Hero locale={locale} />
      <SelectedWork locale={locale} />
      <MoreWebsites locale={locale} />
      <CreativeGallery locale={locale} />
      <Services locale={locale} />
      <Process locale={locale} />
      <About locale={locale} />
      <Contact locale={locale} />
    </SiteShell>
  );
}
