// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig, type LovableViteTanstackOptions } from "@lovable.dev/vite-tanstack-config";
import type { NitroConfig } from "nitro/types";

// Nitro route rules become edge routes on Vercel (.vercel/output/config.json). The wrapper types
// only preset/output/cloudflare but forwards every Nitro option, hence the narrowing below.
const nitro: NitroConfig = {
  routeRules: {
    // The old licence page is gone: keys are made offline, so send old links home.
    "/activate": { redirect: { to: "/", status: 301 } },
  },
};

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  nitro: nitro as NonNullable<LovableViteTanstackOptions["nitro"]>,
});
