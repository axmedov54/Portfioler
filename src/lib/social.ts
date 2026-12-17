import { site } from "@/content/site";

export type SocialId = "telegram" | "github" | "email" | "linkedin";
export type SocialLink = { id: SocialId; href: string | null; label: string };

const handle = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const all: SocialLink[] = [
  { id: "telegram", href: site.telegram || null, label: handle(site.telegram) },
  { id: "github", href: site.github || null, label: handle(site.github) },
  { id: "email", href: site.email ? `mailto:${site.email}` : null, label: site.email },
  { id: "linkedin", href: site.linkedin || null, label: handle(site.linkedin) },
];

/** Hints about unfinished content are only for you, never for visitors. */
export const showSetupHints = process.env.NODE_ENV === "development";

export const socialLinks = all.filter((link) => link.href || showSetupHints);
