import Sanscript from "@indic-transliteration/sanscript";

/** ITRANS phonetic spelling with Nepali's implicit word-final vowel. */
export function romanToNepali(text: string): string {
  return Sanscript.t(text, "itrans", "devanagari")
    .replace(/्(?=$|[\s.,!?;:])/gu, "")
    .replace(/\./g, "।");
}