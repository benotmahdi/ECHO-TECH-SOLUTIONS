import { useCallback, useRef, useState } from "react";
import { FORMSPREE_ENDPOINT } from "./site-config";
import { MIN_FILL_MS } from "./forms";

export type SendStatus = "idle" | "sending" | "done" | "error" | "too-fast";

/**
 * Sends a validated form to Formspree as JSON. A filled honeypot is treated as sent without
 * sending (a bot gets no signal); a form submitted faster than a person can fill it asks to send
 * again. The fill clock starts when the form appears (call `restart` when it is shown again).
 */
export function useFormspree() {
  const shownAt = useRef(Date.now());
  const [status, setStatus] = useState<SendStatus>("idle");

  const restart = useCallback(() => {
    shownAt.current = Date.now();
    setStatus("idle");
  }, []);

  const send = useCallback(async (fields: Record<string, string>, honeypot: string) => {
    if (honeypot) {
      setStatus("done");
      return;
    }
    if (Date.now() - shownAt.current < MIN_FILL_MS) {
      setStatus("too-fast");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(fields),
      });
      setStatus(response.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }, []);

  return { status, send, restart };
}
