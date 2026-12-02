"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  isLocale,
  localePreferenceQuery,
  localeTags,
  type Dictionary,
  type Locale,
} from "@/lib/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
  labels: Dictionary["navigation"];
};

export function LanguageSwitcher({ locale, labels }: LanguageSwitcherProps) {
  const pathname = usePathname() ?? `/${locale}`;

  function getLocalizedPath(targetLocale: Locale) {
    const segments = pathname.split("/");
    if (isLocale(segments[1])) {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }

    return `/${targetLocale}${pathname}`;
  }

  return (
    <details className="relative">
      <summary
        className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-md border border-on-primary/25 px-3 text-sm font-semibold text-on-primary hover:border-focus"
        aria-label={labels.language}
      >
        <span aria-hidden="true">{labels.languageFlags[locale]}</span>
        <span>{labels.languageNames[locale]}</span>
        <span aria-hidden="true">⌄</span>
      </summary>
      <div
        className="absolute right-0 top-[calc(100%+0.5rem)] z-50 min-w-44 rounded-lg border border-border-subtle bg-background p-1 text-primary shadow-xl"
        role="group"
        aria-label={labels.language}
      >
        {(["fr", "en"] as const).map((targetLocale) =>
          targetLocale === locale ? (
            <span
              key={targetLocale}
              className="flex min-h-11 items-center gap-2 rounded-md bg-secondary-soft px-3 text-sm font-semibold text-secondary"
              aria-current="page"
            >
              <span aria-hidden="true">{labels.languageFlags[targetLocale]}</span>
              <span>{labels.languageNames[targetLocale]}</span>
              <span className="ml-auto" aria-hidden="true">✓</span>
            </span>
          ) : (
            <Link
              key={targetLocale}
              className="flex min-h-11 items-center gap-2 rounded-md px-3 text-sm hover:bg-surface"
              href={{
                pathname: getLocalizedPath(targetLocale),
                query: { [localePreferenceQuery]: targetLocale },
              }}
              hrefLang={localeTags[targetLocale]}
              lang={localeTags[targetLocale]}
              prefetch={false}
            >
              <span aria-hidden="true">{labels.languageFlags[targetLocale]}</span>
              <span>{labels.languageNames[targetLocale]}</span>
            </Link>
          ),
        )}
      </div>
    </details>
  );
}
