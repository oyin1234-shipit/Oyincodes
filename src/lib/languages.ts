export type LanguageCode = "yo" | "ig" | "ha" | "pcm" | "en";

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  description: string;
}

export const LANGUAGES: readonly Language[] = [
  {
    code: "yo",
    name: "Yoruba",
    nativeName: "Yorùbá",
    description: "Spoken across South-West Nigeria and by Yoruba communities worldwide.",
  },
  {
    code: "ig",
    name: "Igbo",
    nativeName: "Ígbò",
    description: "Spoken across South-East Nigeria and by Igbo communities worldwide.",
  },
  {
    code: "ha",
    name: "Hausa",
    nativeName: "Hausa",
    description: "Widely spoken across Northern Nigeria and parts of West Africa.",
  },
  {
    code: "pcm",
    name: "Nigerian Pidgin",
    nativeName: "Naijá",
    description: "A vibrant, everyday bridge language across Nigeria.",
  },
  {
    code: "en",
    name: "English",
    nativeName: "English",
    description: "Official language of Nigeria and a common link across regions.",
  },
] as const;

export const LANGUAGE_MAP: Record<LanguageCode, Language> = LANGUAGES.reduce(
  (acc, language) => {
    acc[language.code] = language;
    return acc;
  },
  {} as Record<LanguageCode, Language>,
);

export const FEATURED_PAIRS: ReadonlyArray<{
  source: LanguageCode;
  target: LanguageCode;
}> = [
  { source: "yo", target: "en" },
  { source: "en", target: "yo" },
  { source: "ig", target: "en" },
  { source: "en", target: "ha" },
  { source: "pcm", target: "en" },
  { source: "en", target: "pcm" },
  { source: "yo", target: "ig" },
];

export function getLanguageName(code: LanguageCode | "auto"): string {
  if (code === "auto") return "Auto-detect";
  return LANGUAGE_MAP[code]?.name ?? code;
}
