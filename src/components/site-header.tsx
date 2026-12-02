"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./language-switcher";

type SiteHeaderProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function SiteHeader({ locale, dictionary }: SiteHeaderProps) {
  const { common, navigation } = dictionary;
  const [menuOpen, setMenuOpen] = useState(false);
  const homeHref = `/${locale}`;
  const items = [
    { label: navigation.home, href: `${homeHref}#accueil` },
    { label: navigation.services, href: `${homeHref}#services` },
    { label: navigation.solutions, href: `${homeHref}#solutions` },
    { label: navigation.about, href: `${homeHref}#apropos` },
    { label: navigation.projects, href: `${homeHref}#realisations` },
    { label: navigation.contact, href: `/${locale}/contact`, cta: true },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/95 text-primary shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link
          href={homeHref}
          className="flex items-center gap-3"
          aria-label={`${common.brand} - ${navigation.home}`}
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/oria-logo.svg"
            alt=""
            width={96}
            height={96}
            priority
            className="h-11 w-11"
          />
          <span className="whitespace-nowrap text-sm font-extrabold uppercase tracking-wide">
            {common.brand}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-6 text-sm font-medium lg:flex"
          aria-label={navigation.main}
        >
          {items.map((item) => (
            <Link
              key={item.label}
              className={
                item.cta
                  ? "rounded-md bg-secondary px-5 py-3 font-semibold text-on-primary shadow-sm transition hover:bg-secondary-hover"
                  : "nav-link"
              }
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
          <LanguageSwitcher locale={locale} labels={navigation} />
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher locale={locale} labels={navigation} />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-md border border-border text-primary transition hover:border-secondary hover:text-secondary"
            aria-label={menuOpen ? navigation.menuClose : navigation.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d={
                  menuOpen
                    ? "M6 6l12 12M18 6L6 18"
                    : "M4 7h16M4 12h16M4 17h16"
                }
              />
            </svg>
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-border bg-background px-5 py-5 text-primary shadow-lg lg:hidden"
          aria-label={navigation.main}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            {items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-border-subtle py-2 transition hover:text-secondary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
