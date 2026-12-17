import type { Dictionary } from "@/i18n";
import { site } from "@/content/site";
import { socialLinks } from "@/lib/social";
import { ButtonLink } from "@/components/ui/button";
import { SocialIcon } from "@/components/ui/social-icons";
import { TypingRole } from "@/components/ui/typing-role";
import { HeroStory } from "./hero-story";

export function Hero({ dict }: { dict: Dictionary }) {
  const socials = socialLinks.filter((link) => link.id === "github" || link.id === "telegram");
  const names = { github: dict.contact.openGithub, telegram: dict.contact.openTelegram };

  return (
    <HeroStory story={dict.story}>
      <div className="max-w-[41rem] wide:max-lg:max-w-[54%]">
        {site.available && (
          <p className="mb-5 flex items-center gap-2.5 text-[0.95rem] text-muted lg:mb-7 short:hidden">
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="absolute inset-0 animate-ping rounded-full bg-neon opacity-50" />
              <span className="relative size-2.5 rounded-full bg-neon" />
            </span>
            {dict.hero.status}
          </p>
        )}
        <h1 className="display text-[clamp(2.35rem,min(5.4vw,9.4svh),5rem)] short:text-[1.85rem]">{dict.hero.title}</h1>
        <div className="mt-4 lg:mt-6 short:mt-2"><TypingRole roles={dict.hero.roles} /></div>
        <p className="mt-3 max-w-[34rem] text-muted sm:text-lg lg:mt-4 short:mt-1 short:text-base short:leading-snug">{dict.hero.intro}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-9 short:mt-4">
          <ButtonLink href="#projects">{dict.hero.projects}</ButtonLink>
          <ButtonLink href="#contact" variant="secondary">{dict.hero.contact}</ButtonLink>
          {socials.length > 0 && (
            <ul className="flex gap-2">
              {socials.map(({ id, href }) => {
                const name = names[id as "github" | "telegram"];
                const look = "grid size-11 place-items-center rounded-full border transition";
                return (
                  <li key={id}>
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer" aria-label={name} className={`${look} border-line text-ink hover:border-blue hover:text-blue`}>
                        <SocialIcon id={id} />
                      </a>
                    ) : (
                      <span role="img" aria-label={`${dict.setup.add} ${name}`} title={`${dict.setup.add} ${name} ${dict.setup.in} src/content/site.ts`} className={`${look} border-dashed border-line text-muted`}>
                        <SocialIcon id={id} />
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </HeroStory>
  );
}
