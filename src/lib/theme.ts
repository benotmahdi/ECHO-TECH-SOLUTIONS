export type Theme = "light" | "dark";

/** The visitor's explicit choice; without one the site follows their system setting. */
export const THEME_STORAGE_KEY = "echo.theme";

/**
 * Runs in <head> before the first paint (inline, allowed by its hash in the Content-Security-
 * Policy): sets <html data-theme> from the saved choice or the system setting, and adds the
 * browser's theme-color from the theme's background token. Keep it small and self-contained:
 * any change to this string changes its hash, which src/start.ts computes from this constant.
 */
export const THEME_SCRIPT = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";d.dataset.theme=t;var m=document.createElement("meta");m.name="theme-color";m.content=getComputedStyle(d).getPropertyValue("--background").trim();document.head.appendChild(m)})()`;

export function currentTheme(): Theme {
  return document.documentElement.dataset["theme"] === "light" ? "light" : "dark";
}

export function savedTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

/** Switches the page's theme; `save` remembers it over the system setting from now on. */
export function applyTheme(theme: Theme, { save = false, animate = false } = {}) {
  const root = document.documentElement;
  if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("theme-switching");
    window.setTimeout(() => root.classList.remove("theme-switching"), 320);
  }
  root.dataset["theme"] = theme;
  if (save) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* storage unavailable: the choice lasts for this page only */
    }
  }
  const color = getComputedStyle(root).getPropertyValue("--background").trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
}
