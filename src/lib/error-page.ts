/**
 * The page sent when server rendering itself fails (no React, no router, no language). It says the
 * same thing in the three languages and follows the visitor's light/dark system setting, with the
 * site's palette (the values of the theme tokens in styles.css).
 */
export function renderErrorPage(nonce?: string): string {
  const nonceAttr = nonce ? ` nonce="${nonce}"` : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>ECHO</title>
<style${nonceAttr}>
:root { color-scheme: dark light; --bg: #161616; --ink: #f0ede8; --soft: #b9b4ac; --fill: #c8a84b; --on-fill: #15110a; }
@media (prefers-color-scheme: light) { :root { --bg: #f6f2ea; --ink: #1d1a15; --soft: #4a443a; --on-fill: #1d1a15; } }
* { margin: 0; box-sizing: border-box; }
body { min-height: 100svh; display: grid; place-items: center; padding: 24px; background: var(--bg); color: var(--ink);
  font-family: system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif; }
main { max-width: 34rem; display: grid; gap: 28px; text-align: center; }
h1 { font-size: 1.5rem; } p { margin-top: 6px; color: var(--soft); line-height: 1.6; }
a { justify-self: center; background: var(--fill); color: var(--on-fill); padding: 12px 24px; border-radius: 999px;
  font-weight: 600; text-decoration: none; }
a:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
</style>
</head>
<body>
<main>
<section><h1>Something went wrong</h1><p>Please try again in a moment, or go back to the home page.</p></section>
<section lang="fr"><h1>Une erreur est survenue</h1><p>Réessayez dans un instant, ou revenez à l'accueil.</p></section>
<section lang="ar" dir="rtl"><h1>حدث خطأ</h1><p>حاول مرة أخرى بعد قليل، أو عد إلى الصفحة الرئيسية.</p></section>
<a href="/">ECHO</a>
</main>
</body>
</html>`;
}
