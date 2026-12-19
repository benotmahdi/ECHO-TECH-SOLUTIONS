import type { CurrencySpec, ResolvedMarketOffer } from "./market-types";

const EU_EURO_COUNTRIES = new Set(["FR", "BE", "NL", "DE", "LU", "IE", "AT", "FI"]);
const EU_MID_EURO_COUNTRIES = new Set(["ES", "IT", "PT"]);
const OTHER_MID_PPP_COUNTRIES = new Set([
  // Levant / MENA & Europe Mid-PPP (excl. ES/IT/PT/MA/TN which have their own local entries)
  "EG",
  "JO",
  "LB",
  "TR",
  "GR",
  "PL",
  "RO",
  "BG",
  "HU",
  "CZ",
  "SK",
  "HR",
  "RS",
  "SI",
  "BA",
  "MK",
  "AL",
  "MD",
  "UA",
  "LT",
  "LV",
  "EE",
  // Latin America
  "BR",
  "MX",
  "AR",
  "CO",
  "CL",
  "PE",
  "EC",
  "UY",
  "PY",
  "BO",
  "DO",
  "CR",
  "PA",
  "GT",
  "SV",
  "HN",
  "NI",
]);

const CUR_DA: CurrencySpec = {
  code: "DZD",
  symbol: "DA",
  arSymbol: "دج",
  position: "suffix_space",
};
const CUR_CAD: CurrencySpec = { code: "CAD", symbol: "CA$", position: "prefix" };
const CUR_GBP: CurrencySpec = { code: "GBP", symbol: "£", position: "prefix" };
const CUR_EUR: CurrencySpec = { code: "EUR", symbol: "€", position: "prefix" };
const CUR_CHF: CurrencySpec = { code: "CHF", symbol: "CHF", position: "prefix_space" };
const CUR_AUD: CurrencySpec = { code: "AUD", symbol: "A$", position: "prefix" };
const CUR_AED: CurrencySpec = { code: "AED", symbol: "AED", position: "suffix_space" };
const CUR_SAR: CurrencySpec = { code: "SAR", symbol: "SAR", position: "suffix_space" };
const CUR_DH: CurrencySpec = { code: "MAD", symbol: "DH", position: "suffix_space" };
const CUR_DT: CurrencySpec = { code: "TND", symbol: "DT", position: "suffix_space" };
const CUR_USD: CurrencySpec = { code: "USD", symbol: "$", position: "prefix" };

/**
 * Resolves the single matched country pricing object on the server only.
 * Never ship the full cross-country matrix to client JS bundles.
 */
