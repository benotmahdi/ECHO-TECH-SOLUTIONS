import { en, type Dict } from "./en";
import { fr } from "./fr";
import { ar } from "./ar";

export type Lang = "en" | "fr" | "ar";

export const dictionaries: Record<Lang, Dict> = { en, fr, ar };

export const langOptions: { code: Lang; short: string; label: string }[] = [
  { code: "en", short: "EN", label: "English" },
  { code: "fr", short: "FR", label: "Français" },
  { code: "ar", short: "AR", label: "العربية" },
];

// The visitor's choice, read by the server so the first paint is already in their language.
export const LANG_COOKIE = "echo_lang";
// Where earlier versions of the site kept the choice; read once to carry it over.
export const LEGACY_LANG_KEY = "echo.lang";

export function isLang(value: unknown): value is Lang {
  return value === "en" || value === "fr" || value === "ar";
}

/** The first supported language in a preference list (navigator.languages or Accept-Language). */
export function pickLang(candidates: readonly string[]): Lang {
  for (const raw of candidates) {
    const code = raw.trim().toLowerCase();
    if (code.startsWith("ar")) return "ar";
    if (code.startsWith("fr")) return "fr";
    if (code.startsWith("en")) return "en";
  }
  return "en";
}

/** Accept-Language ("fr-FR,fr;q=0.9,en;q=0.8") as tags ordered by preference. */
export function parseAcceptLanguage(header: string | null | undefined): string[] {
  if (!header) return [];
  return header
    .split(",")
    .map((part, index) => {
      const [tag = "", ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const weight = q ? Number(q.slice(2)) : 1;
      return { tag: tag.trim(), weight: Number.isFinite(weight) ? weight : 0, index };
    })
    .filter((entry) => entry.tag && entry.weight > 0)
    .sort((a, b) => b.weight - a.weight || a.index - b.index)
    .map((entry) => entry.tag);
}

/** A cookie's value from a Cookie header or document.cookie. */
export function readCookie(cookies: string, name: string): string | undefined {
  for (const part of cookies.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return undefined;
}
