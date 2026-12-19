import { createIsomorphicFn, getGlobalStartContext } from "@tanstack/react-start";

/** The CSP nonce src/start.ts made for this request (server only; the browser reads the page's). */
export const requestNonce = createIsomorphicFn()
  .server(() => (getGlobalStartContext() as { nonce?: string } | undefined)?.nonce)
  .client((): string | undefined => undefined);
