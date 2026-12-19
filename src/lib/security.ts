/**
 * Headers every response carries. Also set as Nitro route rules (vite.config.ts) so static files
 * served straight from the CDN (scripts, fonts, images, screenshots) carry them too.
 */
export const SECURITY_HEADERS: Record<string, string> = {
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "X-Frame-Options": "DENY",
  "X-Permitted-Cross-Domain-Policies": "none",
};

function base64(bytes: Uint8Array) {
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text);
}

/** A fresh cryptographic nonce per page request: only scripts and styles the server rendered carry it. */
export function newNonce() {
  return base64(crypto.getRandomValues(new Uint8Array(16)));
}

/**
 * The page's strict Content-Security-Policy (production).
 * - Scripts: self, the server's per-request nonce, and the pre-paint theme script hash (computed at build time).
 * - Styles: self and the per-request nonce; inline style attributes and handlers are blocked.
 * - Forms and fetch: Formspree endpoint only.
 */
export function contentSecurityPolicy(
  nonce: string,
  { upgradeInsecure = false }: { upgradeInsecure?: boolean } = {},
) {
  const directives = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' '${__THEME_SCRIPT_HASH__}'`,
    "script-src-attr 'none'",
    `style-src 'self' 'nonce-${nonce}'`,
    "style-src-attr 'none'",
    "connect-src 'self' https://formspree.io",
    "img-src 'self' data:",
    "font-src 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "frame-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://formspree.io",
  ];
  if (upgradeInsecure) directives.push("upgrade-insecure-requests");
  return directives.join("; ");
}
