import { describe, expect, it } from "vitest";

import {
  caseStudies,
  creatives,
  localePath,
  localized,
  publishedCaseStudies,
  type Localized,
} from "./site";

function expectLocalized(value: Localized) {
  expect(value.en.trim().length).toBeGreaterThan(0);
  expect(value.fr.trim().length).toBeGreaterThan(0);
}

describe("content model", () => {
  it("contains the restored creative set with unique slugs", () => {
    expect(creatives).toHaveLength(14);
    expect(new Set(creatives.map((creative) => creative.slug)).size).toBe(14);
    expect(creatives.filter((creative) => !creative.hidden)).toHaveLength(13);
  });

  it("covers every client filter and hides the watermarked creative", () => {
    const visible = creatives.filter((creative) => !creative.hidden);
    for (const client of ["morholidays", "sanlam", "noody", "other"] as const) {
      expect(visible.some((creative) => creative.clientKey === client)).toBe(true);
    }
    expect(creatives.find((creative) => creative.slug === "morholidays-dubai-8-jours")?.hidden).toBe(
      true,
    );
  });

  it("has accurate alt text in both languages", () => {
    for (const creative of creatives) {
      expectLocalized(creative.alt);
      expect(creative.alt.en).not.toMatch(/TODO/i);
      expect(creative.alt.fr).not.toMatch(/TODO/i);
      expect(creative.alt.en).not.toMatch(/canva/i);
      expect(creative.alt.fr).not.toMatch(/canva/i);
    }
  });

  it("keeps unverified claims out of public values", () => {
    for (const creative of creatives) {
      expect(creative.role.status).toBe("pending");
      expect(creative.role.value).toBeNull();
      expect(creative.platform.value).toBeNull();
      expect(creative.year.value).toBeNull();
    }
  });

  it("publishes the four featured projects", () => {
    expect(publishedCaseStudies().map((study) => study.slug)).toEqual([
      "italset",
      "chez-massimo",
      "kh-global-tax-advisory",
      "morholidays",
    ]);
    expect(caseStudies).toHaveLength(4);
  });

  it("publishes live URLs and screenshots for the three website projects", () => {
    for (const study of caseStudies.filter((item) => item.slug !== "morholidays")) {
      expect(study.liveUrl.status).toBe("confirmed");
      expect(study.liveUrl.value).toMatch(/^https:\/\//);
      expect(study.screens?.desktop).toBeTruthy();
      expect(study.screens?.mobile).toBeTruthy();
      expect(study.screens?.full).toBeTruthy();
    }
  });

  it("builds locale paths without duplicating the French prefix", () => {
    expect(localePath("en")).toBe("/");
    expect(localePath("fr")).toBe("/fr");
    expect(localePath("fr", "/work/italset")).toBe("/fr/work/italset");
    expect(localized({ en: "Work", fr: "Projets" }, "fr")).toBe("Projets");
  });
});
