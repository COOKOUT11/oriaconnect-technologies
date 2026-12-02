import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type HomePageProps = {
  locale: Locale;
  dictionary: Dictionary;
};

const serviceIcons = [
  "network",
  "wifi",
  "phone",
  "fiber",
  "shield",
  "camera",
] as const;

const reasonIcons = ["network", "shield", "phone", "wifi", "shield", "fiber"] as const;

function Icon({ name }: { name: (typeof serviceIcons)[number] }) {
  const paths: Record<(typeof serviceIcons)[number], ReactNode> = {
    network: (
      <>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8M12 17v4M7 9h10M7 13h4" />
      </>
    ),
    wifi: (
      <>
        <path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19h.01M2 9a15 15 0 0 1 20 0" />
      </>
    ),
    phone: (
      <path d="M8 3H5a2 2 0 0 0-2 2c0 8.84 7.16 16 16 16a2 2 0 0 0 2-2v-3l-5-1-1.5 3a12 12 0 0 1-8.5-8.5L9 8 8 3Z" />
    ),
    fiber: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v7M12 15v7M2 12h7M15 12h7M4.9 4.9l5 5M14.1 14.1l5 5M19.1 4.9l-5 5M9.9 14.1l-5 5" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 20 6v5c0 5.25-3.4 8.5-8 10-4.6-1.5-8-4.75-8-10V6l8-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    camera: (
      <>
        <path d="M5 5h11l3-2v18l-3-2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
        <circle cx="10" cy="12" r="3" />
        <path d="M19 9h2v6h-2" />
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
      {paths[name]}
    </svg>
  );
}

