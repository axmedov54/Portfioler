export const languages = ["en", "uz"] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = "en";

/** A piece of text written in every supported language. */
export type Localized = Record<Lang, string>;

export function isLang(value: unknown): value is Lang {
  return languages.includes(value as Lang);
}
