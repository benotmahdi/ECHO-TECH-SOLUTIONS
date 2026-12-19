import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { resolveScreenImage, VARIANT_META, type SetupVariant } from "@/lib/screens";
import type { Theme } from "@/lib/theme";
import type { HeroSceneHandle } from "./hero-scene";

const VARIANTS: SetupVariant[] = ["barberos", "salonos", "spaos"];

function wants3d() {
  const media = (q: string) => window.matchMedia(q).matches;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    ?.saveData;
  return (
    !media("(max-width: 767px)") &&
    !media("(pointer: coarse)") &&
    !media("(prefers-reduced-motion: reduce)") &&
    !saveData
  );
}

function readDomTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset["theme"] === "light" ? "light" : "dark";
}

/**
 * Hero centerpiece: renders the real ECHO POS UI frame immediately for LCP, upgrades on idle
 * desktop to an interactive machined 3D counter terminal, and lets visitors switch editions live.
 */
export function HeroVisual({
  variant,
  onSelectVariant,
}: {
  variant: SetupVariant;
  onSelectVariant: (next: SetupVariant) => void;
}) {
  const { lang, t } = useLang();
  const host = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HeroSceneHandle | null>(null);
  const [live, setLive] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    setTheme(readDomTheme());
    const observer = new MutationObserver(() => setTheme(readDomTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  // Gentle auto-showcase across BarberOS, SalonOS and SpaOS until the visitor clicks one.
  useEffect(() => {
    if (touched || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      onSelectVariant(VARIANTS[(VARIANTS.indexOf(variant) + 1) % VARIANTS.length]!);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [variant, touched, onSelectVariant]);

  const screen = resolveScreenImage(variant, "pos", theme, lang);
  const meta = VARIANT_META[variant];
  const accentHex = theme === "light" ? meta.accentLight : meta.accentDark;

  useEffect(() => {
    if (!wants3d()) return;
    let cancelled = false;
    const start = async () => {
      try {
        const { canRenderWebGL, mountHeroScene } = await import("./hero-scene");
        if (cancelled || !host.current || !canRenderWebGL()) return;
        sceneRef.current = mountHeroScene(host.current, {
          initialTexture: screen.src,
          initialAccent: accentHex,
          onReady: () => setLive(true),
          onLost: () => setLive(false),
        });
      } catch {
        setLive(false);
      }
    };
    void start();
    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
      setLive(false);
    };
    // Mounted once on desktop entry; subsequent texture/accent swaps go through sceneRef.current.update.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    sceneRef.current?.update({ textureUrl: screen.src, accentHex });
  }, [screen.src, accentHex]);

  const pick = (v: SetupVariant) => {
    setTouched(true);
    onSelectVariant(v);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="relative aspect-[14/10] w-full">
        {/* Instant real-screen frame shown on first paint and on mobile/reduced-motion */}
        <div
          data-ui="true"
          className={`flex h-full w-full items-center justify-center rounded-2xl bg-card p-3 sm:p-5 ${
            live ? "hidden" : "opacity-100"
          }`}
        >
          <div className="relative w-full overflow-hidden rounded-xl bg-background-alt p-2">
            <img
              src={screen.src}
              srcSet={screen.srcSet}
              sizes="(min-width: 1024px) 740px, 94vw"
              width={1366}
              height={768}
              alt={`${meta.name} Point of Sale`}
              fetchPriority="high"
              decoding="async"
              className="block aspect-video w-full rounded-lg object-cover"
            />
          </div>
        </div>

        {/* Live 3D machined counter setup (desktop interactive drag-orbit + hover parallax) */}
        <div
          ref={host}
          aria-hidden="true"
          className={`absolute inset-0 cursor-grab transition-opacity duration-200 active:cursor-grabbing ${
            live ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />
      </div>

      {/* Live edition switch driving the hero terminal screen, accent glow, & 3D pose */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-card px-5 py-3.5">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label={t.hero.switchLabel}
        >
          {VARIANTS.map((v) => {
            const active = variant === v;
            const item = VARIANT_META[v];
            const dotColor =
              v === "barberos" ? "bg-primary" : v === "salonos" ? "bg-salon-fill" : "bg-spa-fill";
            return (
              <button
                key={v}
                type="button"
                onClick={() => pick(v)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold sm:px-4 ${
                  active
                    ? v === "barberos"
                      ? "bg-primary text-primary-foreground"
                      : v === "salonos"
                        ? "bg-salon-fill text-primary-foreground"
                        : "bg-spa-fill text-primary-foreground"
                    : "bg-secondary text-silver-dim hover:text-foreground"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    active ? "echo-beacon bg-primary-foreground" : dotColor
                  }`}
                />
                {item.name}
              </button>
            );
          })}
        </div>
        <p className="type-small text-silver-dim">{t.hero.captionByVariant[variant]}</p>
      </div>
    </div>
  );
}