export function HomePage({ locale, dictionary }: HomePageProps) {
  const { home } = dictionary;
  const contactHref = `/${locale}/contact`;

  return (
    <>
      <SiteHeader locale={locale} dictionary={dictionary} />
      <main className="overflow-hidden pt-20">
        <section
          id="accueil"
          className="brand-gradient relative min-h-[760px] text-on-primary lg:min-h-[720px]"
        >
          <div className="hero-grid absolute inset-0 opacity-25" />
          <div className="absolute right-[-12%] top-20 h-[580px] w-[580px] rounded-full bg-secondary/20 blur-3xl" />
          <div className="relative mx-auto grid min-h-[640px] max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
            <div className="max-w-2xl">
              <p className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-on-primary">
                <span className="h-px w-10 bg-secondary" />
                {home.hero.eyebrow}
              </p>
              <h1 className="max-w-[760px] text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-[64px]">
                {home.hero.title}
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-muted-inverse">
                {home.hero.description}
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href={contactHref}
                  className="rounded-md bg-secondary px-7 py-4 text-center text-sm font-bold text-on-primary shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-secondary-hover"
                >
                  {home.hero.quote}
                </Link>
                <Link
                  href={contactHref}
                  className="rounded-md border border-on-primary/30 px-7 py-4 text-center text-sm font-bold transition hover:border-focus hover:text-on-primary"
                >
                  {home.hero.contact}
                </Link>
              </div>
            </div>
            <div
              className="relative hidden h-[520px] items-center justify-center lg:flex"
              aria-hidden="true"
            >
              <div className="absolute h-[390px] w-[390px] rounded-full border border-focus/20" />
              <div className="absolute h-[300px] w-[300px] rounded-full border border-dashed border-secondary/40" />
              <Image
                src="/oria-network.svg"
                alt={home.hero.networkImageAlt}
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
                <p className="section-label">{home.services.eyebrow}</p>
                <h2 className="mt-3 text-3xl font-bold text-primary sm:text-4xl">
                  {home.services.title}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-muted">
                {home.services.description}
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-xl border border-border-subtle bg-border-subtle md:grid-cols-2 lg:grid-cols-3">
              {home.services.items.map((service, index) => (
                <article
                  key={service.title}
                  className="group flex min-h-[340px] flex-col bg-background p-8 transition duration-300 hover:-translate-y-1 hover:bg-primary hover:shadow-xl sm:p-10"
                >
                  <div className="mb-7 grid h-12 w-12 place-items-center rounded-lg border border-secondary/20 bg-secondary-soft text-secondary transition group-hover:border-secondary group-hover:bg-secondary group-hover:text-on-primary [&>svg]:h-7 [&>svg]:w-7">
                    <Icon name={serviceIcons[index]} />
                  </div>
                  <h3 className="text-lg font-bold text-primary transition group-hover:text-on-primary">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted transition group-hover:text-muted-inverse">
                    {service.description}
                  </p>
                  <Link
                    href={contactHref}
                    className="mt-auto flex items-center gap-2 pt-6 text-sm font-bold text-secondary transition group-hover:text-on-primary"
                  >
                    {home.services.more}
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface py-24 text-primary">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="section-label">{home.reasons.eyebrow}</p>
                <h2 className="mt-3 max-w-xl text-3xl font-bold sm:text-4xl">
                  {home.reasons.title}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-muted">
                {home.reasons.description}
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {home.reasons.items.map((reason, index) => (
                <article
                  key={reason.title}
                  className="group relative overflow-hidden rounded-xl border border-border-subtle bg-background p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-xl"
                >
                  <span className="absolute right-5 top-4 text-5xl font-bold text-primary/5">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="grid h-12 w-12 place-items-center rounded-lg border border-secondary/20 bg-secondary-soft text-secondary transition group-hover:border-secondary group-hover:bg-secondary group-hover:text-on-primary [&>svg]:h-6 [&>svg]:w-6">
                    <Icon name={reasonIcons[index]} />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-primary">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {reason.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="realisations" className="bg-background py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="section-label">{home.projects.eyebrow}</p>
                <h2 className="mt-3 max-w-2xl text-3xl font-bold text-primary sm:text-4xl">
                  {home.projects.title}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-muted">
                {home.projects.description}
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {home.projects.items.map((project) => (
                <article
                  key={project.title}
                  className="group overflow-hidden rounded-xl border border-border-subtle bg-background shadow-sm transition duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-primary">
                    <Image
                      src={`/${project.image}`}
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
                    <h3 className="min-h-12 text-base font-bold leading-6 text-primary">
                      {project.title}
                    </h3>
                    <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
                      <span className="text-2xl font-bold tracking-tight text-secondary">
                        {project.stat}
                      </span>
                      <span className="max-w-24 text-right text-xs leading-5 text-muted">
                        {project.statLabel}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-5 text-xs text-muted">
              {home.projects.disclaimer}
            </p>
          </div>
        </section>

        <section id="apropos" className="bg-surface py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="max-w-3xl">
              <p className="section-label">{home.about.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-primary sm:text-4xl">
                {home.about.title}
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-muted">
                {home.about.description}
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <article className="relative overflow-hidden rounded-2xl bg-primary p-8 text-on-primary shadow-lg sm:p-10">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-focus/15" />
                <div className="relative">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-on-primary">
                    {home.about.missionLabel}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold">
                    {home.about.missionTitle}
                  </h3>
                  <p className="mt-5 max-w-md text-base leading-8 text-muted-inverse">
                    {home.about.missionDescription}
                  </p>
                </div>
              </article>
              <article className="relative overflow-hidden rounded-2xl border border-border-subtle bg-background p-8 shadow-sm sm:p-10">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                  {home.about.visionLabel}
                </span>
                <h3 className="mt-4 text-2xl font-bold text-primary">
                  {home.about.visionTitle}
                </h3>
                <p className="mt-5 max-w-md leading-8 text-muted">
                  {home.about.visionDescription}
                </p>
              </article>
            </div>
            <div className="mt-6">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-muted">
                {home.about.valuesLabel}
              </p>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border-subtle bg-border-subtle md:grid-cols-4">
                {home.about.values.map((value, index) => (
                  <article
                    key={value}
                    className="group bg-background px-5 py-7 transition hover:bg-secondary sm:px-7"
                  >
                    <span className="text-xs font-bold text-secondary transition group-hover:text-on-primary/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 text-base font-bold text-primary transition group-hover:text-on-primary">
                      {value}
                    </h3>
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
                <p className="section-label section-label-inverse">
                  {home.solutions.eyebrow}
                </p>
                <h2 className="mt-4 max-w-xl text-3xl font-bold sm:text-4xl">
                  {home.solutions.title}
                </h2>
                <ul className="mt-8 grid gap-4 text-sm text-muted-inverse sm:grid-cols-2">
                  {home.solutions.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span
                        className="grid h-5 w-5 place-items-center rounded-full bg-secondary text-on-primary"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative min-h-[300px] border-l border-on-primary/10 bg-primary-hover">
                <div className="solution-grid absolute inset-0 opacity-50" />
                <div className="absolute inset-10 rounded-xl border border-focus/20 bg-primary/90 p-7 shadow-2xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-muted-inverse">
                      {home.solutions.statusTitle}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-secondary shadow-lg" />
                  </div>
                  <div className="mt-8 space-y-5">
                    {[
                      [
                        home.solutions.availability,
                        home.solutions.availabilityValue,
                      ],
                      [home.solutions.security, home.solutions.securityStatus],
                      [
                        home.solutions.performance,
                        home.solutions.performanceStatus,
                      ],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-end justify-between border-b border-on-primary/10 pb-3"
                      >
                        <span className="text-sm text-muted-inverse">
                          {label}
                        </span>
                        <span className="text-sm font-bold text-on-primary">
                          {value}
                        </span>
                      </div>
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
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-on-primary">
                {home.cta.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold text-on-primary sm:text-4xl">
                {home.cta.title}
              </h2>
            </div>
            <Link
              href={contactHref}
              className="shrink-0 rounded-md bg-primary px-7 py-4 text-center text-sm font-bold text-on-primary shadow-lg transition hover:-translate-y-0.5 hover:bg-primary-hover"
            >
              {home.cta.button}
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} dictionary={dictionary} />
    </>
  );
}
