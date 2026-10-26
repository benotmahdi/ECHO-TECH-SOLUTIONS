import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useT } from "@/lib/i18n";
import { applyTheme, currentTheme, savedTheme, type Theme } from "@/lib/theme";

/**
 * Sun/moon switch. The icon follows <html data-theme> through CSS, so it is right from the first
 * paint; the pressed state is known only once the page runs (the server cannot see the theme).
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const t = useT();
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(currentTheme());
    // Until the visitor picks a theme here, follow their system setting live.
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      if (savedTheme()) return;
      const next: Theme = media.matches ? "light" : "dark";
      applyTheme(next, { animate: true });
      setTheme(next);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next, { save: true, animate: true });
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.theme.dark}
      aria-pressed={theme === null ? undefined : theme === "dark"}
      title={t.theme.dark}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-secondary/60 text-foreground transition-colors hover:text-gold ${className}`}
    >
      <Moon className="hidden h-4 w-4 dark:block" />
      <Sun className="hidden h-4 w-4 light:block" />
    </button>
  );
}
