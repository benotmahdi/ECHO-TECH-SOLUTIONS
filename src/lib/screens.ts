import type { Lang } from "./i18n/lang";
import type { Theme } from "./theme";

export type SetupVariant = "barberos" | "salonos" | "spaos";
export type ScreenView = "pos" | "dashboard" | "staff" | "clients" | "financials";

export const VARIANT_META: Record<
  SetupVariant,
  {
    name: "BarberOS" | "SalonOS" | "SpaOS";
    accentDark: string;
    accentLight: string;
    accentCss: string;
  }
> = {
  barberos: {
    name: "BarberOS",
    accentDark: "#C8A84B",
    accentLight: "#806926",
    accentCss: "var(--gold)",
  },
  salonos: {
    name: "SalonOS",
    accentDark: "#C77D95",
    accentLight: "#AC4A6B",
    accentCss: "var(--salon)",
  },
  spaos: {
    name: "SpaOS",
    accentDark: "#5FA697",
    accentLight: "#3F7568",
    accentCss: "var(--spa)",
  },
};

const AVAILABLE_SCREENS = new Set([
  "barberos-pos-dark-en",
  "barberos-pos-light-en",
  "barberos-pos-dark-fr",
  "barberos-pos-dark-ar",
  "barberos-dashboard-dark-en",
  "barberos-dashboard-light-en",
  "barberos-dashboard-dark-fr",
  "barberos-dashboard-dark-ar",
  "barberos-staff-dark-en",
  "barberos-clients-dark-en",
  "barberos-financials-dark-en",
  "salonos-pos-dark-en",
  "salonos-pos-light-en",
  "salonos-dashboard-dark-en",
  "spaos-pos-dark-en",
  "spaos-pos-light-en",
  "spaos-dashboard-dark-en",
]);

/**
 * Resolves the exact real ECHO POS screenshot path (full 1366x768 + 720w responsive WebP),
 * falling back cleanly across language, theme, and variant where needed.
 */
export function resolveScreenImage(
  variant: SetupVariant,
  view: ScreenView,
  theme: Theme,
  lang: Lang,
): { src: string; srcSet: string } {
  const candidates = [
    `${variant}-${view}-${theme}-${lang}`,
    `${variant}-${view}-${theme}-en`,
    `${variant}-${view}-dark-${lang}`,
    `${variant}-${view}-dark-en`,
    `barberos-${view}-${theme}-${lang}`,
    `barberos-${view}-${theme}-en`,
    `barberos-${view}-dark-en`,
  ];
  const hit = candidates.find((c) => AVAILABLE_SCREENS.has(c)) ?? "barberos-pos-dark-en";
  return {
    src: `/screens/${hit}.webp`,
    srcSet: `/screens/${hit}-720.webp 720w, /screens/${hit}.webp 1366w`,
  };
}
