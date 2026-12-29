import type { Locale, TranslationDictionary } from "@/types";
import { en } from "./en";
import { ta } from "./ta";

export const dictionaries: Record<Locale, TranslationDictionary> = {
  en,
  ta,
};

export function getDictionary(locale: Locale): TranslationDictionary {
  return dictionaries[locale] ?? en;
}
