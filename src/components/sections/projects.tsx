import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Dictionary } from "@/i18n";
import type { Lang } from "@/i18n/config";
import type { Project } from "@/content/projects";
import { getPublishedProjects } from "@/lib/projects-store";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { ProjectPreview } from "@/components/projects/project-preview";

const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

function ProjectAction({ href, label, missing, projectName, children }: { href: string | null; label: string; missing: string; projectName: string; children: React.ReactNode }) {
  if (href) {
    return (
      <ButtonLink href={href} target="_blank" rel="noreferrer" variant="quiet" size="sm" aria-label={`${label}: ${projectName}`}>
        {children}{label}
      </ButtonLink>
    );
  }
  return (
    <button type="button" disabled title={missing} aria-label={`${label}: ${missing}`} className={`${buttonClass({ variant: "quiet", size: "sm" })} pointer-events-none border-dashed text-muted!`}>
      {children}{label}
    </button>
  );
}

function ProjectCard({ project, dict, lang, className }: { project: Project; dict: Dictionary; lang: Lang; className: string }) {
  const name = project.name[lang];
  const missing = [!project.repoUrl && dict.projects.noRepo, !project.demoUrl && dict.projects.noDemo].filter(Boolean);

  return (
    <article data-spot className={`glass group flex flex-col rounded-3xl p-3 transition-colors duration-300 hover:border-blue/50 ${className}`}>
      <div className="settle relative h-72 overflow-hidden rounded-2xl border border-line bg-bg sm:h-84">
        {project.image ? (
          <Image src={project.image} alt={`${dict.projects.screenshotAlt} ${name}`} fill sizes="(min-width: 64rem) 46rem, 100vw" className="object-cover object-top" />
        ) : (
          <div role="img" aria-label={`${dict.projects.previewAlt} ${name}`} className="absolute inset-0">
            <div aria-hidden="true" className="h-full transition-transform duration-500 ease-out group-hover:scale-[1.025]">
              <ProjectPreview kind={project.preview} lang={lang} />
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 pt-6 sm:p-5 sm:pt-7">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-2xl leading-tight font-semibold tracking-tight">{name}</h3>
          {project.example && <p className="text-[0.95rem] text-muted">{dict.projects.example}</p>}
        </div>
        <p className="mt-3 max-w-[38rem] text-muted">{project.description[lang]}</p>
        <ul aria-label={dict.projects.tech} className="mt-5 mb-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li key={tech} className="rounded-md bg-blue/12 px-2.5 py-1 text-[0.95rem] text-blue">{tech}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-2.5">
          <ProjectAction href={project.repoUrl} label={dict.projects.repo} missing={dict.projects.noRepo} projectName={name}><GithubIcon className="size-4" /></ProjectAction>
          <ProjectAction href={project.demoUrl} label={dict.projects.demo} missing={dict.projects.noDemo} projectName={name}><ExternalLink className="size-4" aria-hidden="true" /></ProjectAction>
        </div>
        {missing.length > 0 && <p className="mt-3 text-[0.95rem] text-muted">{missing.join(". ")}.</p>}
      </div>
    </article>
  );
}

export async function Projects({ dict, lang }: { dict: Dictionary; lang: Lang }) {
  const projects = await getPublishedProjects();
  const last = projects.length - 1;

  return (
    <Section id="projects" title={dict.projects.title} intro={dict.projects.intro}>
      {projects.length === 0 && <p className="text-lg text-muted">{dict.projects.empty}</p>}
      <div className="grid gap-5 lg:grid-cols-12">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} dict={dict} lang={lang} className={i === last && i % 2 === 0 ? "lg:col-span-12" : spans[i % spans.length]} />
        ))}
      </div>
    </Section>
  );
}
