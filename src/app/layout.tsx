import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "OriaConnect Technologies | Réseaux en Côte d’Ivoire",
    template: "%s | OriaConnect Technologies",
  },
  description: "Expert en réseaux informatiques, Wi-Fi entreprise, télécommunications, fibre optique et cybersécurité en Côte d’Ivoire.",
  applicationName: "OriaConnect Technologies",
  keywords: [
    "Réseaux informatiques",
    "Wi-Fi entreprise",
    "Télécommunications",
    "Fibre optique",
    "Cybersécurité",
    "Côte d'Ivoire",
    "intégration réseau",
    "Abidjan",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "fr-CI": "/",
    },
  },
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
  openGraph: {
    type: "website",
    locale: "fr_CI",
    url: "/",
    siteName: "OriaConnect Technologies",
    title: "OriaConnect Technologies | Réseaux en Côte d’Ivoire",
    description: "Réseaux informatiques, Wi-Fi entreprise, télécommunications, fibre optique et cybersécurité pour les entreprises en Côte d’Ivoire.",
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
    title: "OriaConnect Technologies | Réseaux en Côte d’Ivoire",
    description: "Réseaux informatiques, Wi-Fi entreprise, télécommunications, fibre optique et cybersécurité en Côte d’Ivoire.",
    images: ["/og-image.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "OriaConnect Technologies",
  url: siteUrl.toString(),
  email: "contact@oriaconnect.com",
  telephone: "+2250707105648",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abidjan",
    addressCountry: "CI",
  },
  areaServed: {
    "@type": "Country",
    name: "Côte d'Ivoire",
  },
  knowsAbout: [
    "Réseaux informatiques",
    "Wi-Fi entreprise",
    "Télécommunications",
    "Fibre optique",
    "Cybersécurité",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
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
