import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = async () => {
  // On the server, the request's CSP nonce (src/start.ts) goes on every inline script the router
  // renders. Imported lazily: a static import of @tanstack/react-start here creates a module cycle
  // that breaks the server bundle.
  const nonce =
    typeof window === "undefined"
      ? (await import("./lib/request-nonce")).requestNonce()
      : undefined;

  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    ...(nonce ? { ssr: { nonce } } : {}),
  });

  return router;
};
