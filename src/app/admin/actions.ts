"use server";

import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Project } from "@/content/projects";
import { removeImage, saveImage } from "@/lib/images";
import { parseProject, type ProjectErrors } from "@/lib/project-input";
import { changeProjects, getAllProjects } from "@/lib/projects-store";
import { isRateLimited } from "@/lib/rate-limit";
import { endSession, isPassword, requireAdmin, startSession } from "@/lib/session";
import { canSave } from "@/lib/storage";

export type LoginState = { error?: string };
export type SaveState = { error?: string; fields?: ProjectErrors };

const SAVE_FAILED = "Saqlab boʻlmadi. Internetni tekshirib, qayta urinib koʻring.";
const NO_STORAGE = "Ombor ulanmagan. Vercelda Storage boʻlimidan Blob qoʻshing.";

export async function login(_state: LoginState, form: FormData): Promise<LoginState> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(`login:${ip}`)) return { error: "Juda koʻp urinish boʻldi. 10 daqiqadan keyin qayta kiring." };
  if (!isPassword(String(form.get("password") ?? ""))) return { error: "Parol notoʻgʻri." };
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin");
}

export async function saveProject(slug: string | null, _state: SaveState, form: FormData): Promise<SaveState> {
  await requireAdmin();
  if (!canSave) return { error: NO_STORAGE };

  const { values, errors } = parseProject(form);
  if (Object.keys(errors).length > 0) return { error: "Belgilangan maydonlarni tekshiring.", fields: errors };

  const existing = slug ? (await getAllProjects()).find((project) => project.slug === slug) : undefined;
  if (slug && !existing) return { error: "Bu loyiha topilmadi. U oʻchirilgan boʻlishi mumkin." };

  let image = form.get("removeImage") === "on" ? null : (existing?.image ?? null);
  let uploaded: string | null = null;
  try {
    const file = form.get("image");
    if (file instanceof File && file.size > 0) {
      const result = await saveImage(file);
      if ("error" in result) {
        const message = result.error === "size" ? "Rasm juda katta (3,5 MB gacha)." : "Faqat JPG, PNG yoki WebP rasm yuklang.";
        return { error: "Rasmni tekshiring.", fields: { image: message } };
      }
      image = uploaded = result.url;
    }
    const project: Project = { ...values, slug: slug ?? randomUUID(), image };
    await changeProjects((projects) =>
      slug ? projects.map((item) => (item.slug === slug ? project : item)) : [project, ...projects],
    );
  } catch (error) {
    console.error("Saving a project failed:", error instanceof Error ? error.message : error);
    await removeImage(uploaded);
    return { error: SAVE_FAILED };
  }

  if (existing && existing.image !== image) await removeImage(existing.image);
  redirect(`/admin?done=${slug ? "saved" : "added"}`);
}

export async function deleteProject(slug: string) {
  await requireAdmin();
  if (!canSave) redirect("/admin?done=failed");
  let image: string | null = null;
  try {
    await changeProjects((projects) => {
      image = projects.find((project) => project.slug === slug)?.image ?? null;
      return projects.filter((project) => project.slug !== slug);
    });
  } catch (error) {
    console.error("Deleting a project failed:", error instanceof Error ? error.message : error);
    redirect("/admin?done=failed");
  }
  await removeImage(image);
  redirect("/admin?done=deleted");
}

export async function moveProject(slug: string, step: -1 | 1) {
  await requireAdmin();
  if (!canSave) redirect("/admin?done=failed");
  try {
    await changeProjects((projects) => {
      const from = projects.findIndex((project) => project.slug === slug);
      const to = from + (step === 1 ? 1 : -1);
      if (from < 0 || to < 0 || to >= projects.length) return projects;
      const next = [...projects];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });
  } catch (error) {
    console.error("Moving a project failed:", error instanceof Error ? error.message : error);
    redirect("/admin?done=failed");
  }
  redirect("/admin");
}
