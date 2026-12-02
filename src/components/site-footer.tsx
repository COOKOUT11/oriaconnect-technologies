import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";

type SiteFooterProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function SiteFooter({ locale, dictionary }: SiteFooterProps) {
  const { common, contact, home, navigation } = dictionary;
  const labels = home.footer;
  const homeHref = `/${locale}`;

  return (
    <footer className="bg-primary text-on-primary">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-5 lg:px-8">
        <div>
          <Link
            href={homeHref}
            className="flex items-center gap-3"
            aria-label={`${common.brand} - ${navigation.home}`}
          >
            <Image
              src="/oria-logo-inverse.svg"
              alt=""
              width={96}
              height={96}
              className="h-11 w-11"
            />
            <span className="whitespace-nowrap text-sm font-extrabold uppercase tracking-wide">
              {common.brand}
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted-inverse">
            {labels.description}
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold">{labels.quickLinks}</h2>
          <div className="mt-5 flex flex-col gap-3 text-sm text-muted-inverse">
            <Link href={homeHref}>{navigation.home}</Link>
            <Link href={`${homeHref}#services`}>{navigation.services}</Link>
            <Link href={`${homeHref}#solutions`}>{navigation.solutions}</Link>
            <Link href={`${homeHref}#apropos`}>{navigation.about}</Link>
            <Link href={`${homeHref}#realisations`}>{navigation.projects}</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold">{labels.services}</h2>
          <div className="mt-5 flex flex-col gap-3 text-sm text-muted-inverse">
            {home.services.items.map((service) => (
              <Link key={service.title} href={`${homeHref}#services`}>
                {service.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold">{labels.contact}</h2>
          <div className="mt-5 space-y-3 text-sm text-muted-inverse">
            <Link href={`mailto:${common.email}`}>{common.email}</Link>
            <Link href={`tel:${common.phone.replaceAll(" ", "")}`}>
              {common.phone}
            </Link>
            <p>{contact.address}</p>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold">{labels.socialNetworks}</h2>
        </div>
      </div>
      <div className="border-t border-on-primary/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-muted-inverse sm:flex-row sm:justify-between lg:px-8">
          <p>
            {common.copyrightSymbol} {common.year} {common.brand}.{" "}
            {labels.copyright}
          </p>
          <p>{labels.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
