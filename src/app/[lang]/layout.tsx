import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { getDictionary } from "@/i18n";
import { isLang, languages } from "@/i18n/config";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Particles } from "@/components/layout/particles";
import { PointerEffects } from "@/components/layout/pointer-effects";
import { ThemeScript } from "@/components/layout/theme-script";
import { fontClass } from "../fonts";
import "../globals.css";

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export const viewport: Viewport = { themeColor: "#080b12", viewportFit: "cover" };

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    authors: [{ name: site.name }],
    creator: site.name,
    openGraph: {
      type: "website", siteName: site.name, title: meta.title, description: meta.description,
      url: `/${lang}`, locale: lang === "uz" ? "uz_UZ" : "en_US",
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={lang} data-scroll-behavior="smooth" className={fontClass} suppressHydrationWarning>
      <head><ThemeScript /></head>
      <body>
        <MotionConfig reducedMotion="user">
          <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-lg bg-neon px-4 py-2 font-semibold text-night focus:translate-y-0">{dict.nav.skip}</a>
          <Particles />
          <Header lang={lang} nav={dict.nav} />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer dict={dict} lang={lang} />
          <PointerEffects />
        </MotionConfig>
      </body>
    </html>
  );
}
