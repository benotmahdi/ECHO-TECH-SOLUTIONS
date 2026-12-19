import { createIsomorphicFn, createServerFn } from "@tanstack/react-start";
import { getRequestHeader, getRequestUrl, setResponseHeader } from "@tanstack/react-start/server";

import { buildMarketOfferForCountry } from "./market-tables.server";
import type { ResolvedMarketOffer } from "./market-types";

export const OFFER_META_NAME = "echo-offer";

const COUNTRY_RE = /^[A-Za-z]{2}$/;
let clientCachedOffer: ResolvedMarketOffer | null = null;

function sanitizeCountry(raw: string | null | undefined): string | null {
  const code = (raw ?? "").trim().toUpperCase();
  if (!COUNTRY_RE.test(code) || code === "XX" || code === "T1") return null;
  return code;
}

/**
 * Offline timezone fallback executed only in local development (import.meta.env.DEV)
 * when neither an edge IP header nor a ?country= dev test param is present.
 */
export function inferDevCountryFromTimeZone(): string | null {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Africa/Algiers") return "DZ";
    if (tz === "Africa/Casablanca") return "MA";
    if (tz === "Africa/Tunis") return "TN";
    if (tz === "Africa/Cairo") return "EG";
    if (tz === "Europe/London") return "GB";
    if (tz === "Europe/Zurich") return "CH";
    if (tz === "Europe/Madrid") return "ES";
    if (tz === "Europe/Rome") return "IT";
    if (tz === "Europe/Lisbon") return "PT";
    if (/^Europe\/(Paris|Brussels|Amsterdam|Berlin|Luxembourg|Dublin|Vienna|Helsinki)$/.test(tz)) {
      return "FR";
    }
    if (
      /^Europe\/(Warsaw|Bucharest|Sofia|Budapest|Prague|Bratislava|Zagreb|Athens|Istanbul)$/.test(
        tz,
      )
    ) {
      return "PL";
    }
    if (
      /^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Moncton|Montreal)$/.test(
        tz,
      )
    ) {
      return "CA";
    }
    if (/^America\/(Sao_Paulo|Mexico_City|Buenos_Aires|Bogota|Santiago|Lima)$/.test(tz)) {
      return "BR";
    }
    if (/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage)$/.test(tz)) {
      return "US";
    }
    if (/^Australia\//.test(tz)) return "AU";
    if (tz === "Asia/Dubai") return "AE";
    if (tz === "Asia/Riyadh") return "SA";
  } catch {
    /* ignore */
  }
  return null;
}

/**
 * Resolves the visitor's single local market pricing on the server strictly from platform IP geo
 * headers (x-vercel-ip-country / cf-ipcountry), plus ?country=XX only in local development.
 * On the client, reads the SSR-serialized single-market meta payload with zero cross-country leak.
 */
export const resolveMarketOffer = createIsomorphicFn()
  .server((): ResolvedMarketOffer => {
    setResponseHeader("Vary", "Accept-Language, x-vercel-ip-country, cf-ipcountry");

    if (import.meta.env.DEV) {
      const devParam = sanitizeCountry(getRequestUrl().searchParams.get("country"));
      if (devParam) return buildMarketOfferForCountry(devParam, true);
    }

    const edgeCountry = sanitizeCountry(
      getRequestHeader("x-vercel-ip-country") ?? getRequestHeader("cf-ipcountry"),
    );
    if (edgeCountry) {
      return buildMarketOfferForCountry(edgeCountry, true);
    }

    return buildMarketOfferForCountry(null, false);
  })
  .client((): ResolvedMarketOffer => {
    if (clientCachedOffer) return clientCachedOffer;
    if (typeof document !== "undefined") {
      const raw = document
        .querySelector(`meta[name="${OFFER_META_NAME}"]`)
        ?.getAttribute("content");
      if (raw) {
        try {
          clientCachedOffer = JSON.parse(raw) as ResolvedMarketOffer;
          return clientCachedOffer;
        } catch {
          /* fall through to safe US/Default fallback shape */
        }
      }
    }
    return {
      kind: "standard",
      country: "US",
      resolved: false,
      currency: { code: "USD", symbol: "$", position: "prefix" },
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
  });

/**
 * Local dev-only server RPC used when localhost has no CDN geo header and no ?country= query param,
 * keeping full country pricing tables out of client JS bundles.
 */
export const fetchDevOfferForCountry = createServerFn({ method: "GET" })
  .validator((country: string) => country)
  .handler(({ data }) => {
    if (!import.meta.env.DEV) {
      return buildMarketOfferForCountry(null, false);
    }
    return buildMarketOfferForCountry(sanitizeCountry(data), true);
  });
