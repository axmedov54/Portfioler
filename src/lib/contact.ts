export const contactFields = ["name", "email", "subject", "message"] as const;
export type ContactField = (typeof contactFields)[number];
export type ContactMessage = Record<ContactField, string>;
export type ContactErrorCode = "validation" | "rate_limited" | "not_configured" | "delivery_failed";
export type ContactResponse =
  | { ok: true }
  | { ok: false; error: ContactErrorCode; fields?: ContactField[] };

const emailPattern = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]{2,}$/;

const rules: Record<ContactField, (value: string) => boolean> = {
  name: (v) => v.length >= 2 && v.length <= 100,
  email: (v) => v.length <= 254 && emailPattern.test(v),
  subject: (v) => v.length >= 3 && v.length <= 150,
  message: (v) => v.length >= 10 && v.length <= 5000,
};

/** Shared by the form and the API, so both always agree on what is valid. */
export function parseContact(input: unknown): { data: ContactMessage; invalid: ContactField[] } {
  const source = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const data = {} as ContactMessage;
  for (const field of contactFields) {
    const raw = typeof source[field] === "string" ? (source[field] as string).trim() : "";
    // Single-line fields end up in email headers, so line breaks are never allowed there.
    data[field] = field === "message" ? raw : raw.replace(/[\r\n\t]+/g, " ");
  }
  return { data, invalid: contactFields.filter((field) => !rules[field](data[field])) };
}
