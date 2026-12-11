import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("renders the first nine creatives and reveals the full set", async ({ page }) => {
    await page.goto("/");
    const thumbnails = page.getByTestId("creative-thumbnail");
    await expect(thumbnails).toHaveCount(9);
    await page.getByRole("button", { name: /Show all \(13\)/ }).click();
    await expect(thumbnails).toHaveCount(13);
    await expect(page.getByText("Dubai — 8 days")).toHaveCount(0);
  });

  test("opens, navigates and closes the lightbox with the keyboard", async ({ page }) => {
    await page.goto("/");
    const first = page.getByTestId("creative-thumbnail").first();
    await first.scrollIntoViewIfNeeded();
    await first.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("01 / 13");

    await page.keyboard.press("ArrowRight");
    await expect(dialog).toContainText("02 / 13");

    await page.keyboard.press("ArrowLeft");
    await expect(dialog).toContainText("01 / 13");

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("closes the lightbox from the close button", async ({ page }) => {
    await page.goto("/");
    const first = page.getByTestId("creative-thumbnail").first();
    await first.scrollIntoViewIfNeeded();
    await first.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.getByRole("button", { name: /Close creative|Fermer la création/ }).click();
    await expect(dialog).toBeHidden();
  });

  test("has no serious or critical axe violations in English and French", async ({ page }) => {
    for (const path of ["/", "/fr"]) {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const blocking = results.violations.filter(
        (violation) => violation.impact === "serious" || violation.impact === "critical",
      );
      expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    }
  });

  test("keeps cumulative layout shift under 0.05", async ({ page }) => {
    await page.addInitScript(() => {
      const state = { value: 0 };
      (window as unknown as { __cls: { value: number } }).__cls = state;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as Array<
          PerformanceEntry & { value: number; hadRecentInput: boolean }
        >) {
          if (!entry.hadRecentInput) state.value += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    });

    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      await new Promise<void>((resolve) => {
        let y = 0;
        const step = () => {
          y += window.innerHeight;
          window.scrollTo(0, y);
          if (y < document.body.scrollHeight) setTimeout(step, 80);
          else resolve();
        };
        step();
      });
    });
    await page.waitForTimeout(500);

    const cls = await page.evaluate(
      () => (window as unknown as { __cls: { value: number } }).__cls.value,
    );
    expect(cls).toBeLessThan(0.05);
  });

  test("exposes the creative section in both languages", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Feed-ready creative." })).toBeVisible();

    await page.goto("/fr");
    await expect(page.getByRole("heading", { name: "Créations pour le feed." })).toBeVisible();
  });

  test("shows the four selected projects linked to their pages", async ({ page }) => {
    await page.goto("/");
    const work = page.locator("#work");
    await expect(work.getByRole("link")).toHaveCount(4);
    for (const [name, href] of [
      ["Italset", "/work/italset"],
      ["Chez Massimo", "/work/chez-massimo"],
      ["KH Global Tax Advisory", "/work/kh-global-tax-advisory"],
    ] as const) {
      await expect(work.getByRole("link", { name: new RegExp(name, "i") })).toHaveAttribute(
        "href",
        href,
      );
    }
    await expect(work.getByRole("link", { name: /MorHolidays/i })).toHaveAttribute(
      "href",
      "/#creative",
    );
    await expect(work.getByText("Social creatives")).toBeVisible();
  });

  test("never exposes internal status notes", async ({ page }) => {
    for (const path of ["/", "/fr", "/work/italset", "/fr/work/morholidays"]) {
      await page.goto(path);
      await expect(page.locator("body")).not.toContainText(/TODO|Confirm |being confirmed/i);
    }
  });

  test("serves the CV as a downloadable PDF", async ({ page, request }) => {
    await page.goto("/");
    const link = page.getByRole("link", { name: /^CV$|Download CV|Télécharger le CV/ }).first();
    await expect(link).toHaveAttribute("href", "/Zakaria-Souhar-CV.pdf");
    await expect(link).toHaveAttribute("download", "");

    const response = await request.get("/Zakaria-Souhar-CV.pdf");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  });

  test("renders every project page with a live link in both languages", async ({ page }) => {
    for (const slug of ["italset", "chez-massimo", "kh-global-tax-advisory", "morholidays"]) {
      for (const path of [`/work/${slug}`, `/fr/work/${slug}`]) {
        const response = await page.goto(path);
        expect(response?.status()).toBe(200);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      }
    }

    await page.goto("/work/italset");
    const live = page.getByRole("link", { name: "Visit live site" });
    await expect(live).toHaveAttribute("href", "https://italset.ma/");
    await expect(live).toHaveAttribute("target", "_blank");
    await expect(live).toHaveAttribute("rel", "noopener noreferrer");
  });

  test("loads the home page and project pages without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(String(error)));

    await page.goto("/", { waitUntil: "networkidle" });
    await page.getByTestId("creative-thumbnail").first().scrollIntoViewIfNeeded();
    await page.getByTestId("creative-thumbnail").first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await page.goto("/work/chez-massimo", { waitUntil: "networkidle" });

    expect(errors).toEqual([]);
  });

  test("renders the published case study in both languages without axe violations", async ({
    page,
  }) => {
    for (const path of ["/work/morholidays", "/fr/work/morholidays"]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toContainText("MorHolidays");

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const blocking = results.violations.filter(
        (violation) => violation.impact === "serious" || violation.impact === "critical",
      );
      expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    }
  });

  test("returns a real 404 for unknown pages", async ({ page }) => {
    const response = await page.goto("/not-a-real-page");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("That page is not here.");
  });
});
