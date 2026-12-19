import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";
import { SECURITY_HEADERS, contentSecurityPolicy, newNonce } from "./lib/security";

function applySecurityHeaders(
  response: Response,
  nonce: string,
  upgradeInsecure: boolean,
): Response {
  let target = response;
  try {
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      target.headers.set(name, value);
    }
  } catch {
    // Some responses (redirects) have immutable headers: copy before setting.
    target = new Response(response.body, response);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      target.headers.set(name, value);
    }
  }
  if (import.meta.env.PROD && target.headers.get("content-type")?.includes("text/html")) {
    target.headers.set(
      "Content-Security-Policy",
      contentSecurityPolicy(nonce, { upgradeInsecure }),
    );
  }
  return target;
}

// A cryptographic nonce per request for inline framework scripts (read by getRouter), plus strict
// security headers. CSP is production-only because Vite dev injects HMR inline scripts.
const securityMiddleware = createMiddleware().server(async ({ next, request }) => {
  const nonce = newNonce();
  const proto = request.headers.get("x-forwarded-proto") ?? "";
  const upgradeInsecure = request.url.startsWith("https://") || proto === "https";
  const result = await next({ context: { nonce } });
  const response = applySecurityHeaders(result.response, nonce, upgradeInsecure);
  return { ...result, response };
});

const errorMiddleware = createMiddleware().server(async ({ next, context }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(
      renderErrorPage((context as unknown as { nonce?: string } | undefined)?.nonce),
      {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      },
    );
  }
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
  requestMiddleware: [securityMiddleware, errorMiddleware, csrfMiddleware],
}));
