import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez OriaConnect Technologies à Abidjan pour vos projets de réseaux informatiques, Wi-Fi entreprise, télécommunications, fibre optique et cybersécurité.",
  keywords: [
    "contact OriaConnect",
    "réseaux informatiques Abidjan",
    "Wi-Fi entreprise Côte d'Ivoire",
    "télécommunications Abidjan",
    "fibre optique Côte d'Ivoire",
    "cybersécurité Abidjan",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    locale: "fr_CI",
    url: "/contact",
    siteName: "OriaConnect Technologies",
    title: "Contact | OriaConnect Technologies",
    description: "Parlons de vos projets réseau, Wi-Fi entreprise, télécommunications, fibre optique et cybersécurité à Abidjan.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "OriaConnect Technologies — Réseaux et infrastructures numériques en Côte d’Ivoire",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | OriaConnect Technologies",
    description: "Contactez notre équipe à Abidjan pour vos projets d’infrastructure numérique.",
    images: ["/og-image.png"],
  },
};

const contactDetails = [
  {
    label: "Téléphone",
    value: "+225 07 07 10 56 48",
    href: "tel:+2250707105648",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2c0 8.84 7.16 16 16 16a2 2 0 0 0 2-2v-3l-5-1-1.5 3a12 12 0 0 1-8.5-8.5L9 8 8 3Z" /></svg>
    ),
  },
  {
    label: "E-mail",
    value: "contact@oriaconnect.com",
    href: "mailto:contact@oriaconnect.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
    ),
  },
  {
    label: "Adresse",
    value: "Abidjan, Côte d’Ivoire",
    href: "https://www.google.com/maps/search/?api=1&query=Abidjan%2C%20C%C3%B4te%20d%27Ivoire",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-surface">
      <header className="border-b border-border/70 bg-background text-primary shadow-sm">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="OriaConnect Technologies - Accueil">
            <Image src="/oria-logo.svg" alt="OriaConnect Technologies" width={480} height={96} priority className="h-11 w-[220px] sm:w-[250px]" />
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-medium md:flex" aria-label="Navigation principale">
            <Link className="nav-link" href="/">Accueil</Link>
            <Link className="nav-link" href="/#services">Services</Link>
            <Link className="nav-link" href="/#realisations">Réalisations</Link>
            <Link className="rounded-md bg-secondary px-5 py-3 font-semibold text-on-primary shadow-sm transition hover:bg-secondary-hover" href="/contact">Contact</Link>
          </nav>
          <Link className="rounded-md bg-secondary px-4 py-3 text-sm font-semibold text-on-primary md:hidden" href="/">Accueil</Link>
        </div>
      </header>

      <section className="brand-gradient relative overflow-hidden py-16 text-on-primary sm:py-20">
        <div className="hero-grid absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <p className="section-label section-label-inverse">Parlons de votre projet</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Construisons ensemble votre prochaine connexion.
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-muted-inverse">
            Notre équipe est à votre écoute pour étudier vos besoins en réseau, télécommunications et sécurité.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[1.15fr_.85fr] lg:px-8 lg:py-20">
        <div className="rounded-2xl border border-border-subtle bg-background p-6 shadow-xl shadow-primary/5 sm:p-9">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-primary">Envoyez-nous un message</h2>
            <p className="mt-2 text-sm leading-6 text-muted">Décrivez votre besoin, nous vous répondrons dans les meilleurs délais.</p>
          </div>
          <ContactForm />
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl bg-primary p-6 text-on-primary shadow-lg sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-on-primary">Coordonnées</p>
            <h2 className="mt-3 text-2xl font-bold">Restons en contact</h2>
            <div className="mt-7 space-y-6">
              {contactDetails.map((detail) => (
                <a
                  key={detail.label}
                  href={detail.href}
                  target={detail.label === "Adresse" ? "_blank" : undefined}
                  rel={detail.label === "Adresse" ? "noreferrer" : undefined}
                  className="group flex items-center gap-4"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-focus/25 bg-focus/10 text-on-primary [&>svg]:h-5 [&>svg]:w-5">
                    {detail.icon}
                  </span>
                  <span>
                    <span className="block text-xs text-muted-inverse">{detail.label}</span>
                    <span className="mt-1 block text-sm font-semibold transition group-hover:text-on-primary">{detail.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border-subtle bg-background shadow-sm">
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <h2 className="font-bold text-primary">Nous trouver</h2>
                <p className="mt-1 text-xs text-muted">Abidjan, Côte d’Ivoire</p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Abidjan%2C%20C%C3%B4te%20d%27Ivoire"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-secondary hover:text-secondary-hover"
              >
                Ouvrir la carte ↗
              </a>
            </div>
            <iframe
              title="Carte Google Maps centrée sur Abidjan, Côte d’Ivoire"
              src="https://maps.google.com/maps?q=Abidjan%2C%20C%C3%B4te%20d%27Ivoire&z=12&output=embed"
              className="h-[280px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </aside>
      </section>

      <footer className="bg-primary text-muted-inverse">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <Link href="/" aria-label="OriaConnect Technologies - Accueil">
            <Image src="/oria-logo-inverse.svg" alt="OriaConnect Technologies" width={480} height={96} className="h-10 w-[220px]" />
          </Link>
          <p>© 2026 OriaConnect Technologies. Tous droits réservés.</p>
        </div>
      </footer>
    </main>
  );
}
