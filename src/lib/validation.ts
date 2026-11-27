export type Rule = (v: string) => string | null;
export const required: Rule = (v) => (v.trim() ? null : "This field is required");
export const email: Rule = (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : "Enter a valid email address");
export const phone: Rule = (v) => (/^[+\d][\d\s().-]{6,}$/.test(v) ? null : "Enter a valid phone number");
export const minLen = (n: number): Rule => (v) => (v.length >= n ? null : `Use at least ${n} characters`);
export const digits = (n: number, label: string): Rule => (v) => (v.replace(/\s/g, "").length === n && /^\d+$/.test(v.replace(/\s/g, "")) ? null : `${label} must be ${n} digits`);

/** Runs each field's rules in order and returns the first error per field. */
export function validate<T extends Record<string, string>>(values: T, rules: Partial<Record<keyof T, Rule[]>>) {
  const errors: Partial<Record<keyof T, string>> = {};
  (Object.keys(rules) as (keyof T)[]).forEach((k) => {
    for (const r of rules[k] ?? []) { const e = r(values[k]); if (e) { errors[k] = e; break; } }
  });
  return errors;
}
