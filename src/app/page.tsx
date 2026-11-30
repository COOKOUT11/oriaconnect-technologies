"use client";

import { useState } from "react";
import Image from "next/image";

const icons = {
  network: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 9h10M7 13h4"/></svg>
  ),
  wifi: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19h.01M2 9a15 15 0 0 1 20 0"/></svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2c0 8.84 7.16 16 16 16a2 2 0 0 0 2-2v-3l-5-1-1.5 3a12 12 0 0 1-8.5-8.5L9 8 8 3Z"/></svg>
  ),
  fiber: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v7M12 15v7M2 12h7M15 12h7M4.9 4.9l5 5M14.1 14.1l5 5M19.1 4.9l-5 5M9.9 14.1l-5 5"/></svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 3 20 6v5c0 5.25-3.4 8.5-8 10-4.6-1.5-8-4.75-8-10V6l8-3Z"/><path d="m9 12 2 2 4-4"/></svg>
  ),
  camera: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M5 5h11l3-2v18l-3-2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><circle cx="10" cy="12" r="3"/><path d="M19 9h2v6h-2"/></svg>
  ),
};

const services = [
  { icon: icons.network, title: "Réseaux informatiques", text: "Conception et déploiement d’infrastructures LAN performantes, évolutives et sécurisées." },
  { icon: icons.wifi, title: "Wi-Fi Entreprise", text: "Couverture Wi-Fi optimisée, gestion centralisée et contrôle d’accès pour vos équipes." },
  { icon: icons.phone, title: "Télécommunications", text: "Interconnexions, téléphonie IP et solutions de communication unifiées adaptées à votre activité." },
  { icon: icons.fiber, title: "Fibre optique", text: "Câblage structuré, raccordement et préparation de vos bâtiments pour la très haut débit." },
  { icon: icons.shield, title: "Cybersécurité", text: "Protection proactive de vos équipements, données et accès contre les menaces numériques." },
  { icon: icons.camera, title: "Vidéosurveillance IP", text: "Systèmes de surveillance haute définition, supervision à distance et archivage sécurisé." },
];

const advantages = [
  {
    title: "Expertise technique",
    text: "Des équipes qualifiées maîtrisant les architectures réseau, télécoms et sécurité.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-3.1 3.1-3-3 3.1-3.1Z" /></svg>
    ),
  },
  {
    title: "Solutions certifiées",
    text: "Des équipements fiables et des procédures validées selon les standards professionnels.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="m8.5 12 2.2 2.2 4.8-5" /><path d="M12 4V2M12 22v-2M4 12H2M22 12h-2" /></svg>
    ),
  },
  {
    title: "Support réactif",
    text: "Une assistance disponible pour diagnostiquer et résoudre rapidement les incidents.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><path d="M4 14h3v5H5a2 2 0 0 1-2-2v-1a2 2 0 0 1 1-2ZM20 14h-3v5h2a2 2 0 0 0 2-2v-1a2 2 0 0 0-1-2Z" /><path d="M17 19c-1 2-3 2-5 2" /></svg>
    ),
  },
  {
    title: "Technologies modernes",
    text: "Des solutions évolutives conçues avec les technologies les plus performantes.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 17 12 3l8 14M7 12h10M8 21h8" /><path d="m9 17 3-5 3 5" /></svg>
    ),
  },
  {
    title: "Sécurité avancée",
    text: "Une protection multicouche de vos réseaux, données, utilisateurs et équipements.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 3 20 6v5c0 5.25-3.4 8.5-8 10-4.6-1.5-8-4.75-8-10V6l8-3Z" /><path d="M12 8v4l3 2" /></svg>
    ),
  },
  {
    title: "Disponibilité",
    text: "Des infrastructures surveillées pour garantir continuité de service et performance.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /><path d="m17 7 2-2M19 5v4h-4" /></svg>
    ),
  },
];

