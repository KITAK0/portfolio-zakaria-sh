import type { Locale } from "~/content/site";

export type Theme = "light" | "dark";

export function useTheme() {
  function toggleTheme() {
    const next: Theme = document.documentElement.classList.contains("dark") ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be unavailable in private modes; the class still changes for this view.
    }
  }

  return { toggleTheme };
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const withoutLocale = pathname === "/fr" ? "/" : pathname.replace(/^\/fr(?=\/)/, "");
  return target === "fr" ? (withoutLocale === "/" ? "/fr" : `/fr${withoutLocale}`) : withoutLocale;
}
