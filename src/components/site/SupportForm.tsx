import { useId, useRef, useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { LIMITS, fieldErrors, supportSchema, type FieldErrors } from "@/lib/forms";
import { useFormspree } from "@/lib/use-formspree";
import { FormStatus, Honeypot, PrivacyNote, TextArea, TextField } from "./FormParts";

/** The support form: same checks as the order form, sent to Formspree with the subject "Support". */
export function SupportForm() {
  const { t, lang } = useLang();
  const s = t.support;
  const f = t.v3.form;
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const form = useRef<HTMLFormElement>(null);

  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [honeypot, setHoneypot] = useState("");
  const { status, send } = useFormspree();

  const set = (name: keyof typeof values) => (value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const parsed = supportSchema(f).safeParse(values);
    if (!parsed.success) {
      const next = fieldErrors(parsed.error);
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    await send({ _subject: "Support", type: "support", language: lang, ...parsed.data }, honeypot);
  };

  if (status === "done") {
    return (
      <div
        role="status"
        className="rounded-3xl border border-border bg-card p-8 text-center shadow-soft"
      >
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-gold">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-xl font-semibold text-foreground">{s.successTitle}</h3>
        <p className="mt-2 text-base text-silver-dim">{s.successBody}</p>
      </div>
    );
  }

  return (
    <form
      ref={form}
      onSubmit={submit}
      noValidate
      className="relative rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          id={id("name")}
          name="name"
          label={s.name}
          autoComplete="name"
          maxLength={LIMITS.name}
          value={values.name}
          onChange={(e) => set("name")(e.target.value)}
          error={errors["name"]}
        />
        <TextField
          id={id("email")}
          name="email"
          type="email"
          dir="ltr"
          inputMode="email"
          label={s.email}
          autoComplete="email"
          spellCheck={false}
          maxLength={LIMITS.email}
          value={values.email}
          onChange={(e) => set("email")(e.target.value)}
          error={errors["email"]}
        />
      </div>
      <div className="mt-4 space-y-4">
        <TextField
          id={id("phone")}
          name="phone"
          type="tel"
          dir="ltr"
          inputMode="tel"
          label={s.phone}
          autoComplete="tel"
          maxLength={LIMITS.phone}
          value={values.phone}
          onChange={(e) => set("phone")(e.target.value)}
          error={errors["phone"]}
        />
        <TextArea
          id={id("message")}
          name="message"
          label={s.message}
          hint={s.messageHint}
          maxLength={LIMITS.message}
          value={values.message}
          onChange={(e) => set("message")(e.target.value)}
          error={errors["message"]}
        />
      </div>

      <Honeypot value={honeypot} onChange={setHoneypot} />
      <FormStatus status={status} />

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-3 w-full rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? f.sending : s.submit}
      </button>
      <PrivacyNote />
    </form>
  );
}
