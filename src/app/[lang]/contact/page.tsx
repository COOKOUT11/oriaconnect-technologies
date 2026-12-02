import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary, isLocale } from "@/lib/i18n";
import { createLocalizedMetadata } from "@/lib/seo";

type ContactPageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dictionary = getDictionary(lang);
  return createLocalizedMetadata({
    locale: lang,
    path: "contact",
    title: dictionary.metadata.contactTitle,
    description: dictionary.metadata.contactDescription,
    openGraphTitle: dictionary.metadata.contactOpenGraphTitle,
    openGraphDescription: dictionary.metadata.contactOpenGraphDescription,
    imageAlt: dictionary.metadata.openGraphImageAlt,
    siteName: dictionary.common.brand,
  });
}

function ContactIcon({ kind }: { kind: "phone" | "email" | "address" }) {
  const paths = {
    phone: (
      <path d="M8 3H5a2 2 0 0 0-2 2c0 8.84 7.16 16 16 16a2 2 0 0 0 2-2v-3l-5-1-1.5 3a12 12 0 0 1-8.5-8.5L9 8 8 3Z" />
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    address: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      {paths[kind]}
    </svg>
  );
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dictionary = getDictionary(lang);
  const { common, contact } = dictionary;
  const mapUrl = new URL("https://www.google.com/maps/search/");
  mapUrl.searchParams.set("api", "1");
  mapUrl.searchParams.set("query", contact.address);
  const mapEmbedUrl = new URL("https://maps.google.com/maps");
  mapEmbedUrl.searchParams.set("q", contact.address);
  mapEmbedUrl.searchParams.set("z", "12");
  mapEmbedUrl.searchParams.set("output", "embed");
  mapEmbedUrl.searchParams.set("hl", lang);
  const details = [
    {
      label: contact.telephoneLabel,
      value: common.phone,
      href: `tel:${common.phone.replaceAll(" ", "")}`,
      kind: "phone" as const,
    },
    {
      label: contact.emailLabel,
      value: common.email,
      href: `mailto:${common.email}`,
      kind: "email" as const,
    },
    {
      label: contact.addressLabel,
      value: contact.address,
      href: mapUrl.toString(),
      kind: "address" as const,
    },
  ];

  return (
    <>
      <SiteHeader locale={lang} dictionary={dictionary} />
      <main className="min-h-screen bg-surface pt-20">
        <section className="brand-gradient relative overflow-hidden py-16 text-on-primary sm:py-20">
          <div className="hero-grid absolute inset-0 opacity-20" />
          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <p className="section-label section-label-inverse">{contact.eyebrow}</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              {contact.title}
            </h1>
            <p className="mt-5 max-w-2xl leading-7 text-muted-inverse">
              {contact.description}
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[1.15fr_.85fr] lg:px-8 lg:py-20">
          <div className="rounded-2xl border border-border-subtle bg-background p-6 shadow-xl shadow-primary/5 sm:p-9">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-primary">
                {contact.formTitle}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                {contact.formDescription}
              </p>
            </div>
            <ContactForm dictionary={dictionary} />
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-primary p-6 text-on-primary shadow-lg sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-on-primary">
                {contact.contactTitle}
              </p>
              <h2 className="mt-3 text-2xl font-bold">
                {contact.contactSubtitle}
              </h2>
              <div className="mt-7 space-y-6">
                {details.map((detail) => (
                  <a
                    key={detail.label}
                    href={detail.href}
                    target={detail.kind === "address" ? "_blank" : undefined}
                    rel={detail.kind === "address" ? "noreferrer" : undefined}
                    className="group flex items-center gap-4"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-focus/25 bg-focus/10 text-on-primary [&>svg]:h-5 [&>svg]:w-5">
                      <ContactIcon kind={detail.kind} />
                    </span>
                    <span>
                      <span className="block text-xs text-muted-inverse">
                        {detail.label}
                      </span>
                      <span className="mt-1 block text-sm font-semibold transition group-hover:text-on-primary">
                        {detail.value}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-background shadow-sm">
              <div className="flex items-center justify-between px-5 py-4">
                <div>
                  <h2 className="font-bold text-primary">{contact.findUs}</h2>
                  <p className="mt-1 text-xs text-muted">{contact.address}</p>
                </div>
                <a
                  href={mapUrl.toString()}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-secondary hover:text-secondary-hover"
                >
                  {contact.mapLink} ↗
                </a>
              </div>
              <iframe
                title={contact.mapTitle}
                src={mapEmbedUrl.toString()}
                className="h-[280px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <Link
              href={`/${lang}`}
              className="inline-flex text-sm font-semibold text-secondary hover:text-secondary-hover"
            >
              ← {contact.backHome}
            </Link>
          </aside>
        </section>
      </main>
      <SiteFooter locale={lang} dictionary={dictionary} />
    </>
  );
}
