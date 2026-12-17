import type { Localized } from "@/i18n/config";

/**
 * Personal details. Fill in the empty strings below.
 *
 * While a link is empty:
 *  - `npm run dev` shows a dashed "add this" hint where it belongs
 *  - the production site simply leaves it out, so there is never a dead link
 */
export const site = {
  name: "Xudashukur Axmedov",
  firstName: "Xudashukur",
  location: { en: "Khorezm, Uzbekistan", uz: "Xorazm, Oʻzbekiston" } satisfies Localized,

  /** Shows the "Available for opportunities" status in the hero. */
  available: true,

  email: "", // "you@example.com"
  github: "", // "https://github.com/your-username"
  telegram: "", // "https://t.me/your-username"
  linkedin: "", // "https://www.linkedin.com/in/your-username"
};
