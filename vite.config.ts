// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig, type LovableViteTanstackOptions } from "@lovable.dev/vite-tanstack-config";
import { createHash } from "node:crypto";
import type { NitroConfig } from "nitro/types";
import { THEME_SCRIPT } from "./src/lib/theme.ts";
import { SECURITY_HEADERS } from "./src/lib/security.ts";

// Nitro route rules become edge routes on Vercel (.vercel/output/config.json). The wrapper types
// only preset/output/cloudflare but forwards every Nitro option, hence the narrowing below.
const nitro: NitroConfig = {
  routeRules: {
    // On every response, files from the CDN included (pages also get them from src/start.ts,
    // with the Content-Security-Policy).
    "/**": { headers: SECURITY_HEADERS },
    // Fonts, pictures and captured app screens keep their names when unchanged: cache for a month.
    "/fonts/**": { headers: { "cache-control": "public, max-age=2592000" } },
    "/screens/**": { headers: { "cache-control": "public, max-age=2592000" } },
    "/hero-poster-*": { headers: { "cache-control": "public, max-age=2592000" } },
    // The old licence page is gone: keys are made offline, so send old links home.
    "/activate": { redirect: { to: "/", status: 301 } },
  },
};

// The CSP allows the inline theme script by its hash; it is computed here from the script itself.
const themeScriptHash = `sha256-${createHash("sha256").update(THEME_SCRIPT).digest("base64")}`;

export default defineConfig({
  vite: { define: { __THEME_SCRIPT_HASH__: JSON.stringify(themeScriptHash) } },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  nitro: nitro as NonNullable<LovableViteTanstackOptions["nitro"]>,
});
