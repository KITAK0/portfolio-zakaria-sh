import { copyFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { chromium, type Browser, type Page } from "@playwright/test";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "design-sources/screens");

type Site = {
  slug: string;
  url: string;
  label: string;
  category?: string;
};

const sites: Site[] = [
  { slug: "italset", url: "https://italset.ma/", label: "italset.ma" },
  { slug: "chez-massimo", url: "https://chezmassimo.com/", label: "chezmassimo.com" },
  {
    slug: "kh-global-tax-advisory",
    url: "https://khglobaltaxadvisory.ma/",
    label: "khglobaltaxadvisory.ma",
  },
];

const moreSites: Site[] = [
  { slug: "ecristonhymne", url: "https://ecristonhymne.com/", label: "ecristonhymne.com", category: "Custom songs" },
  { slug: "soley-outdoor", url: "https://soleyoutdoor.com/", label: "soleyoutdoor.com", category: "Outdoor furniture" },
  { slug: "nomad-surf", url: "https://nomad.surf/", label: "nomad.surf", category: "Surf camp" },
  { slug: "mabelka", url: "https://mabelka.com/", label: "mabelka.com", category: "Outsourcing & recruitment" },
  { slug: "nextshift", url: "https://nextshift.ai/", label: "nextshift.ai", category: "AI platform" },
  { slug: "excel-clean", url: "https://excel-clean.ma/", label: "excel-clean.ma", category: "Cleaning services" },
  { slug: "archibs", url: "https://archibs.ma/", label: "archibs.ma", category: "Architecture studio" },
  { slug: "dcarbonize", url: "https://dcarbonize.com/", label: "dcarbonize.com", category: "Carbon consulting" },
];

const cookieText =
  /^(accept|accept all|accept cookies|allow all|allow cookies|got it|ok|i agree|agree|j'accepte|tout accepter|accepter|autoriser|d'accord)$/i;

async function dismissCookies(page: Page) {
  const candidates = [
    page.getByRole("button", { name: cookieText }),
    page.locator(
      'button:has-text("Accept"), button:has-text("Accepter"), button:has-text("Tout accepter"), button:has-text("Allow all"), button:has-text("Got it"), button:has-text("OK")',
    ),
  ];

  for (const candidate of candidates) {
    const count = await candidate.count().catch(() => 0);
    for (let index = 0; index < Math.min(count, 4); index += 1) {
      const button = candidate.nth(index);
      if (!(await button.isVisible().catch(() => false))) continue;
      await button.click({ timeout: 2000 }).catch(() => undefined);
      await page.waitForTimeout(350);
    }
  }
}

const overlayCss = `
  iframe,
  [id*="cookie" i], [class*="cookie" i],
  [id*="consent" i], [class*="consent" i],
  [id*="whatsapp" i], [class*="whatsapp" i],
  [id*="chat" i], [class*="chat" i],
  [id*="popup" i], [class*="popup" i],
  [id*="cookie-banner" i], [class*="cookie-banner" i] {
    display: none !important;
  }
`;

async function hideOverlays(page: Page) {
  await page.addStyleTag({ content: overlayCss }).catch(() => undefined);
  await page.evaluate(() => {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    for (const element of document.querySelectorAll<HTMLElement>("body *")) {
      const style = window.getComputedStyle(element);
      if (style.position !== "fixed") continue;
      if (element.closest('header, nav, [role="banner"]')) continue;
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      const looksLikeHeader =
        rect.width > viewportWidth * 0.6 &&
        rect.height > viewportHeight * 0.5 &&
        Boolean(element.querySelector("nav, header"));
      if (looksLikeHeader) continue;
      element.style.setProperty("display", "none", "important");
    }
  });
  await page.waitForTimeout(350);
}

async function assertNotBlank(file: string) {
  const stats = await sharp(file).stats();
  const spread = Math.max(...stats.channels.map((channel) => channel.stdev));
  if (spread < 6) {
    throw new Error(`Screenshot looks blank (spread ${spread.toFixed(2)})`);
  }
}

async function primePage(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 700) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(180);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(900);
}

async function fallback(site: Site, reason: string) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f4efe6"/>
          <stop offset="1" stop-color="#d8cfc0"/>
        </linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#g)"/>
      <text x="100" y="520" font-family="Georgia, serif" font-size="96" fill="#15140f">${site.label}</text>
      <text x="104" y="590" font-family="Arial, sans-serif" font-size="28" fill="#686257">Screenshot capture failed — replace this slot with a real capture.</text>
    </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, `${site.slug}.png`));
  console.warn(`[fallback] ${site.slug}: ${reason}`);
}

