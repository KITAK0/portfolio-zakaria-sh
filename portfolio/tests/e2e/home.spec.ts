import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("renders all seven creatives", async ({ page }) => {
    await page.goto("/");
    const thumbnails = page.getByTestId("creative-thumbnail");
    await expect(thumbnails).toHaveCount(7);
  });

  test("opens, navigates and closes the lightbox with the keyboard", async ({ page }) => {
    await page.goto("/");
    const first = page.getByTestId("creative-thumbnail").first();
    await first.scrollIntoViewIfNeeded();
    await first.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("01 / 07");

    await page.keyboard.press("ArrowRight");
    await expect(dialog).toContainText("02 / 07");

    await page.keyboard.press("ArrowLeft");
    await expect(dialog).toContainText("01 / 07");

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
    await expect(
      page.getByRole("heading", { name: "The work that lives in the feed." }),
    ).toBeVisible();

    await page.goto("/fr");
    await expect(
      page.getByRole("heading", { name: "Le travail qui vit dans le feed." }),
    ).toBeVisible();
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
