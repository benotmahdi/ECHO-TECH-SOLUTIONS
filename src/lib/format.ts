import type { Lang } from "./i18n/lang";

const NBSP = " ";

/**
 * A whole-dinar figure, grouped the way the ECHO app writes it in each language
 * (core/formatting.py): "48,500" in English and Arabic, "48 500" in French (no-break space).
 */
export function figure(value: number, lang: Lang): string {
  const digits = String(Math.round(Math.abs(value)));
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, lang === "fr" ? NBSP : ",");
  return value < 0 ? `-${grouped}` : grouped;
}

/** The currency after the figure: "DZD", and «د.ج» in Arabic. */
export function currency(lang: Lang): string {
  return lang === "ar" ? "د.ج" : "DZD";
}
