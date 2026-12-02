import type { MetadataRoute } from "next";
import type { Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

const locales: Locale[] = ["fr", "en"];

function localizedUrl(locale: Locale, path = "") {
  const suffix = path ? `/${path}` : "";
  return new URL(`/${locale}${suffix}`, siteUrl).toString();
}

function alternates(path = "") {
  return {
    languages: {
      "fr-CI": localizedUrl("fr", path),
      "en-US": localizedUrl("en", path),
      "x-default": localizedUrl("fr", path),
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...locales.map((locale) => ({
      url: localizedUrl(locale),
      changeFrequency: "monthly" as const,
      priority: 1,
      alternates: alternates(),
    })),
    ...locales.map((locale) => ({
      url: localizedUrl(locale, "contact"),
      changeFrequency: "yearly" as const,
      priority: 0.6,
      alternates: alternates("contact"),
    })),
  ];
}
