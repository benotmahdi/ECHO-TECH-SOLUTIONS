import { SITE_URL } from "./site-config";
import { dictionaries, type Lang } from "./i18n/lang";

const OG_LOCALE: Record<Lang, string> = { en: "en_US", fr: "fr_FR", ar: "ar_AR" };

/**
 * Title, description, canonical URL and share card of a page, in the visitor's language. The
 * page address is the same in every language (the language is a saved choice, not a path).
 */
export function pageHead({
  lang,
  path,
  title,
  description,
}: {
  lang: Lang;
  path: string;
  title: string;
  description: string;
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
  };
}