const projects = [
  {
    title: "Déploiement Wi-Fi d’entreprise",
    category: "Connectivité",
    image: "/project-wifi.svg",
    alt: "Illustration d’un réseau Wi-Fi professionnel dans des bureaux",
    stat: "12 zones",
    statLabel: "couverture Wi-Fi",
  },
  {
    title: "Installation fibre optique",
    category: "Très haut débit",
    image: "/project-fiber.svg",
    alt: "Illustration d’une installation et d’un raccordement fibre optique",
    stat: "3,2 km",
    statLabel: "de fibre déployée",
  },
  {
    title: "Réseau multisite",
    category: "Interconnexion",
    image: "/project-multisite.svg",
    alt: "Illustration de plusieurs sites reliés par un réseau sécurisé",
    stat: "5 sites",
    statLabel: "interconnectés",
  },
  {
    title: "Mise en place de pare-feu",
    category: "Cybersécurité",
    image: "/project-firewall.svg",
    alt: "Illustration d’un pare-feu protégeant une infrastructure informatique",
    stat: "24/7",
    statLabel: "protection réseau",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="overflow-hidden">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/95 text-primary shadow-sm backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#accueil" className="flex items-center gap-3" aria-label="OriaConnect Technologies - Accueil">
            <Image src="/oria-logo.svg" alt="OriaConnect Technologies" width={480} height={96} priority className="h-11 w-[220px] sm:w-[250px]" />
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium lg:flex" aria-label="Navigation principale">
            <a className="nav-link" href="#accueil">Accueil</a>
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#realisations">Réalisations</a>
            <a className="nav-link" href="#solutions">Solutions</a>
            <a className="nav-link" href="#apropos">À propos</a>
            <a className="rounded-md bg-secondary px-5 py-3 font-semibold text-on-primary shadow-sm transition hover:bg-secondary-hover" href="/contact">Nous contacter</a>
          </nav>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-md border border-border text-primary transition hover:border-secondary hover:text-secondary lg:hidden"
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d={menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-border bg-background px-5 py-5 text-primary shadow-lg lg:hidden" aria-label="Navigation mobile">
            <div className="mx-auto flex max-w-7xl flex-col gap-4">
              {[["Accueil", "#accueil"], ["Services", "#services"], ["Réalisations", "#realisations"], ["Solutions", "#solutions"], ["À propos", "#apropos"], ["Nous contacter", "/contact"]].map(([label, href]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)} className="border-b border-border-subtle py-2 transition hover:text-secondary">{label}</a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <section id="accueil" className="brand-gradient relative min-h-[760px] pt-20 text-on-primary lg:min-h-[720px]">
        <div className="hero-grid absolute inset-0 opacity-25" />
        <div className="absolute right-[-12%] top-20 h-[580px] w-[580px] rounded-full bg-secondary/20 blur-3xl" />
        <div className="relative mx-auto grid min-h-[640px] max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-on-primary">
              <span className="h-px w-10 bg-secondary" /> OriaConnect Technologies
            </div>
            <h1 className="max-w-[760px] text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-[64px]">
              Des infrastructures réseau fiables pour les{" "}
              <span className="text-on-primary">entreprises modernes</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-muted-inverse">
              Wi‑Fi professionnel, télécommunications, cybersécurité et intégration réseau.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="/contact" className="rounded-md bg-secondary px-7 py-4 text-center text-sm font-bold text-on-primary shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-secondary-hover">Demander un devis</a>
              <a href="/contact" className="rounded-md border border-on-primary/30 px-7 py-4 text-center text-sm font-bold transition hover:border-focus hover:text-on-primary">Nous contacter</a>
            </div>
          </div>

          <div className="relative hidden h-[520px] items-center justify-center lg:flex" aria-label="Illustration moderne d'une infrastructure réseau connectée">
            <div className="absolute h-[390px] w-[390px] rounded-full border border-focus/20" />
            <div className="absolute h-[300px] w-[300px] rounded-full border border-dashed border-secondary/40" />
            <Image
              src="/oria-network.svg"
              alt="Infrastructure réseau moderne et sécurisée"
              width={620}
              height={520}
              priority
              className="relative z-10 h-auto w-full max-w-[620px] drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section id="services" className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-label">Nos expertises</p>
              <h2 className="mt-3 text-3xl font-bold text-primary sm:text-4xl">Des solutions pour chaque besoin</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-muted">Du conseil au maintien en condition opérationnelle, nous bâtissons une infrastructure fiable et prête pour demain.</p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-xl border border-border-subtle bg-border-subtle md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="group flex min-h-[340px] flex-col bg-background p-8 transition duration-300 hover:-translate-y-1 hover:bg-primary hover:shadow-xl sm:p-10">
                <div className="mb-7 grid h-12 w-12 place-items-center rounded-lg border border-secondary/20 bg-secondary-soft text-secondary transition group-hover:border-secondary group-hover:bg-secondary group-hover:text-on-primary [&>svg]:h-7 [&>svg]:w-7">{service.icon}</div>
                <h3 className="text-lg font-bold text-primary transition group-hover:text-on-primary">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted transition group-hover:text-muted-inverse">{service.text}</p>
                <a href="/contact" className="mt-auto flex items-center gap-2 pt-6 text-sm font-bold text-secondary transition group-hover:text-on-primary">
                  En savoir plus
                  <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M4 10h12M11 5l5 5-5 5" />
                  </svg>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-24 text-primary">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-label">Pourquoi nous choisir</p>
              <h2 className="mt-3 max-w-xl text-3xl font-bold sm:text-4xl">
                La confiance se construit sur des engagements forts
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-muted">
              Nous associons exigence technique, accompagnement humain et vision durable pour sécuriser vos projets.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map((advantage, index) => (
              <article
                key={advantage.title}
                className="group relative overflow-hidden rounded-xl border border-border-subtle bg-background p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-xl"
              >
                <span className="absolute right-5 top-4 text-5xl font-bold text-primary/5">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="grid h-12 w-12 place-items-center rounded-lg border border-secondary/20 bg-secondary-soft text-secondary transition group-hover:border-secondary group-hover:bg-secondary group-hover:text-on-primary [&>svg]:h-6 [&>svg]:w-6">
                  {advantage.icon}
                </div>
                <h3 className="mt-6 text-lg font-bold text-primary">{advantage.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{advantage.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="realisations" className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-label">Réalisations</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-bold text-primary sm:text-4xl">
                Des projets concrets, des infrastructures durables
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-muted">
              Quelques exemples de projets d’intégration réseau et de sécurité conçus pour les besoins des entreprises.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((project) => (
              <article key={project.title} className="group overflow-hidden rounded-xl border border-border-subtle bg-background shadow-sm transition duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden bg-primary">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-on-primary/20 bg-primary/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-on-primary backdrop-blur">
                    {project.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="min-h-12 text-base font-bold leading-6 text-primary">{project.title}</h3>
                  <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
                    <span className="text-2xl font-bold tracking-tight text-secondary">{project.stat}</span>
                    <span className="max-w-24 text-right text-xs leading-5 text-muted">{project.statLabel}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs text-muted">
            Les indicateurs présentés sont des exemples illustratifs de périmètres projet.
          </p>
        </div>
      </section>

      <section id="apropos" className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <p className="section-label">À propos d’OriaConnect</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-primary sm:text-4xl">
              L’expertise au service de votre croissance
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-muted">
              Nous concevons des environnements numériques fiables pour permettre aux entreprises
              de rester connectées, protégées et performantes.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="relative overflow-hidden rounded-2xl bg-primary p-8 text-on-primary shadow-lg sm:p-10">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-focus/15" />
              <div className="relative">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-on-primary">Notre mission</span>
                <h3 className="mt-4 text-2xl font-bold">Connecter les entreprises</h3>
                <p className="mt-5 max-w-md text-base leading-8 text-muted-inverse">
                  Connecter les entreprises grâce à des infrastructures fiables, sécurisées et performantes.
                </p>
              </div>
            </article>

            <article className="relative overflow-hidden rounded-2xl border border-border-subtle bg-background p-8 shadow-sm sm:p-10">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">Notre vision</span>
              <h3 className="mt-4 text-2xl font-bold text-primary">Bâtir l’avenir numérique</h3>
              <p className="mt-5 max-w-md leading-8 text-muted">
                Devenir un acteur majeur de l’intégration réseau et des télécommunications en Afrique de l’Ouest.
              </p>
            </article>
          </div>

          <div className="mt-6">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-muted">Nos valeurs</p>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border-subtle bg-border-subtle md:grid-cols-4">
              {[
                ["01", "Excellence"],
                ["02", "Innovation"],
                ["03", "Sécurité"],
                ["04", "Satisfaction client"],
              ].map(([number, value]) => (
                <article key={value} className="group bg-background px-5 py-7 transition hover:bg-secondary sm:px-7">
                  <span className="text-xs font-bold text-secondary transition group-hover:text-on-primary/70">{number}</span>
                  <h3 className="mt-3 text-base font-bold text-primary transition group-hover:text-on-primary">{value}</h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="solutions" className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid overflow-hidden rounded-2xl bg-primary shadow-xl lg:grid-cols-[1fr_.8fr]">
            <div className="p-8 text-on-primary sm:p-12 lg:p-16">
              <p className="section-label section-label-inverse">Nos solutions</p>
              <h2 className="mt-4 max-w-xl text-3xl font-bold sm:text-4xl">Une infrastructure connectée, sécurisée et évolutive</h2>
              <ul className="mt-8 grid gap-4 text-sm text-muted-inverse sm:grid-cols-2">
                {["Audit et conseil", "Installation professionnelle", "Supervision & maintenance", "Formation des équipes"].map((item) => (
                  <li key={item} className="flex items-center gap-3"><span className="grid h-5 w-5 place-items-center rounded-full bg-secondary text-on-primary">✓</span>{item}</li>
                ))}
              </ul>
            </div>
            <div className="relative min-h-[300px] border-l border-on-primary/10 bg-primary-hover">
              <div className="solution-grid absolute inset-0 opacity-50" />
              <div className="absolute inset-10 rounded-xl border border-focus/20 bg-primary/90 p-7 shadow-2xl">
                <div className="flex items-center justify-between"><span className="text-xs font-bold text-muted-inverse">ÉTAT DU RÉSEAU</span><span className="h-2 w-2 rounded-full bg-secondary shadow-lg" /></div>
                <div className="mt-8 space-y-5">
                  {[["Disponibilité", "99.9%"], ["Sécurité", "Active"], ["Performance", "Optimale"]].map(([label, value]) => (
                    <div key={label} className="flex items-end justify-between border-b border-on-primary/10 pb-3"><span className="text-sm text-muted-inverse">{label}</span><span className="text-sm font-bold text-on-primary">{value}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="brand-gradient py-16 text-on-primary">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-on-primary">Votre projet commence ici</p>
            <h2 className="mt-2 text-3xl font-bold text-on-primary sm:text-4xl">Construisons une infrastructure fiable ensemble.</h2>
          </div>
          <a href="/contact" className="shrink-0 rounded-md bg-primary px-7 py-4 text-center text-sm font-bold text-on-primary shadow-lg transition hover:-translate-y-0.5 hover:bg-primary-hover">Contactez-nous</a>
        </div>
      </section>

      <footer className="bg-primary text-on-primary">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
          <div>
            <a href="#accueil" aria-label="OriaConnect Technologies - Accueil">
              <Image src="/oria-logo-inverse.svg" alt="OriaConnect Technologies" width={480} height={96} className="h-11 w-[220px]" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted-inverse">Ingénierie réseau, télécommunications et sécurité numérique pour accompagner la croissance des entreprises.</p>
          </div>
          <div><h3 className="text-sm font-bold">Navigation</h3><div className="mt-5 flex flex-col gap-3 text-sm text-muted-inverse"><a className="transition hover:text-on-primary" href="#services">Services</a><a className="transition hover:text-on-primary" href="#solutions">Solutions</a><a className="transition hover:text-on-primary" href="#apropos">À propos</a></div></div>
          <div><h3 className="text-sm font-bold">Contact</h3><div className="mt-5 space-y-3 text-sm text-muted-inverse"><p>contact@oriaconnect.com</p><p>Partout en Afrique</p></div></div>
        </div>
        <div className="border-t border-on-primary/10"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-muted-inverse sm:flex-row sm:justify-between lg:px-8"><p>© 2026 OriaConnect Technologies. Tous droits réservés.</p><p>Conçu pour connecter l’avenir.</p></div></div>
      </footer>
    </main>
  );
}
