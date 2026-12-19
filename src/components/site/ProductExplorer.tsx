import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { langOptions, type Lang } from "@/lib/i18n/lang";
import {
  resolveScreenImage,
  VARIANT_META,
  type ScreenView,
  type SetupVariant,
} from "@/lib/screens";
import type { Theme } from "@/lib/theme";

const VIEWS: ScreenView[] = ["pos", "dashboard", "staff", "clients", "financials"];
const EDITIONS: SetupVariant[] = ["barberos", "salonos", "spaos"];

/**
 * Interactive ECHO desktop explorer ("the live thing"): visitors switch modules, editions,
 * themes and desktop interface languages on real 1366x768 Windows screenshots.
 */
export function ProductExplorer() {
  const { lang, t } = useLang();
  const e = t.explorer;

  const [view, setView] = useState<ScreenView>("pos");
  const [edition, setEdition] = useState<SetupVariant>("barberos");
  const [previewTheme, setPreviewTheme] = useState<Theme>("dark");
  const [previewLang, setPreviewLang] = useState<Lang>(lang);

  useEffect(() => {
    setPreviewLang(lang);
  }, [lang]);

  const supportsEdition = view === "pos" || view === "dashboard";
  const supportsTheme = view === "pos" || view === "dashboard";
  const supportsLang = view === "pos" || view === "dashboard";

  const activeEdition = supportsEdition ? edition : "barberos";
  const activeTheme = supportsTheme ? previewTheme : "dark";
  const activeLang = supportsLang ? previewLang : "en";
  const screen = resolveScreenImage(activeEdition, view, activeTheme, activeLang);
  const detail = e.details[view];

  return (
    <div data-ui="true" className="rounded-2xl bg-card p-6 sm:p-8">
      {/* Top control bar */}
      <div className="flex flex-col gap-4 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={e.title}>
          {VIEWS.map((tab) => {
            const active = view === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setView(tab)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-silver-dim hover:text-foreground"
                }`}
              >
                {e.tabs[tab]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {supportsEdition ? (
            <div
              className="inline-flex items-center gap-1 rounded-full bg-secondary p-1"
              role="group"
              aria-label={e.editionLabel}
            >
              {EDITIONS.map((item) => {
                const active = edition === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setEdition(item)}
                    className={`rounded-full px-3 py-1 text-sm font-semibold transition-colors ${
                      active ? "bg-card text-foreground" : "text-silver-dim hover:text-foreground"
                    }`}
                  >
                    {VARIANT_META[item].name}
                  </button>
                );
              })}
            </div>
          ) : null}

          {supportsTheme ? (
            <div
              className="inline-flex items-center gap-1 rounded-full bg-secondary p-1"
              role="group"
              aria-label={e.themeLabel}
            >
              {(["dark", "light"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={previewTheme === mode}
                  onClick={() => setPreviewTheme(mode)}
                  className={`rounded-full px-3 py-1 text-sm font-semibold transition-colors ${
                    previewTheme === mode
                      ? "bg-card text-foreground"
                      : "text-silver-dim hover:text-foreground"
                  }`}
                >
                  {mode === "dark" ? e.dark : e.light}
                </button>
              ))}
            </div>
          ) : null}

          {supportsLang ? (
            <div
              className="inline-flex items-center gap-1 rounded-full bg-secondary p-1"
              role="group"
              aria-label={e.appLangLabel}
            >
              {langOptions.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  aria-pressed={previewLang === opt.code}
                  onClick={() => setPreviewLang(opt.code)}
                  className={`rounded-full px-2.5 py-1 text-sm font-semibold transition-colors ${
                    previewLang === opt.code
                      ? "bg-card text-foreground"
                      : "text-silver-dim hover:text-foreground"
                  }`}
                >
                  {opt.short}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Contextual explanation (col-span-5) + real 1366x768 desktop viewport (col-span-7) */}
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <h3 className="type-subhead font-semibold text-foreground">{detail.title}</h3>
          <p className="type-body text-foreground">{detail.body}</p>
        </div>

        <div className="overflow-hidden rounded-xl bg-background-alt p-2 lg:col-span-7">
          <img
            src={screen.src}
            srcSet={screen.srcSet}
            sizes="(min-width: 1024px) 780px, 94vw"
            width={1366}
            height={768}
            alt={`${VARIANT_META[activeEdition].name} ${e.tabs[view]}`}
            loading="lazy"
            decoding="async"
            className="block aspect-video w-full rounded-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
}
