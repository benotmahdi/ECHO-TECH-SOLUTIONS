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
    <section className="mx-auto flex min-h-[70svh] max-w-3xl flex-col justify-center px-5 pb-20 pt-32 sm:px-8">
      <p className="text-7xl font-semibold text-gold tabular-nums sm:text-8xl">404</p>
      <h1 className="mt-6 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
        {n.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-silver-dim">{n.body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          {n.home}
        </Link>
        <Link
          to="/support"
          className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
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
            className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            {e.home}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  // Decided on the server from the saved choice or Accept-Language, so the first paint is right.
  beforeLoad: () => ({ lang: resolveLang() }),
  head: ({ match, matches }) => {
    const t = dictionaries[match.context.lang];
    // Only the root matched: the address is unknown and the 404 page shows.
    const notFound = matches.length === 1;
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: notFound ? `${t.notFound.title} | ECHO` : t.seo.title },
        { name: "description", content: t.seo.description },
        ...(notFound ? [{ name: "robots", content: "noindex" }] : []),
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
    // data-theme and the theme-color meta are set by THEME_SCRIPT before React hydrates.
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
