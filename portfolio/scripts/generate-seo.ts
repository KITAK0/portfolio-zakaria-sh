import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { publishedCaseStudies, seo } from "../src/content/site";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const today = new Date().toISOString().slice(0, 10);

type Entry = {
  loc: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: string;
  alternates?: Record<string, string>;
};

const entries: Entry[] = [
  {
    loc: `${seo.siteUrl}/`,
    changefreq: "monthly",
    priority: "1.0",
    alternates: { en: `${seo.siteUrl}/`, fr: `${seo.siteUrl}/fr` },
  },
  {
    loc: `${seo.siteUrl}/fr`,
    changefreq: "monthly",
    priority: "1.0",
    alternates: { en: `${seo.siteUrl}/`, fr: `${seo.siteUrl}/fr` },
  },
];

for (const study of publishedCaseStudies()) {
  entries.push(
    {
      loc: `${seo.siteUrl}/work/${study.slug}`,
      changefreq: "yearly",
      priority: "0.8",
      alternates: {
        en: `${seo.siteUrl}/work/${study.slug}`,
        fr: `${seo.siteUrl}/fr/work/${study.slug}`,
      },
    },
    {
      loc: `${seo.siteUrl}/fr/work/${study.slug}`,
      changefreq: "yearly",
      priority: "0.8",
      alternates: {
        en: `${seo.siteUrl}/work/${study.slug}`,
        fr: `${seo.siteUrl}/fr/work/${study.slug}`,
      },
    },
  );
}

function alternatesFor(entry: Entry) {
  if (!entry.alternates) return "";
  return Object.entries(entry.alternates)
    .map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>\n`)
    .join("");
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
${alternatesFor(entry)}  </url>`,
  )
  .join("\n")}
</urlset>
`;

await writeFile(path.join(publicDir, "sitemap.xml"), sitemap);
console.log(`Generated sitemap.xml with ${entries.length} URLs.`);
