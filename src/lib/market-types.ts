import type { Lang } from "./i18n/lang";

export type MarketKind = "dz" | "standard";

export type CurrencySpec = {
  code: string;
  symbol: string;
  arSymbol?: string;
  position: "prefix" | "prefix_space" | "suffix_space";
};

export type AlgeriaMarketOffer = {
  kind: "dz";
  country: "DZ";
  resolved: boolean;
  currency: CurrencySpec;
  softwareFounding: number;
  softwareStandard: number;
  siteFounding: number;
  siteStandard: number;
  siteRenewalYear2: number;
  syncedFounding: number;
  syncedValue: number;
  syncedSaving: number;
  syncedStandard: number;
  syncedSplitInstallment: number;
  syncedUpgradeDelta: number;
  syncedRenewalYear2: number;
  extraPcFounding: number;
  extraPcStandard: number;
  hardwareBundleMin: number;
  hardwareBundleMax: number;
  foundingClientsLive: number;
  foundingSpotsLeft: number;
};

export type StandardMarketOffer = {
  kind: "standard";
  country: string;
  resolved: boolean;
  currency: CurrencySpec;
  monthlySoftware: number;
  monthlySynced: number | null;
  annualSoftware: number;
  annualSavePct: number;
  lifetimeBarberSalon: number;
  lifetimeSpa: number;
  fullSyncedMin: number;
  fullSyncedMax: number | null;
  standaloneSiteSetup: number | null;
  standaloneSiteMonthly: number | null;
  careAnnual: number | null;
  syncHostingAnnual: number | null;
  extraPcLifetime: number | null;
};

export type ResolvedMarketOffer = AlgeriaMarketOffer | StandardMarketOffer;

export function formatOfferAmount(amount: number, currency: CurrencySpec, lang: Lang): string {
  const num = amount.toLocaleString("en-US");
  const sym = lang === "ar" && currency.arSymbol ? currency.arSymbol : currency.symbol;
  if (currency.position === "prefix") return `${sym}${num}`;
  if (currency.position === "prefix_space") return `${sym} ${num}`;
  return `${num} ${sym}`;
}

export function formatOfferRange(
  min: number,
  max: number | null,
  currency: CurrencySpec,
  lang: Lang,
): string {
  if (max == null || max === min) return formatOfferAmount(min, currency, lang);
  const sym = lang === "ar" && currency.arSymbol ? currency.arSymbol : currency.symbol;
  if (currency.position === "prefix_space") {
    return `${sym} ${min.toLocaleString("en-US")}–${max.toLocaleString("en-US")}`;
  }
  return `${formatOfferAmount(min, currency, lang)}–${formatOfferAmount(max, currency, lang)}`;
}
