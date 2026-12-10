import { ImageResponse } from "next/og";
import { dictionary, isLang, langs } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Jorge, freelance web developer";
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = dictionary[isLang(lang) ? lang : "en"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#313bac", color: "#fff" }}>
        <div style={{ fontSize: 36 }}>{`Jorge · ${t.hero.kicker}`}</div>
        <div style={{ fontSize: 68, lineHeight: 1.15, marginTop: 32 }}>{t.hero.title}</div>
      </div>
    ),
    size,
  );
}
