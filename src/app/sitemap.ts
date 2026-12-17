import type { MetadataRoute } from "next";
import { languages } from "@/i18n/config";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = { languages: Object.fromEntries(languages.map((lang) => [lang, `${siteUrl}/${lang}`])) };
  return languages.map((lang) => ({ url: `${siteUrl}/${lang}`, changeFrequency: "monthly", priority: 1, alternates }));
}
