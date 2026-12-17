import { ImageResponse } from "next/og";
import { getDictionary } from "@/i18n";
import { defaultLang, isLang, languages } from "@/i18n/config";
import { site } from "@/content/site";
import { khatam, toPath } from "@/lib/star";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, Python Backend Developer`;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const { hero } = getDictionary(isLang(lang) ? lang : defaultLang);
  const stars = [290, 222, 170, 96];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#080b12", color: "#edf2fc", padding: 72, position: "relative" }}>
        <svg width="640" height="640" viewBox="0 0 640 640" style={{ position: "absolute", right: -150, top: -5 }}>
          {stars.map((radius, i) => (
            <path key={radius} d={toPath(khatam(radius, 320, 320))} fill={i === 3 ? "#3bff9e" : "none"} stroke={i === 3 ? "#3bff9e" : "#3f7dff"} strokeOpacity={i === 3 ? 1 : 0.6} strokeWidth="3" />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 690 }}>
          <div style={{ fontSize: 34 }}>{site.name}</div>
          <div style={{ fontSize: 74, lineHeight: 1.08, letterSpacing: -2 }}>{hero.title}</div>
          <div style={{ fontSize: 32, color: "#3bff9e" }}>Python Backend Developer</div>
        </div>
      </div>
    ),
    size,
  );
}
