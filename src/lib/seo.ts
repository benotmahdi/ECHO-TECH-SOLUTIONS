import { COMPANY_INFO, CONTACT_EMAIL, SITE_URL } from "./site-config";
import { dictionaries, type Lang } from "./i18n/lang";
import type { ResolvedMarketOffer } from "./market-types";

const OG_LOCALE: Record<Lang, string> = { en: "en_US", fr: "fr_FR", ar: "ar_AR" };

export type JsonLdNode = Record<string, unknown>;

function serializeJsonLd(data: JsonLdNode): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Builds Schema.org JSON-LD graph for the home page using strictly the single active
 * server-resolved country offer so no foreign market currencies leak into head markup.
 */
export function buildHomeJsonLd({
  lang,
  description,
  offer,
}: {
  lang: Lang;
  description: string;
  offer: ResolvedMarketOffer;
}): JsonLdNode {
  const offerNode =
    offer.kind === "dz"
      ? {
          "@type": "AggregateOffer",
          priceCurrency: offer.currency.code,
          lowPrice: offer.siteFounding,
          highPrice: offer.syncedFounding,
          offerCount: 3,
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/#pricing`,
        }
      : {
          "@type": "AggregateOffer",
          priceCurrency: offer.currency.code,
          lowPrice: offer.monthlySoftware,
          highPrice: offer.lifetimeSpa,
          offerCount: 4,
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/#pricing`,
        };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: COMPANY_INFO.name,
        alternateName: ["BarberOS", "SalonOS", "SpaOS", "ECHO Soft"],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/apple-touch-icon.png`,
        },
        email: CONTACT_EMAIL,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: CONTACT_EMAIL,
          availableLanguage: ["English", "French", "Arabic"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: COMPANY_INFO.name,
        inLanguage: lang,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: "ECHO POS (BarberOS, SalonOS, SpaOS)",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "PointOfSaleApplication",
        operatingSystem: "Windows 10, Windows 11 (64-bit)",
        softwareVersion: "1.x",
        description,
        url: SITE_URL,
        image: `${SITE_URL}/og/og-${lang}.jpg`,
        screenshot: [
          `${SITE_URL}/screens/barberos-pos-dark-en.webp`,
          `${SITE_URL}/screens/salonos-pos-dark-en.webp`,
          `${SITE_URL}/screens/spaos-pos-dark-en.webp`,
        ],
        inLanguage: ["en", "fr", "ar", "es", "it", "pt"],
        publisher: { "@id": `${SITE_URL}/#organization` },
        offers: offerNode,
      },
    ],
  };
}

export function buildFaqJsonLd(faq: ReadonlyArray<{ q: string; a: string }>): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildPrivacyJsonLd({
  title,
  description,
  lang,
}: {
  title: string;
  description: string;
  lang: Lang;
}): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: `${SITE_URL}/privacy`,
    inLanguage: lang,
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

/**
 * Title, description, canonical URL, share card, and structured data of a page in the visitor's
 * language. Every language shares this canonical URL cleanly.
 */
export function pageHead({
  lang,
  path,
  title,
  description,
  jsonLd,
}: {
  lang: Lang;
  path: string;
  title: string;
  description: string;
  jsonLd?: JsonLdNode;
}) {
  const url = `${SITE_URL}${path}`;
  const image = `${SITE_URL}/og/og-${lang}.jpg`;
  const imageAlt = `ECHO: ${dictionaries[lang].v3.hero.title}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: imageAlt },
      // No og:locale:alternate: every language shares this URL (and the head keeps one per property).
      { property: "og:locale", content: OG_LOCALE[lang] },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [{ rel: "canonical", href: url }],
    ...(jsonLd
      ? {
          scripts: [
            {
              type: "application/ld+json",
              children: serializeJsonLd(jsonLd),
            },
          ],
        }
      : {}),
  };
}
