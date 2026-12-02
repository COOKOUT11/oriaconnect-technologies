import { cookies, headers } from "next/headers";
import Link from "next/link";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  detectLocale,
  getDictionary,
  isLocale,
  localeCookie,
  localeRequestHeader,
  localeTags,
} from "@/lib/i18n";

export const instant = false;

export default async function GlobalNotFound() {
  const requestHeaders = await headers();
  const pathLocale = requestHeaders.get(localeRequestHeader) ?? undefined;
  const savedLocale = (await cookies()).get(localeCookie)?.value;
  const locale = isLocale(pathLocale)
    ? pathLocale
    : isLocale(savedLocale)
      ? savedLocale
      : detectLocale(requestHeaders.get("accept-language"));
  const dictionary = getDictionary(locale);
  const { notFound: copy } = dictionary;

  return (
    <html lang={localeTags[locale]}>
      <head>
        <title>{copy.title}</title>
        <meta name="description" content={copy.description} />
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body className="min-h-screen flex flex-col">
        <SiteHeader locale={locale} dictionary={dictionary} />
        <main className="min-h-screen pt-20">
          <section className="brand-gradient relative overflow-hidden py-16 text-on-primary sm:py-20">
            <div className="hero-grid absolute inset-0 opacity-20" />
            <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
              <p className="section-label section-label-inverse">404</p>
              <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
                {copy.title}
              </h1>
              <p className="mt-5 max-w-2xl leading-7 text-muted-inverse">
                {copy.description}
              </p>
              <Link
                href={`/${locale}`}
                className="mt-8 inline-flex rounded-md bg-secondary px-7 py-4 text-sm font-bold text-on-primary"
              >
                {copy.backHome}
              </Link>
            </div>
          </section>
        </main>
        <SiteFooter locale={locale} dictionary={dictionary} />
      </body>
    </html>
  );
}
