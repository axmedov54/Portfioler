import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronUp, ExternalLink, LogOut, Pencil, Plus } from "lucide-react";
import { DeleteButton } from "@/components/admin/delete-button";
import { LoginForm } from "@/components/admin/login-form";
import { ProjectPreview } from "@/components/projects/project-preview";
import { buttonClass } from "@/components/ui/button";
import { Star } from "@/components/ui/star";
import { getAllProjects } from "@/lib/projects-store";
import { isAdmin, MIN_PASSWORD, passwordReady } from "@/lib/session";
import { canSave } from "@/lib/storage";
import { deleteProject, logout, moveProject } from "./actions";

const notices: Record<string, string> = {
  added: "Loyiha qoʻshildi. U saytda birinchi boʻlib turadi.",
  saved: "Oʻzgarishlar saqlandi.",
  deleted: "Loyiha oʻchirildi.",
  failed: "Saqlab boʻlmadi. Qayta urinib koʻring.",
};

const iconButton = "grid size-10 place-items-center rounded-lg transition-colors hover:bg-blue/18 disabled:opacity-25 disabled:hover:bg-transparent";

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ done?: string }> }) {
  if (!(await isAdmin())) {
    return (
      <div className="mx-auto flex min-h-[80svh] max-w-sm flex-col justify-center">
        <Star className="size-12 text-green" />
        <h1 className="display mt-6 text-4xl">Admin panel</h1>
        {passwordReady ? (
          <LoginForm />
        ) : (
          <p className="mt-4 text-muted">
            Parol hali oʻrnatilmagan. <code className="text-ink">.env.local</code> fayliga <code className="text-ink">ADMIN_PASSWORD</code> qoʻshing (kamida {MIN_PASSWORD} belgi) va serverni qayta ishga tushiring. Vercelda esa uni Settings, Environment Variables boʻlimiga yozing.
          </p>
        )}
      </div>
    );
  }

  const [projects, { done }] = await Promise.all([getAllProjects(), searchParams]);
  const notice = done && Object.hasOwn(notices, done) ? notices[done] : null;

  return (
    <>
      <header className="flex flex-wrap items-center gap-3">
        <h1 className="display mr-auto text-4xl">Loyihalar</h1>
        <a href="/uz#projects" target="_blank" className={buttonClass({ variant: "quiet", size: "sm" })}><ExternalLink className="size-4" aria-hidden="true" />Saytni ochish</a>
        <form action={logout}>
          <button className={buttonClass({ variant: "quiet", size: "sm" })}><LogOut className="size-4" aria-hidden="true" />Chiqish</button>
        </form>
      </header>

      {!canSave && (
        <p role="alert" className="mt-6 rounded-xl border border-danger p-4 text-danger">
          Ombor ulanmagan, shuning uchun hozir hech narsa saqlanmaydi. Vercelda loyihangizning Storage boʻlimidan Blob (Private) yarating, soʻng saytni qayta deploy qiling.
        </p>
      )}
      {notice && <p role="status" className={`mt-6 rounded-xl border p-4 ${done === "failed" ? "border-danger text-danger" : "border-green text-green"}`}>{notice}</p>}

      <Link href="/admin/projects/new" className={`${buttonClass()} mt-8`}><Plus className="size-5" aria-hidden="true" />Loyiha qoʻshish</Link>

      {projects.length === 0 ? (
        <p className="mt-10 text-lg text-muted">Hali loyiha yoʻq. Birinchisini qoʻshing.</p>
      ) : (
        <ol className="mt-8 divide-y divide-line border-y border-line">
          {projects.map((project, i) => {
            const name = project.name.uz;
            const state = [!project.published && "Qoralama, saytda koʻrinmaydi", project.example && "Namuna"].filter(Boolean).join(". ");
            return (
              <li key={project.slug} className="flex flex-wrap items-center gap-x-5 gap-y-3 py-4">
                <div className="relative h-18 w-28 shrink-0 overflow-hidden rounded-lg border border-line" aria-hidden="true">
                  {project.image
                    ? <Image src={project.image} alt="" fill sizes="7rem" className="object-cover object-top" />
                    : <div className="h-72 w-[28rem] origin-top-left scale-25"><ProjectPreview kind={project.preview} lang="uz" /></div>}
                </div>
                <div className="min-w-48 flex-1">
                  <h2 className="text-lg leading-snug font-semibold">{name}</h2>
                  <p className="text-[0.95rem] text-muted">{project.technologies.join(", ")}</p>
                  {state && <p className="text-[0.95rem] text-blue">{state}</p>}
                </div>
                <div className="flex items-center">
                  <form action={moveProject.bind(null, project.slug, -1)}>
                    <button disabled={i === 0} aria-label={`${name}: yuqoriga`} title="Yuqoriga" className={iconButton}><ChevronUp className="size-5" aria-hidden="true" /></button>
                  </form>
                  <form action={moveProject.bind(null, project.slug, 1)}>
                    <button disabled={i === projects.length - 1} aria-label={`${name}: pastga`} title="Pastga" className={iconButton}><ChevronDown className="size-5" aria-hidden="true" /></button>
                  </form>
                  <Link href={`/admin/projects/${project.slug}`} aria-label={`${name}: tahrirlash`} title="Tahrirlash" className={iconButton}><Pencil className="size-4.5" aria-hidden="true" /></Link>
                  <DeleteButton name={name} action={deleteProject.bind(null, project.slug)} />
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}
