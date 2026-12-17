import { previewKinds, type PreviewKind, type Project } from "@/content/projects";

export type ProjectField = "nameUz" | "nameEn" | "descriptionUz" | "descriptionEn" | "technologies" | "repoUrl" | "demoUrl" | "image";
export type ProjectErrors = Partial<Record<ProjectField, string>>;
type Values = Omit<Project, "slug" | "image">;

/** Accepts "github.com/me/app" too. Anything but a normal web address is refused. */
function parseUrl(raw: string): string | null | undefined {
  if (!raw) return null;
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(raw) ? raw : `https://${raw}`);
    return /^https?:$/.test(url.protocol) && url.hostname.includes(".") ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function parseProject(form: FormData): { values: Values; errors: ProjectErrors } {
  const text = (name: string) => {
    const value = form.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  const errors: ProjectErrors = {};

  const nameUz = text("nameUz");
  const nameEn = text("nameEn") || nameUz;
  const descriptionUz = text("descriptionUz");
  const descriptionEn = text("descriptionEn") || descriptionUz;
  if (nameUz.length < 2 || nameUz.length > 80) errors.nameUz = "Nomini kiriting (2–80 belgi).";
  if (nameEn.length > 80) errors.nameEn = "Koʻpi bilan 80 belgi.";
  if (descriptionUz.length < 10 || descriptionUz.length > 600) errors.descriptionUz = "Tavsif yozing (10–600 belgi).";
  if (descriptionEn.length > 600) errors.descriptionEn = "Koʻpi bilan 600 belgi.";

  const technologies = [...new Set(text("technologies").split(",").map((item) => item.trim()).filter(Boolean))];
  if (technologies.length === 0) errors.technologies = "Kamida bitta texnologiya yozing.";
  else if (technologies.length > 12 || technologies.some((item) => item.length > 30)) errors.technologies = "Koʻpi bilan 12 ta, har biri 30 belgigacha.";

  const repoUrl = parseUrl(text("repoUrl"));
  const demoUrl = parseUrl(text("demoUrl"));
  if (repoUrl === undefined) errors.repoUrl = "Toʻgʻri havola kiriting, masalan https://github.com/ism/loyiha.";
  if (demoUrl === undefined) errors.demoUrl = "Toʻgʻri havola kiriting, masalan https://loyiha.uz.";

  const preview = text("preview") as PreviewKind;
  return {
    errors,
    values: {
      name: { uz: nameUz, en: nameEn },
      description: { uz: descriptionUz, en: descriptionEn },
      technologies,
      repoUrl: repoUrl ?? null,
      demoUrl: demoUrl ?? null,
      preview: previewKinds.includes(preview) ? preview : "star",
      example: form.get("example") === "on",
      published: form.get("published") === "on",
    },
  };
}
