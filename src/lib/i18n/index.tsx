import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useRouter } from "@tanstack/react-router";
import type { Dict } from "./en";
import { LANG_COOKIE, LEGACY_LANG_KEY, dictionaries, isLang, readCookie, type Lang } from "./lang";

export type { Lang } from "./lang";

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
  dir: "ltr" | "rtl";
};

const LangContext = createContext<LangContextValue | null>(null);

function saveLang(lang: Lang) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${LANG_COOKIE}=${lang}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
}

/** Provides the language the root route resolved; switching saves it and reloads the route data. */
export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const router = useRouter();

  const setLang = useCallback(
    (next: Lang) => {
      saveLang(next);
      void router.invalidate();
    },
    [router],
  );

  // A choice saved by an earlier version of the site (localStorage only) moves to the cookie once.
  useEffect(() => {
    if (readCookie(document.cookie, LANG_COOKIE)) return;
    let legacy: string | null = null;
    try {
      legacy = window.localStorage.getItem(LEGACY_LANG_KEY);
      window.localStorage.removeItem(LEGACY_LANG_KEY);
    } catch {
      /* storage unavailable */
    }
    if (isLang(legacy) && legacy !== lang) setLang(legacy);
    // Runs once, on the first page of the visit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(() => {
    const t = dictionaries[lang];
    return { lang, setLang, t, dir: t.dir };
  }, [lang, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}

export function useT() {
  return useLang().t;
}
