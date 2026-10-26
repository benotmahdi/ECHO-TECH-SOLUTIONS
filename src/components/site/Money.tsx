import { useLang } from "@/lib/i18n";
import { currency, figure } from "@/lib/format";

/**
 * An amount as the app writes it: "48,500 DZD", "48 500 DZD", «48,500 د.ج». In Arabic the figure
 * then the dinar form one right-to-left unit the text around it cannot reorder, with the figure
 * kept left to right inside it, the same isolates the app uses.
 */
export function Money({ amount }: { amount: number }) {
  const { lang } = useLang();
  if (lang === "ar") {
    return (
      <bdi dir="rtl" className="tabular-nums">
        <bdi dir="ltr">{figure(amount, lang)}</bdi>
        {" "}
        {currency(lang)}
      </bdi>
    );
  }
  return (
    <span className="whitespace-nowrap tabular-nums">
      {figure(amount, lang)}
      {" "}
      {currency(lang)}
    </span>
  );
}
