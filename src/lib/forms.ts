import { z } from "zod";
import type { Dict } from "./i18n/en";

// Zod compiles object schemas with new Function() unless told not to; the Content-Security-Policy
// forbids eval, and the forms are small, so the plain interpreter is used.
z.config({ jitless: true });

export const LIMITS = { name: 80, shop: 80, email: 254, phone: 20, message: 2000 } as const;

/** A person cannot read and fill a form this fast; scripts do. */
export const MIN_FILL_MS = 3000;

/** Formspree drops any submission whose _gotcha field is filled; real visitors never see it. */
export const HONEYPOT_FIELD = "_gotcha";

export const SETUPS = ["BarberOS", "SalonOS", "SpaOS"] as const;

type FormTexts = Dict["v3"]["form"];

const tooLong = (f: FormTexts, n: number) => f.tooLong.replace("{n}", String(n));

const text = (f: FormTexts, max: number) =>
  z.string().trim().min(1, f.required).max(max, tooLong(f, max));

const email = (f: FormTexts) =>
  z
    .string()
    .trim()
    .min(1, f.required)
    .max(LIMITS.email, tooLong(f, LIMITS.email))
    .pipe(z.email(f.invalidEmail));

// Digits with the usual separators; 7 to 15 digits (the international maximum).
const phone = (f: FormTexts) =>
  z
    .string()
    .trim()
    .min(1, f.required)
    .max(LIMITS.phone, tooLong(f, LIMITS.phone))
    .refine((v) => /^[+\d][\d\s().-]*$/.test(v), f.invalidPhone)
    .refine((v) => {
      const digits = v.replace(/\D/g, "").length;
      return digits >= 7 && digits <= 15;
    }, f.invalidPhone);

const optionalPhone = (f: FormTexts) => z.union([z.literal(""), phone(f)]);

export const orderSchema = (f: FormTexts) =>
  z.object({ shop: text(f, LIMITS.shop), email: email(f), phone: phone(f), setup: z.enum(SETUPS) });

export const demoSchema = (f: FormTexts) => z.object({ email: email(f), phone: phone(f) });

export const supportSchema = (f: FormTexts) =>
  z.object({
    name: text(f, LIMITS.name),
    email: email(f),
    phone: optionalPhone(f),
    message: text(f, LIMITS.message),
  });

export type FieldErrors = Record<string, string>;

/** The first message of each field, from a failed parse. */
export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "");
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
