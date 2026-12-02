import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

const openGraphLocales: Record<Locale, string> = {
  fr: "fr_CI",
  en: "en_US",
};

function localizedPath(locale: Locale, path: string) {
  const suffix = path ? `/${path.replace(/^\/+/, "")}` : "";
  return `/${locale}${suffix}`;
}

export function createLocalizedMetadata({
  locale,
  path,
  title,
  description,
  openGraphTitle,
  openGraphDescription,
  imageAlt,
  siteName,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  openGraphTitle: string;
  openGraphDescription: string;
  imageAlt: string;
  siteName: string;
}): Metadata {
  const alternateLocale = locale === "fr" ? "en" : "fr";
  const canonical = localizedPath(locale, path);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "fr-CI": localizedPath("fr", path),
        "en-US": localizedPath("en", path),
        "x-default": localizedPath("fr", path),
      },
    },
    openGraph: {
      type: "website",
      locale: openGraphLocales[locale],
      alternateLocale: openGraphLocales[alternateLocale],
      url: canonical,
      siteName,
      title: openGraphTitle,
      description: openGraphDescription,
      images: [
        {
          url: localizedPath(locale, "opengraph-image"),
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: openGraphTitle,
      description: openGraphDescription,
      images: [localizedPath(locale, "opengraph-image")],
    },
  };
}
