import type { Dictionary } from "@/i18n";
import type { Lang } from "@/i18n/config";
import { visibleSkillGroups } from "@/content/skills";
import { Section } from "@/components/ui/section";
import { SkillGlyph } from "@/components/ui/icons";

/** Column spans follow how much each group holds. */
const spans: Record<string, string> = {
  programming: "lg:col-span-5", backend: "lg:col-span-7", databases: "lg:col-span-5", tools: "lg:col-span-7",
};

export function Skills({ dict, lang }: { dict: Dictionary; lang: Lang }) {
  return (
    <Section id="skills" title={dict.skills.title} intro={dict.skills.intro}>
      <div className="grid gap-4 lg:grid-cols-12">
        {visibleSkillGroups.map((group) => (
          <section key={group.id} aria-labelledby={`skills-${group.id}`} data-spot className={`glass rounded-3xl p-5 sm:p-7 ${spans[group.id] ?? "lg:col-span-6"}`}>
            <h3 id={`skills-${group.id}`} className="mb-5 text-xl font-semibold">{group.title[lang]}</h3>
            <ul className="grid gap-2.5 sm:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  data-tilt
                  className="group flex items-center gap-4 rounded-xl border border-line bg-bg/40 p-4 transition-[border-color,transform] duration-200 ease-out hover:border-green/60 sm:block"
                >
                  <SkillGlyph icon={skill.icon} className="size-8 shrink-0 text-blue transition duration-300 group-hover:scale-110 group-hover:text-green" />
                  <div className="sm:mt-8">
                    <p className="text-lg font-semibold">{skill.name}</p>
                    <p className="text-[0.95rem] leading-snug text-muted">{skill.note[lang]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}
