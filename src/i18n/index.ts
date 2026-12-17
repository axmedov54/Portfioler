import type { Lang } from "./config";
import { en, type Dictionary } from "./en";
import { uz } from "./uz";

const dictionaries: Record<Lang, Dictionary> = { en, uz };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}

export type { Dictionary };