export function buildMarketOfferForCountry(
  rawCode: string | null | undefined,
  resolved: boolean,
): ResolvedMarketOffer {
  const code = (rawCode ?? "").trim().toUpperCase();

  if (code === "DZ") {
    return {
      kind: "dz",
      country: "DZ",
      resolved,
      currency: CUR_DA,
      foundingClientsLive: 2,
      foundingSpotsLeft: 8,
      softwareFounding: 55_000,
      softwareStandard: 75_000,
      siteFounding: 35_000,
      siteStandard: 50_000,
      siteRenewalYear2: 10_000,
      syncedFounding: 100_000,
      syncedValue: 115_000,
      syncedSaving: 15_000,
      syncedStandard: 135_000,
      syncedSplitInstallment: 50_000,
      syncedUpgradeDelta: 45_000,
      syncedRenewalYear2: 12_000,
      extraPcFounding: 27_500,
      extraPcStandard: 37_500,
      hardwareBundleMin: 20_000,
      hardwareBundleMax: 30_000,
    };
  }

  if (code === "CA") {
    return {
      kind: "standard",
      country: "CA",
      resolved,
      currency: CUR_CAD,
      monthlySoftware: 55,
      monthlySynced: null,
      annualSoftware: 479,
      annualSavePct: 27,
      lifetimeBarberSalon: 699,
      lifetimeSpa: 949,
      fullSyncedMin: 1249,
      fullSyncedMax: null,
      standaloneSiteSetup: 399,
      standaloneSiteMonthly: 25,
      careAnnual: 139,
      syncHostingAnnual: 339,
      extraPcLifetime: 349,
    };
  }

  if (code === "GB") {
    return {
      kind: "standard",
      country: "GB",
      resolved,
      currency: CUR_GBP,
      monthlySoftware: 35,
      monthlySynced: null,
      annualSoftware: 299,
      annualSavePct: 29,
      lifetimeBarberSalon: 399,
      lifetimeSpa: 549,
      fullSyncedMin: 749,
      fullSyncedMax: null,
      standaloneSiteSetup: 249,
      standaloneSiteMonthly: 15,
      careAnnual: 79,
      syncHostingAnnual: 199,
      extraPcLifetime: 199,
    };
  }

  if (EU_EURO_COUNTRIES.has(code)) {
    return {
      kind: "standard",
      country: code,
      resolved,
      currency: CUR_EUR,
      monthlySoftware: 39,
      monthlySynced: 79,
      annualSoftware: 349,
      annualSavePct: 25,
      lifetimeBarberSalon: 499,
      lifetimeSpa: 699,
      fullSyncedMin: 899,
      fullSyncedMax: 999,
      standaloneSiteSetup: 299,
      standaloneSiteMonthly: 19,
      careAnnual: 99,
      syncHostingAnnual: 249,
      extraPcLifetime: 249,
    };
  }

  if (code === "CH") {
    return {
      kind: "standard",
      country: "CH",
      resolved,
      currency: CUR_CHF,
      monthlySoftware: 39,
      monthlySynced: 79,
      annualSoftware: 349,
      annualSavePct: 25,
      lifetimeBarberSalon: 499,
      lifetimeSpa: 699,
      fullSyncedMin: 899,
      fullSyncedMax: 999,
      standaloneSiteSetup: 299,
      standaloneSiteMonthly: 19,
      careAnnual: 99,
      syncHostingAnnual: 249,
      extraPcLifetime: 249,
    };
  }

  if (code === "AU") {
    return {
      kind: "standard",
      country: "AU",
      resolved,
      currency: CUR_AUD,
      monthlySoftware: 59,
      monthlySynced: null,
      annualSoftware: 529,
      annualSavePct: 25,
      lifetimeBarberSalon: 749,
      lifetimeSpa: 1049,
      fullSyncedMin: 1399,
      fullSyncedMax: null,
      standaloneSiteSetup: null,
      standaloneSiteMonthly: null,
      careAnnual: 149,
      syncHostingAnnual: 379,
      extraPcLifetime: null,
    };
  }

  if (code === "AE") {
    return {
      kind: "standard",
      country: "AE",
      resolved,
      currency: CUR_AED,
      monthlySoftware: 149,
      monthlySynced: null,
      annualSoftware: 1290,
      annualSavePct: 28,
      lifetimeBarberSalon: 1850,
      lifetimeSpa: 2590,
      fullSyncedMin: 3490,
      fullSyncedMax: null,
      standaloneSiteSetup: null,
      standaloneSiteMonthly: null,
      careAnnual: 369,
      syncHostingAnnual: 899,
      extraPcLifetime: null,
    };
  }

  if (code === "SA") {
    return {
      kind: "standard",
      country: "SA",
      resolved,
      currency: CUR_SAR,
      monthlySoftware: 149,
      monthlySynced: null,
      annualSoftware: 1290,
      annualSavePct: 28,
      lifetimeBarberSalon: 1890,
      lifetimeSpa: 2650,
      fullSyncedMin: 3590,
      fullSyncedMax: null,
      standaloneSiteSetup: null,
      standaloneSiteMonthly: null,
      careAnnual: 379,
      syncHostingAnnual: 929,
      extraPcLifetime: null,
    };
  }

  if (EU_MID_EURO_COUNTRIES.has(code)) {
    return {
      kind: "standard",
      country: code,
      resolved,
      currency: CUR_EUR,
      monthlySoftware: 19,
      monthlySynced: null,
      annualSoftware: 179,
      annualSavePct: 21,
      lifetimeBarberSalon: 249,
      lifetimeSpa: 349,
      fullSyncedMin: 499,
      fullSyncedMax: null,
      standaloneSiteSetup: null,
      standaloneSiteMonthly: null,
      careAnnual: 49,
      syncHostingAnnual: 129,
      extraPcLifetime: null,
    };
  }

  if (code === "MA") {
    return {
      kind: "standard",
      country: "MA",
      resolved,
      currency: CUR_DH,
      monthlySoftware: 199,
      monthlySynced: null,
      annualSoftware: 1890,
      annualSavePct: 21,
      lifetimeBarberSalon: 2490,
      lifetimeSpa: 3490,
      fullSyncedMin: 4990,
      fullSyncedMax: null,
      standaloneSiteSetup: null,
      standaloneSiteMonthly: null,
      careAnnual: null,
      syncHostingAnnual: null,
      extraPcLifetime: null,
    };
  }

  if (code === "TN") {
    return {
      kind: "standard",
      country: "TN",
      resolved,
      currency: CUR_DT,
      monthlySoftware: 65,
      monthlySynced: null,
      annualSoftware: 590,
      annualSavePct: 24,
      lifetimeBarberSalon: 790,
      lifetimeSpa: 1090,
      fullSyncedMin: 1590,
      fullSyncedMax: null,
      standaloneSiteSetup: null,
      standaloneSiteMonthly: null,
      careAnnual: null,
      syncHostingAnnual: null,
      extraPcLifetime: null,
    };
  }

  if (OTHER_MID_PPP_COUNTRIES.has(code)) {
    return {
      kind: "standard",
      country: code,
      resolved,
      currency: CUR_USD,
      monthlySoftware: 19,
      monthlySynced: null,
      annualSoftware: 179,
      annualSavePct: 21,
      lifetimeBarberSalon: 249,
      lifetimeSpa: 349,
      fullSyncedMin: 499,
      fullSyncedMax: null,
      standaloneSiteSetup: null,
      standaloneSiteMonthly: null,
      careAnnual: null,
      syncHostingAnnual: null,
      extraPcLifetime: null,
    };
  }

  // US & Default Global fallback ($)
  return {
    kind: "standard",
    country: code || "US",
    resolved,
    currency: CUR_USD,
    monthlySoftware: 39,
    monthlySynced: 79,
    annualSoftware: 349,
    annualSavePct: 25,
    lifetimeBarberSalon: 499,
    lifetimeSpa: 699,
    fullSyncedMin: 899,
    fullSyncedMax: 999,
    standaloneSiteSetup: 299,
    standaloneSiteMonthly: 19,
    careAnnual: 99,
    syncHostingAnnual: 249,
    extraPcLifetime: 249,
  };
}
