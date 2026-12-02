import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import "../globals.css";
import { getDictionary, isLocale, localeTags, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import { createLocalizedMetadata } from "@/lib/seo";

type LocaleLayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{ lang: string }>;
}>;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: Pick<LocaleLayoutProps, "params">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dictionary = getDictionary(lang);
  return {
    ...createLocalizedMetadata({
      locale: lang,
      path: "",
      title: dictionary.metadata.title,
      description: dictionary.metadata.description,
      openGraphTitle: dictionary.metadata.openGraphTitle,
      openGraphDescription: dictionary.metadata.openGraphDescription,
      imageAlt: dictionary.metadata.openGraphImageAlt,
      siteName: dictionary.common.brand,
    }),
    metadataBase: siteUrl,
    applicationName: dictionary.common.brand,
    keywords: dictionary.metadata.keywords,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: "/icon.svg",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dictionary = getDictionary(lang);
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: dictionary.common.brand,
    url: siteUrl.toString(),
    email: dictionary.common.email,
    telephone: "+2250707105648",
    inLanguage: localeTags[lang],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Abidjan",
      addressCountry: "CI",
    },
    areaServed: {
      "@type": "Country",
      name: "Côte d'Ivoire",
    },
    knowsAbout: dictionary.home.services.items.map((service) => service.title),
  };

  return (
    <html
      lang={localeTags[lang]}
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