async function captureSite(browser: Browser, site: Site) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    locale: "fr-FR",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20_000);

  try {
    const response = await page.goto(site.url, {
      waitUntil: "domcontentloaded",
      timeout: 45_000,
    });

    if (!response || response.status() >= 400) {
      throw new Error(`HTTP ${response?.status() ?? "no response"}`);
    }

    await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => undefined);
    await page.waitForTimeout(1_500);
    await dismissCookies(page);
    await hideOverlays(page);
    await page.waitForTimeout(700);
    await primePage(page);
    await dismissCookies(page);
    await hideOverlays(page);
    await page.waitForTimeout(400);

    const desktopFile = path.join(outDir, `${site.slug}-desktop.png`);
    await page.screenshot({ path: desktopFile, animations: "disabled" });
    await assertNotBlank(desktopFile);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(800);
    await dismissCookies(page);
    await hideOverlays(page);
    await primePage(page);
    await dismissCookies(page);
    await hideOverlays(page);
    await page.waitForTimeout(400);
    const mobileFile = path.join(outDir, `${site.slug}-mobile.png`);
    await page.screenshot({ path: mobileFile, animations: "disabled" });
    await assertNotBlank(mobileFile);

    await context.close();

    const fullContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
      locale: "fr-FR",
    });
    const fullPage = await fullContext.newPage();
    fullPage.setDefaultTimeout(20_000);
    await fullPage.goto(site.url, { waitUntil: "domcontentloaded", timeout: 45_000 });
    await fullPage.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => undefined);
    await fullPage.waitForTimeout(1_500);
    await dismissCookies(fullPage);
    await hideOverlays(fullPage);
    await fullPage.waitForTimeout(700);
    await primePage(fullPage);
    await dismissCookies(fullPage);
    await hideOverlays(fullPage);
    await fullPage.waitForTimeout(400);
    const fullFile = path.join(outDir, `${site.slug}-full.png`);
    await fullPage.screenshot({
      path: fullFile,
      fullPage: true,
      animations: "disabled",
    });
    await assertNotBlank(fullFile);
    await fullContext.close();
    console.log(`[ok] ${site.slug}`);
  } catch (error) {
    await context.close().catch(() => undefined);
    await fallback(site, error instanceof Error ? error.message : String(error));
  }
}

async function applyManualFallback(site: Site) {
  const manualFile = path.join(outDir, "manual", `${site.label}.png`);
  try {
    await stat(manualFile);
  } catch {
    return false;
  }
  await copyFile(manualFile, path.join(outDir, `${site.slug}-desktop.png`));
  await copyFile(manualFile, path.join(outDir, `${site.slug}-full.png`));
  console.log(`[manual] ${site.slug}: using design-sources/screens/manual/${site.label}.png`);
  return true;
}

async function captureMoreSite(browser: Browser, site: Site) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    locale: "fr-FR",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20_000);
  let fullContext: Awaited<ReturnType<Browser["newContext"]>> | null = null;

  try {
    const response = await page.goto(site.url, { waitUntil: "domcontentloaded", timeout: 90_000 });
    if (!response || response.status() >= 400) {
      throw new Error(`HTTP ${response?.status() ?? "no response"}`);
    }
    await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => undefined);
    await page.waitForTimeout(5_000);
    await dismissCookies(page);
    await hideOverlays(page);
    await primePage(page);
    await dismissCookies(page);
    await hideOverlays(page);
    await page.waitForTimeout(300);

    const desktopFile = path.join(outDir, `${site.slug}-desktop.png`);
    await page.screenshot({ path: desktopFile, animations: "disabled" });
    await assertNotBlank(desktopFile);
    await context.close();

    fullContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
      locale: "fr-FR",
    });
    const fullPage = await fullContext.newPage();
    fullPage.setDefaultTimeout(20_000);
    await fullPage.goto(site.url, { waitUntil: "domcontentloaded", timeout: 90_000 });
    await fullPage.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => undefined);
    await fullPage.waitForTimeout(5_000);
    await dismissCookies(fullPage);
    await hideOverlays(fullPage);
    await primePage(fullPage);
    await dismissCookies(fullPage);
    await hideOverlays(fullPage);
    await fullPage.waitForTimeout(300);

    const fullFile = path.join(outDir, `${site.slug}-full.png`);
    await fullPage.screenshot({ path: fullFile, fullPage: true, animations: "disabled" });
    await assertNotBlank(fullFile);
    console.log(`[ok] ${site.slug}`);
  } catch (error) {
    const usedManual = await applyManualFallback(site);
    if (!usedManual) {
      console.warn(
        `[failed] ${site.slug}: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  } finally {
    await context.close().catch(() => undefined);
    await fullContext?.close().catch(() => undefined);
  }
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch();
  for (const site of sites) {
    await captureSite(browser, site);
  }
  for (const site of moreSites) {
    await captureMoreSite(browser, site);
  }
  await browser.close();
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
