import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { SiteLayout } from "@/components/site/SiteLayout";
import { LanguageProvider, useT } from "@/lib/i18n";
import { dictionaries, isLang } from "@/lib/i18n/lang";
import { resolveLang } from "@/lib/i18n/resolve-lang";
import { OFFER_META_NAME, resolveMarketOffer } from "@/lib/market";
import { THEME_SCRIPT } from "@/lib/theme";

// The two faces the first screen needs, so text does not wait for the stylesheet to find them.
const FONT_PRELOADS = {
  en: ["IBMPlexSans-Regular-Latin1.woff2", "IBMPlexSans-SemiBold-Latin1.woff2"],
  fr: ["IBMPlexSans-Regular-Latin1.woff2", "IBMPlexSans-SemiBold-Latin1.woff2"],
  ar: ["IBMPlexSansArabic-Regular.woff2", "IBMPlexSansArabic-SemiBold.woff2"],
} as const;

function NotFoundComponent() {
  const t = useT();
  const n = t.notFound;
  return (
    <section className="mx-auto flex min-h-[70svh] w-full max-w-[1440px] flex-col justify-center px-5 pb-20 pt-32 sm:px-8">
      <p className="text-7xl font-semibold text-gold tabular-nums sm:text-8xl">404</p>
      <h1 className="type-head mt-6 font-semibold text-foreground">{n.title}</h1>
      <p className="type-lead mt-4 max-w-xl text-silver-dim">{n.body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          {n.home}
        </Link>
        <Link
          to="/support"
          className="inline-flex items-center rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-card"
        >
          {n.help}
        </Link>
      </div>
    </section>
  );
}

// Replaces the whole layout when a page throws, so it reads the language from the router itself.
function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const lang = useRouterState({ select: (s) => s.matches[0]?.context?.lang });
  const e = dictionaries[isLang(lang) ? lang : "en"].error;

  return (
    <div className="flex min-h-svh items-center justify-center bg-background px-5">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-semibold text-foreground">{e.title}</h1>
        <p className="mt-3 text-base text-silver-dim">{e.body}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
            className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            {e.retry}
          </button>
          <a
            href="/"
            className="inline-flex items-center rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-card"
          >
            {e.home}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  beforeLoad: () => ({ lang: resolveLang(), offer: resolveMarketOffer() }),
  head: ({ match, matches }) => {
    const t = dictionaries[match.context.lang];
    const notFound = matches.length === 1;
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: OFFER_META_NAME, content: JSON.stringify(match.context.offer) },
        { title: notFound ? `${t.notFound.title} | ECHO` : t.seo.title },
        { name: "description", content: t.seo.description },
        {
          name: "robots",
          content: notFound
            ? "noindex"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        },
        { name: "theme-color", content: "#161616" },
        { property: "og:site_name", content: "ECHO" },
        { property: "og:type", content: "website" },
      ],
      links: [
        ...FONT_PRELOADS[match.context.lang].map((file) => ({
          rel: "preload",
          href: `/fonts/${file}`,
          as: "font",
          type: "font/woff2",
          crossOrigin: "anonymous" as const,
        })),
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
        { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/site.webmanifest" },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const { lang } = Route.useRouteContext();
  return (
    <html lang={lang} dir={dictionaries[lang].dir} suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { lang } = Route.useRouteContext();
  return (
    <LanguageProvider lang={lang}>
      <SiteLayout>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </SiteLayout>
    </LanguageProvider>
  );
}
