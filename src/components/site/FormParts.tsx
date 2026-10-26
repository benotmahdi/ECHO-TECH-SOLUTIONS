import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { Link } from "@tanstack/react-router";
import { useT } from "@/lib/i18n";
import { HONEYPOT_FIELD } from "@/lib/forms";
import type { SendStatus } from "@/lib/use-formspree";

const control =
  "mt-2 block w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground transition-colors hover:border-gold/40 aria-[invalid=true]:border-destructive";

type Common = { id: string; label: string; error?: string | undefined; hint?: string | undefined };

function describedBy(id: string, hint?: string, error?: string) {
  return (
    [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined
  );
}

function Messages({
  id,
  hint,
  error,
}: {
  id: string;
  hint?: string | undefined;
  error?: string | undefined;
}) {
  return (
    <>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted-foreground">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </>
  );
}

export function TextField({
  id,
  label,
  error,
  hint,
  ...input
}: Common & Omit<InputHTMLAttributes<HTMLInputElement>, "id">) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        className={control}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        {...input}
      />
      <Messages id={id} hint={hint} error={error} />
    </div>
  );
}

export function TextArea({
  id,
  label,
  error,
  hint,
  ...input
}: Common & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id">) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <textarea
        id={id}
        className={`${control} min-h-36 resize-y`}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        {...input}
      />
      <Messages id={id} hint={hint} error={error} />
    </div>
  );
}

/**
 * Clipped to nothing and out of the tab order: people never fill it, form-filling bots do.
 * (Not pushed off-screen: a far negative offset becomes scrollable width in right-to-left pages.)
 */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="sr-only">
      <label>
        Leave this empty
        <input
          type="text"
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </div>
  );
}

/** The sending error, or the request to send again after a too-fast submit, announced politely. */
export function FormStatus({ status }: { status: SendStatus }) {
  const f = useT().v3.form;
  const text = status === "error" ? f.error : status === "too-fast" ? f.tooFast : "";
  return (
    <p role="status" aria-live="polite" className="mt-4 min-h-5 text-sm text-destructive">
      {text}
    </p>
  );
}

export function PrivacyNote() {
  const f = useT().v3.form;
  return (
    <p className="mt-4 text-sm text-muted-foreground">
      {f.privacyNote}{" "}
      <Link to="/privacy" className="font-medium text-gold underline underline-offset-4">
        {f.privacyLink}
      </Link>
    </p>
  );
}
