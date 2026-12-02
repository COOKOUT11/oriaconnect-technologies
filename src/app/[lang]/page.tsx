import { notFound } from "next/navigation";
import { HomePage } from "@/components/home-page";
import { getDictionary, isLocale } from "@/lib/i18n";

type HomeRouteProps = {
  params: Promise<{ lang: string }>;
};

export default async function HomeRoute({ params }: HomeRouteProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return <HomePage locale={lang} dictionary={getDictionary(lang)} />;
}
