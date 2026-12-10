import { About } from "~/components/sections/about";
import { CampaignArchive } from "~/components/sections/campaign-archive";
import { Contact } from "~/components/sections/contact";
import { CreativeGallery } from "~/components/sections/creative-gallery";
import { Hero } from "~/components/sections/hero";
import { Process } from "~/components/sections/process";
import { SelectedWork } from "~/components/sections/selected-work";
import { Services } from "~/components/sections/services";
import { Websites } from "~/components/sections/websites";
import { SiteShell } from "~/components/layout/site-shell";
import type { Locale } from "~/content/site";

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale}>
      <Hero locale={locale} />
      <SelectedWork locale={locale} />
      <CreativeGallery locale={locale} />
      <Services locale={locale} />
      <Process locale={locale} />
      <About locale={locale} />
      <CampaignArchive locale={locale} />
      <Websites locale={locale} />
      <Contact locale={locale} />
    </SiteShell>
  );
}
