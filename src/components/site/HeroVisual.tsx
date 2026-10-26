import { useEffect, useRef, useState } from "react";

// The 3D terminal is a desktop extra: phones, touch screens, reduced motion and data saving get
// the still picture only (no three.js download at all).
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

/**
 * The hero picture. The poster (a still of the same scene) is in the HTML, so the first screen is
 * never empty; on desktops the live scene loads once the page is idle and fades in over it when its
 * first frame is drawn. If WebGL is missing or lost, the poster simply stays.
 */
export function HeroVisual() {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!wants3d()) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const start = async () => {
      try {
        const { canRenderWebGL, mountHeroScene } = await import("./hero-scene");
        if (cancelled || !host.current || !canRenderWebGL()) return;
        dispose = mountHeroScene(host.current, {
          onReady: () => setLive(true),
          onLost: () => setLive(false),
        });
      } catch {
        // Bundle failed to load or the scene threw: the poster stays.
        setLive(false);
      }
    };
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const handle = idle(() => void start(), { timeout: 3000 });
    return () => {
      cancelled = true;
      cancelIdle(handle);
      dispose?.();
    };
  }, []);

  return (
    <div className="relative h-[360px] w-full sm:h-[560px]">
      <img
        src="/hero-poster-1080.webp"
        srcSet="/hero-poster-640.webp 640w, /hero-poster-1080.webp 1080w"
        sizes="(min-width: 1024px) 560px, 92vw"
        width={1080}
        height={1080}
        alt=""
        fetchPriority="high"
        decoding="async"
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${live ? "opacity-0" : "opacity-100"}`}
      />
      <div
        ref={host}
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-700 ${live ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
