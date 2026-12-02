import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export type Dictionary = typeof fr;

export const defaultLocale: Locale = "fr";
export const localeCookie = "NEXT_LOCALE_PREFERENCE";
export const localePreferenceQuery = "set-locale";
export const localeRequestHeader = "x-app-locale";

export const localeTags: Record<Locale, string> = {
  fr: "fr-CI",
  en: "en-US",
};

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function isLocale(value: string | undefined): value is Locale {
  return value === "fr" || value === "en";
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function detectLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;

  const preferredLanguages = acceptLanguage
    .split(",")
    .map((item, index) => {
      const [tag, ...parameters] = item.trim().split(";");
      const qualityParameter = parameters
        .map((parameter) => parameter.trim())
        .find((parameter) => parameter.startsWith("q="));

      return {
        language: tag.toLowerCase().split("-")[0],
        quality: qualityParameter ? Number(qualityParameter.slice(2)) : 1,
        index,
      };
    })
    .filter(({ quality }) => Number.isFinite(quality) && quality > 0)
    .sort((left, right) => right.quality - left.quality || left.index - right.index);

  const preferredLanguage = preferredLanguages.find(({ language }) =>
    isLocale(language),
  )?.language;

  return isLocale(preferredLanguage) ? preferredLanguage : defaultLocale;
}
