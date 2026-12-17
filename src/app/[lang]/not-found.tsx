"use client";

import { useParams } from "next/navigation";
import { getDictionary } from "@/i18n";
import { defaultLang, isLang } from "@/i18n/config";
import { ButtonLink } from "@/components/ui/button";
import { Star } from "@/components/ui/star";

export default function NotFound() {
  const params = useParams<{ lang?: string }>();
  const lang = isLang(params?.lang) ? params.lang : defaultLang;
  const { notFound: text } = getDictionary(lang);

  return (
    <section className="relative grid min-h-svh place-items-center overflow-clip pt-24 pb-16">
      <div className="girih pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,transparent,var(--bg)_70%)]" aria-hidden="true" />
      <div className="shell relative text-center">
        <p className="display flex items-center justify-center text-[clamp(6rem,24vw,17rem)] leading-none" aria-label="404">
          <span aria-hidden="true">4</span>
          <Star className="mx-[0.04em] size-[0.8em] text-green" />
          <span aria-hidden="true">4</span>
        </p>
        <h1 className="mt-8 text-3xl font-semibold tracking-tight sm:text-4xl">{text.title}</h1>
        <p className="mt-3 text-lg text-muted">{text.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={`/${lang}`}>{text.home}</ButtonLink>
          <ButtonLink href={`/${lang}#projects`} variant="secondary">{text.projects}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
