import type { Dictionary } from "@/i18n";
import { socialLinks } from "@/lib/social";
import { SocialIcon } from "@/components/ui/social-icons";
import { ContactForm } from "./contact-form";

export function Contact({ dict }: { dict: Dictionary }) {
  const names = {
    telegram: dict.contact.openTelegram, github: dict.contact.openGithub,
    email: dict.contact.openEmail, linkedin: dict.contact.openLinkedin,
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-clip py-20 lg:py-32">
      <div className="girih pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--bg),transparent_40%,transparent_70%,var(--bg))]" aria-hidden="true" />
      <div className="shell relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="display section-title max-w-[12ch]">{dict.contact.title}</h2>
          <p className="mt-5 max-w-[30rem] text-lg text-muted">{dict.contact.intro}</p>
          {socialLinks.length > 0 && (
            <>
              <h3 className="mt-10 mb-3 font-medium">{dict.contact.direct}</h3>
              <ul className="max-w-sm divide-y divide-line border-y border-line">
                {socialLinks.map(({ id, href, label }) => (
                  <li key={id}>
                    {href ? (
                      <a href={href} {...(id !== "email" && { target: "_blank", rel: "noreferrer" })} className="flex min-h-14 items-center gap-4 transition-colors hover:text-green">
                        <SocialIcon id={id} />
                        <span className="min-w-0"><span className="block font-medium">{names[id]}</span><span className="block truncate text-[0.95rem] text-muted">{label}</span></span>
                      </a>
                    ) : (
                      <p className="flex min-h-14 items-center gap-4 text-muted">
                        <SocialIcon id={id} />
                        <span className="text-[0.95rem]">{dict.setup.add} {names[id]} {dict.setup.in} src/content/site.ts</span>
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <div className="lg:col-span-7"><ContactForm text={dict.contact} /></div>
      </div>
    </section>
  );
}
