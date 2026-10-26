import { Suspense, lazy, useEffect, useRef, useState } from "react";
import type { LeadKind } from "@/lib/lead";

// The form and its validation (zod) stay out of the first page load; they are fetched once the
// page is idle, so opening the dialog does not wait for them.
const loadLeadForm = () => import("./LeadForm");
const LeadForm = lazy(loadLeadForm);

/**
 * The order and demo forms, in a native modal <dialog>: the rest of the page is inert while it is
 * open, Escape and a click outside close it, and focus returns to the button that opened it.
 */
export function LeadModal({ kind, onClose }: { kind: LeadKind; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState<Exclude<LeadKind, null>>("order");
  const [round, setRound] = useState(0);

  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 2000));
    idle(() => void loadLeadForm());
  }, []);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (kind && !node.open) {
      opener.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setShown(kind);
      setRound((r) => r + 1);
      node.showModal();
    } else if (!kind && node.open) {
      node.close();
    }
  }, [kind]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="lead-title"
      onClose={() => {
        onClose();
        opener.current?.focus();
      }}
      onClick={(event) => {
        // The dialog box fills its own padding, so a click on the dialog itself is on the backdrop.
        if (event.target === dialog.current) dialog.current.close();
      }}
      className="lead-dialog m-auto max-h-[calc(100svh-2rem)] w-[min(32rem,calc(100%-2rem))] overflow-y-auto overscroll-contain rounded-3xl border border-border bg-card p-0 text-foreground shadow-modal backdrop:bg-[var(--overlay)] backdrop:backdrop-blur-sm"
    >
      {round > 0 ? (
        <Suspense fallback={<div className="min-h-96" />}>
          <LeadForm key={round} kind={shown} onDone={() => dialog.current?.close()} />
        </Suspense>
      ) : null}
    </dialog>
  );
}
