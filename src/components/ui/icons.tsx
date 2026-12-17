import {
  siDjango, siDocker, siGit, siGithub, siJavascript, siPostgresql, siPython, siSqlite, siTelegram,
} from "simple-icons";
import { Bot, Braces, CodeXml } from "lucide-react";
import type { SkillIcon } from "@/content/skills";

type IconProps = { className?: string };

function BrandPath({ path, className = "size-5" }: { path: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={path} />
    </svg>
  );
}

export const GithubIcon = (props: IconProps) => <BrandPath path={siGithub.path} {...props} />;
export const TelegramIcon = (props: IconProps) => <BrandPath path={siTelegram.path} {...props} />;

export function LinkedinIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const skillPaths: Partial<Record<SkillIcon, string>> = {
  python: siPython.path, javascript: siJavascript.path, django: siDjango.path, postgresql: siPostgresql.path,
  sqlite: siSqlite.path, git: siGit.path, github: siGithub.path, docker: siDocker.path,
};
const skillFallbacks = { aiogram: Bot, rest: Braces, vscode: CodeXml } as const;

export function SkillGlyph({ icon, className = "size-6" }: { icon: SkillIcon; className?: string }) {
  const path = skillPaths[icon];
  if (path) return <BrandPath path={path} className={className} />;
  const Fallback = skillFallbacks[icon as keyof typeof skillFallbacks] ?? CodeXml;
  return <Fallback className={className} aria-hidden="true" />;
}
