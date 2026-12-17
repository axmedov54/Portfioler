import type { Dictionary } from "@/i18n";
import { services } from "@/content/services";
import { visibleSkillGroups } from "@/content/skills";
import { CountUp } from "@/components/ui/count-up";
import { StarDrawing } from "@/components/ui/star-drawing";
import { Section } from "@/components/ui/section";

export function About({ dict }: { dict: Dictionary }) {
  // Counted from the content files, so these numbers are always true.
  const stats = [
    { value: visibleSkillGroups.flatMap((group) => group.skills).length, label: dict.about.stats.technologies },
    { value: visibleSkillGroups.find((group) => group.id === "databases")?.skills.length ?? 0, label: dict.about.stats.databases },
    { value: services.length, label: dict.about.stats.services },
  ];

  return (
    <Section id="about" title={dict.about.title}>
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[clamp(1.25rem,2.1vw,1.7rem)] leading-[1.5]">{dict.about.text}</p>
          <dl className="mt-12 grid gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-row-reverse items-baseline justify-end gap-3 sm:flex-col-reverse sm:items-start sm:gap-1">
                <dt className="text-muted">{stat.label}</dt>
                <dd className="display min-w-12 text-4xl sm:text-5xl"><CountUp value={stat.value} /></dd>
              </div>
            ))}
          </dl>
        </div>
        <aside className="relative lg:col-span-5 lg:pl-8">
          <StarDrawing className="mx-auto w-full max-w-64 lg:mx-0 lg:max-w-72" />
          <h3 className="mt-8 text-xl font-semibold">{dict.about.originTitle}</h3>
          <p className="mt-2 text-muted">{dict.about.origin}</p>
        </aside>
      </div>
    </Section>
  );
}
