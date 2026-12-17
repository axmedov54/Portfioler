import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLang, type Lang } from "@/i18n/config";
import { site } from "@/content/site";
import { visibleSkillGroups } from "@/content/skills";
import { siteUrl } from "@/lib/site-url";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Journey } from "@/components/sections/journey";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: { canonical: `/${lang}`, languages: { en: "/en", uz: "/uz", "x-default": "/en" } } };
}

function structuredData(lang: Lang) {
  const sameAs = [site.github, site.telegram, site.linkedin].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Python Backend Developer",
    url: `${siteUrl}/${lang}`,
    address: { "@type": "PostalAddress", addressRegion: "Khorezm", addressCountry: "UZ" },
    knowsAbout: visibleSkillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
    ...(sameAs.length > 0 && { sameAs }),
  };
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang)).replace(/</g, "\\u003c") }} />
      <Hero dict={dict} />
      <About dict={dict} />
      <Skills dict={dict} lang={lang} />
      <Projects dict={dict} lang={lang} />
      <Services dict={dict} lang={lang} />
      <Journey dict={dict} lang={lang} />
      <Contact dict={dict} />
    </>
  );
}
