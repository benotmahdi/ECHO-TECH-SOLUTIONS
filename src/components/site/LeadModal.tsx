import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Check, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { LeadKind } from "@/lib/lead";
import {
  LIMITS,
  SETUPS,
  demoSchema,
  fieldErrors,
  orderSchema,
  type FieldErrors,
} from "@/lib/forms";
import { useFormspree } from "@/lib/use-formspree";
import { FormStatus, Honeypot, PrivacyNote, TextField } from "./FormParts";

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
        <LeadForm key={round} kind={shown} onDone={() => dialog.current?.close()} />
      ) : null}
    </dialog>
  );
}

function LeadForm({ kind, onDone }: { kind: Exclude<LeadKind, null>; onDone: () => void }) {
  const { t, lang } = useLang();
  const v3 = t.v3;
  const f = v3.form;
  const isOrder = kind === "order";
  const copy = isOrder ? v3.order : v3.demo;
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const [values, setValues] = useState({ shop: "", email: "", phone: "", setup: "BarberOS" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [honeypot, setHoneypot] = useState("");
  const { status, send } = useFormspree();
  const form = useRef<HTMLFormElement>(null);

  const set = (name: keyof typeof values) => (value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const parsed = isOrder ? orderSchema(f).safeParse(values) : demoSchema(f).safeParse(values);
    if (!parsed.success) {
      const next = fieldErrors(parsed.error);
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    await send(
      {
        _subject: isOrder ? `Order: ${values.setup}` : "Demo",
        type: kind,
        language: lang,
        ...parsed.data,
      },
      honeypot,
    );
  };

  if (status === "done") {
    return (
      <div className="relative p-7 py-10 text-center">
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-gold">
          <Check className="h-7 w-7" />
        </span>
        <div role="status">
          <h2 id="lead-title" className="mt-5 text-xl font-semibold text-foreground">
            {f.successTitle}
          </h2>
          <p className="mt-2 text-base text-silver-dim">{f.successBody}</p>
        </div>
        <button
          type="button"
          // Focus moves here when the form is replaced by this message, so it is not lost.
          autoFocus
          onClick={onDone}
          className="mt-6 rounded-full border border-border px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
        >
          {f.close}
        </button>
      </div>
    );
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="relative p-7">
      <button
        type="button"
        onClick={onDone}
        aria-label={f.close}
        className="absolute end-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-silver-dim transition-colors hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </button>

      <h2 id="lead-title" className="pe-10 text-2xl font-semibold text-foreground">
        {copy.title}
      </h2>
      <p className="mt-2 text-base text-silver-dim">{copy.sub}</p>

      <div className="mt-6 space-y-4">
        {isOrder ? (
          <TextField
            id={id("shop")}
            name="shop"
            label={v3.order.shop}
            autoComplete="organization"
            maxLength={LIMITS.shop}
            value={values.shop}
            onChange={(e) => set("shop")(e.target.value)}
            error={errors["shop"]}
          />
        ) : null}
        <TextField
          id={id("email")}
          name="email"
          type="email"
          dir="ltr"
          inputMode="email"
          label={copy.email}
          autoComplete="email"
          spellCheck={false}
          maxLength={LIMITS.email}
          value={values.email}
          onChange={(e) => set("email")(e.target.value)}
          error={errors["email"]}
        />
        <TextField
          id={id("phone")}
          name="phone"
          type="tel"
          dir="ltr"
          inputMode="tel"
          label={copy.phone}
          autoComplete="tel"
          maxLength={LIMITS.phone}
          value={values.phone}
          onChange={(e) => set("phone")(e.target.value)}
          error={errors["phone"]}
        />
        {isOrder ? (
          <fieldset>
            <legend className="text-sm font-medium text-foreground">{v3.order.os}</legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {SETUPS.map((option) => (
                <label
                  key={option}
                  className="cursor-pointer rounded-xl border border-border px-3 py-2.5 text-center text-sm font-semibold text-silver-dim transition-colors hover:text-foreground has-[:checked]:border-gold/70 has-[:checked]:bg-primary/15 has-[:checked]:text-gold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--ring)]"
                >
                  <input
                    type="radio"
                    name="setup"
                    value={option}
                    checked={values.setup === option}
                    onChange={() => set("setup")(option)}
                    className="sr-only"
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}
      </div>

      <Honeypot value={honeypot} onChange={setHoneypot} />
      <FormStatus status={status} />

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-3 w-full rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60"
      >
        {status === "sending" ? f.sending : copy.submit}
      </button>
      <PrivacyNote />
    </form>
  );
}
