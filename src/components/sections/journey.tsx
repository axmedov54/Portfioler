import { Award, BookOpen, Briefcase, GraduationCap, Plus, Radio, Trophy } from "lucide-react";
import type { Dictionary } from "@/i18n";
import type { Lang } from "@/i18n/config";
import { journey, journeyKinds, type JourneyKind } from "@/content/journey";
import { showSetupHints } from "@/lib/social";
import { Section } from "@/components/ui/section";

const icons: Record<JourneyKind, typeof Award> = {
  now: Radio, education: GraduationCap, course: BookOpen, certificate: Award, work: Briefcase, achievement: Trophy,
};

export function Journey({ dict, lang }: { dict: Dictionary; lang: Lang }) {
  const hints = showSetupHints ? journeyKinds.filter((kind) => !journey.some((entry) => entry.kind === kind)) : [];

  return (
    <Section id="journey" title={dict.journey.title} intro={dict.journey.intro}>
      <ol className="relative ml-5 border-l border-line lg:ml-60">
        {journey.map((entry, i) => {
          const Icon = icons[entry.kind];
          return (
            <li key={i} className="relative pb-14 pl-10 last:pb-0 lg:pl-14">
              <span className={`absolute top-0 -left-5 grid size-10 place-items-center rounded-full border bg-bg ${entry.kind === "now" ? "border-green text-green" : "border-line text-blue"}`}>
                <Icon className="size-4.5" aria-hidden="true" />
              </span>
              <p className="font-medium text-muted lg:absolute lg:top-1 lg:-left-60 lg:w-48">
                {entry.period[lang]}
                {entry.kind !== "now" && <span className="block">{dict.journey.kinds[entry.kind]}</span>}
              </p>
              <h3 className="mt-1 text-2xl leading-tight font-semibold tracking-tight lg:mt-0 lg:pt-0.5 lg:text-3xl">{entry.title[lang]}</h3>
              {entry.place && <p className="mt-1.5 text-blue">{entry.place[lang]}</p>}
              {entry.description && <p className="mt-3 max-w-[38rem] text-muted">{entry.description[lang]}</p>}
              {entry.url && (
                <a href={entry.url} target="_blank" rel="noreferrer" aria-label={`${dict.journey.link}: ${entry.title[lang]}`} className="mt-3 inline-block font-medium text-green underline underline-offset-4">{dict.journey.link}</a>
              )}
            </li>
          );
        })}
      </ol>
      {hints.length > 0 && (
        <ul className="mt-12 ml-5 flex flex-wrap gap-2.5 lg:ml-60 lg:pl-14">
          {hints.map((kind) => (
            <li key={kind} className="flex items-center gap-2 rounded-lg border border-dashed border-line px-3 py-2 text-[0.95rem] text-muted">
              <Plus className="size-4" aria-hidden="true" />
              {dict.setup.add} {dict.journey.kinds[kind]} {dict.setup.in} src/content/journey.ts
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
