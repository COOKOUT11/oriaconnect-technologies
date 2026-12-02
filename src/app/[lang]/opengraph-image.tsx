import { ImageResponse } from "next/og";
import { getDictionary, isLocale } from "@/lib/i18n";

export const alt = "OriaConnect Technologies";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    throw new Error(`Unsupported Open Graph image locale: ${lang}`);
  }

  const dictionary = getDictionary(lang);
  const metadata = dictionary.metadata;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 84px",
          color: "#f8fafc",
          background:
            "radial-gradient(circle at 88% 18%, rgba(37,99,235,0.42), transparent 34%), linear-gradient(135deg, #07111f 0%, #111c2f 56%, #0b1422 100%)",
          fontFamily: "Arial, Helvetica, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-85px",
            bottom: "-150px",
            width: "460px",
            height: "460px",
            border: "2px solid rgba(96,165,250,0.32)",
            borderRadius: "50%",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "20px",
            bottom: "-45px",
            width: "250px",
            height: "250px",
            border: "2px solid rgba(96,165,250,0.45)",
            borderRadius: "50%",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            color: "#60a5fa",
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: 2,
            marginBottom: 32,
          }}
        >
          {dictionary.common.brand}
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: 950,
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: -1,
          }}
        >
          {metadata.openGraphTitle}
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: 900,
            marginTop: 28,
            color: "#cbd5e1",
            fontSize: 24,
            lineHeight: 1.45,
          }}
        >
          {metadata.openGraphDescription}
        </div>
        <div
          style={{
            display: "flex",
            width: 88,
            height: 6,
            marginTop: 38,
            borderRadius: 4,
            background: "#3b82f6",
          }}
        />
      </div>
    ),
    size,
  );
}
