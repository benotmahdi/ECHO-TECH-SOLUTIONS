import { createIsomorphicFn } from "@tanstack/react-start";
import { getCookie, getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";
import { LANG_COOKIE, isLang, parseAcceptLanguage, pickLang, readCookie, type Lang } from "./lang";

/**
 * The page language. On the server: the visitor's saved choice, else their browser's
 * Accept-Language, so the HTML arrives in the right language and direction. In the browser: the
 * saved choice, else what the server rendered (<html lang>), so hydration matches.
 */
export const resolveLang = createIsomorphicFn()
  .server((): Lang => {
    setResponseHeader("Vary", "Cookie, Accept-Language");
    const saved = getCookie(LANG_COOKIE);
    if (isLang(saved)) return saved;
    return pickLang(parseAcceptLanguage(getRequestHeader("accept-language")));
  })
  .client((): Lang => {
    const saved = readCookie(document.cookie, LANG_COOKIE);
    if (isLang(saved)) return saved;
    const rendered = document.documentElement.lang;
    return isLang(rendered) ? rendered : "en";
  });
