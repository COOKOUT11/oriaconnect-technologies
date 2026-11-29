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
    <main className="min-h-screen bg-[#f4f7fb]">
      <header className="border-b border-white/10 bg-[#07182f] text-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="OriaConnect Technologies - Accueil">
            <Image src="/oria-logo.svg" alt="OriaConnect Technologies" width={480} height={96} priority className="h-11 w-[220px] sm:w-[250px]" />
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-medium md:flex" aria-label="Navigation principale">
            <Link className="nav-link" href="/">Accueil</Link>
            <Link className="nav-link" href="/#services">Services</Link>
            <Link className="nav-link" href="/#realisations">Réalisations</Link>
            <Link className="rounded-md bg-[#ff8a24] px-5 py-3 font-bold text-[#07182f] transition hover:bg-orange-300" href="/contact">Contact</Link>
          </nav>
          <Link className="rounded-md bg-[#ff8a24] px-4 py-3 text-sm font-bold text-[#07182f] md:hidden" href="/">Accueil</Link>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#07182f] py-16 text-white sm:py-20">
        <div className="hero-grid absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <p className="section-label text-orange-400">Parlons de votre projet</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Construisons ensemble votre prochaine connexion.
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-slate-300">
            Notre équipe est à votre écoute pour étudier vos besoins en réseau, télécommunications et sécurité.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[1.15fr_.85fr] lg:px-8 lg:py-20">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(7,24,47,.06)] sm:p-9">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#07182f]">Envoyez-nous un message</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Décrivez votre besoin, nous vous répondrons dans les meilleurs délais.</p>
          </div>
          <ContactForm />
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl bg-[#07182f] p-6 text-white sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-400">Coordonnées</p>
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
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-orange-400/25 bg-orange-400/10 text-orange-300 [&>svg]:h-5 [&>svg]:w-5">
                    {detail.icon}
                  </span>
                  <span>
                    <span className="block text-xs text-slate-400">{detail.label}</span>
                    <span className="mt-1 block text-sm font-semibold transition group-hover:text-orange-300">{detail.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <h2 className="font-bold text-[#07182f]">Nous trouver</h2>
                <p className="mt-1 text-xs text-slate-500">Abidjan, Côte d’Ivoire</p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Abidjan%2C%20C%C3%B4te%20d%27Ivoire"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-[#ed7b1f] hover:text-[#07182f]"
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

      <footer className="bg-[#061426] text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <Link href="/" aria-label="OriaConnect Technologies - Accueil">
            <Image src="/oria-logo.svg" alt="OriaConnect Technologies" width={480} height={96} className="h-10 w-[220px]" />
          </Link>
          <p>© 2026 OriaConnect Technologies. Tous droits réservés.</p>
        </div>
      </footer>
    </main>
  );
}
