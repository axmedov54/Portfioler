"use client";

import { Bot, Braces, Database, MessageSquareText, Plug, Server, Workflow } from "lucide-react";
import type { Dictionary } from "@/i18n";
import type { Lang } from "@/i18n/config";
import { services, type ServiceIcon } from "@/content/services";
import { Section } from "@/components/ui/section";
import { startMessageAbout } from "@/lib/contact-subject";

const icons: Record<ServiceIcon, typeof Server> = { server: Server, bot: Bot, api: Braces, database: Database, plug: Plug, workflow: Workflow };

export function Services({ dict, lang }: { dict: Dictionary; lang: Lang }) {
  return (
    <Section id="services" title={dict.services.title} intro={dict.services.intro}>
      <ul className="grid border-t border-line lg:grid-cols-2 lg:gap-x-12">
        {services.map((service) => {
          const Icon = icons[service.icon];
          const title = service.title[lang];
          return (
            <li key={service.id} className="border-b border-line">
              <a
                href="#contact"
                aria-label={`${dict.services.cta} ${title}`}
                onClick={() => startMessageAbout(title)}
                className="group flex h-full gap-5 py-7 transition-colors sm:gap-6 sm:py-9"
              >
                <Icon className="mt-1 size-7 shrink-0 text-blue transition-colors group-hover:text-green" strokeWidth={1.6} aria-hidden="true" />
                <span className="flex-1 transition-transform duration-300 group-hover:translate-x-1.5">
                  <span className="block text-2xl leading-tight font-semibold tracking-tight">{title}</span>
                  <span className="mt-2 block text-muted">{service.description[lang]}</span>
                </span>
                <MessageSquareText className="mt-1.5 size-5 shrink-0 text-muted transition-colors group-hover:text-green" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
