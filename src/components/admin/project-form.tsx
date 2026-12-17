"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { ArrowLeft, ImagePlus, LoaderCircle } from "lucide-react";
import type { SaveState } from "@/app/admin/actions";
import { ProjectPreview } from "@/components/projects/project-preview";
import { buttonClass } from "@/components/ui/button";
import type { PreviewKind, Project } from "@/content/projects";
import type { ProjectField } from "@/lib/project-input";
import { shrinkImage } from "./shrink-image";

const previewNames: Record<PreviewKind, string> = {
  star: "Yulduz naqshi", prayer: "Namoz vaqtlari", quran: "Qurʼon", kitchen: "Oshxona buyurtmalari",
  movie: "Kino bot", shop: "Onlayn doʻkon", api: "API kodi",
};

type Props = {
  title: string;
  project?: Project;
  action: (state: SaveState, form: FormData) => Promise<SaveState>;
};

export function ProjectForm({ title, project, action }: Props) {
  const [state, dispatch, pending] = useActionState(action, {});
  const [preview, setPreview] = useState<PreviewKind>(project?.preview ?? "star");
  const [picture, setPicture] = useState<{ file: File; url: string } | null>(null);
  const [removed, setRemoved] = useState(false);
  const [pictureError, setPictureError] = useState("");
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => () => { if (picture) URL.revokeObjectURL(picture.url); }, [picture]);
  useEffect(() => {
    if (state.fields) form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [state]);

  const shown = picture?.url ?? (removed ? null : project?.image);
  // English repeats the Uzbek text when it was left empty, so show it as empty again.
  const english = (value?: { uz: string; en: string }) => (value && value.en !== value.uz ? value.en : "");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    // Sent by hand, because a form action would clear every field when there is an error.
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    data.delete("image");
    if (picture) data.set("image", picture.file);
    else if (removed) data.set("removeImage", "on");
    startTransition(() => dispatch(data));
  }

  async function choose(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const small = await shrinkImage(file);
    setPictureError(small ? "" : "Bu faylni rasm sifatida ochib boʻlmadi. JPG, PNG yoki WebP tanlang.");
    if (small) setPicture({ file: small, url: URL.createObjectURL(small) });
  }

  function field(name: ProjectField, label: string, options: { value?: string; hint?: string; rows?: number; placeholder?: string; optional?: boolean; inputMode?: "url" } = {}) {
    const error = state.fields?.[name];
    const shared = {
      id: name, name, defaultValue: options.value, placeholder: options.placeholder, className: "field",
      "aria-invalid": Boolean(error), "aria-describedby": error || options.hint ? `${name}-note` : undefined,
    };
    return (
      <div>
        <label htmlFor={name} className="mb-2 block font-medium">{label}{options.optional && <span className="font-normal text-muted"> (ixtiyoriy)</span>}</label>
        {options.rows ? <textarea {...shared} rows={options.rows} className="field resize-y" /> : <input {...shared} inputMode={options.inputMode} autoComplete="off" />}
        {(error || options.hint) && <p id={`${name}-note`} className={`mt-1.5 text-[0.95rem] ${error ? "text-danger" : "text-muted"}`}>{error ?? options.hint}</p>}
      </div>
    );
  }

  const imageError = pictureError || state.fields?.image;

  return (
    <>
      <Link href="/admin" className="inline-flex items-center gap-2 text-muted hover:text-ink"><ArrowLeft className="size-4" aria-hidden="true" />Loyihalar</Link>
      <h1 className="display mt-4 text-4xl">{title}</h1>

      <form ref={form} onSubmit={submit} noValidate className="mt-10 grid gap-8">
        <div className="grid gap-5 sm:grid-cols-2">
          {field("nameUz", "Nomi, oʻzbekcha", { value: project?.name.uz })}
          {field("nameEn", "Nomi, inglizcha", { value: english(project?.name), optional: true })}
          {field("descriptionUz", "Tavsif, oʻzbekcha", { value: project?.description.uz, rows: 5, hint: "Loyiha nima qiladi va kimga kerak, 1–3 gap." })}
          {field("descriptionEn", "Tavsif, inglizcha", { value: english(project?.description), rows: 5, optional: true, hint: "Boʻsh qolsa, inglizcha sahifada oʻzbekcha matn chiqadi." })}
        </div>

        {field("technologies", "Texnologiyalar", { value: project?.technologies.join(", "), placeholder: "Python, Django, PostgreSQL", hint: "Vergul bilan ajrating." })}

        <div className="grid gap-5 sm:grid-cols-2">
          {field("repoUrl", "GitHub havolasi", { value: project?.repoUrl ?? "", placeholder: "https://github.com/...", optional: true, inputMode: "url" })}
          {field("demoUrl", "Jonli demo havolasi", { value: project?.demoUrl ?? "", placeholder: "https://...", optional: true, inputMode: "url" })}
        </div>

        <fieldset>
          <legend className="mb-2 font-medium">Rasm</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="relative h-56 overflow-hidden rounded-2xl border border-line">
              {shown
                // eslint-disable-next-line @next/next/no-img-element -- may be a local file that is not uploaded yet
                ? <img src={shown} alt="Tanlangan rasm" className="size-full object-cover object-top" />
                : <div aria-hidden="true" className="h-full"><ProjectPreview kind={preview} lang="uz" /></div>}
            </div>
            <div>
              <label className={`${buttonClass({ variant: "quiet" })} cursor-pointer focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-green`}>
                <ImagePlus className="size-5" aria-hidden="true" />{shown ? "Boshqa rasm tanlash" : "Rasm tanlash"}
                <input type="file" name="image" accept="image/jpeg,image/png,image/webp" onChange={choose} className="sr-only" aria-describedby="image-note" />
              </label>
              {shown && <button type="button" onClick={() => { setPicture(null); setRemoved(true); }} className="ml-2 min-h-11 px-3 text-danger">Olib tashlash</button>}
              <p id="image-note" role={imageError ? "alert" : undefined} className={`mt-3 text-[0.95rem] ${imageError ? "text-danger" : "text-muted"}`}>{imageError || "Loyihaning skrinshoti, yotiq shaklda boʻlgani yaxshi. Rasm avtomatik kichraytiriladi."}</p>
              {!shown && (
                <div className="mt-4">
                  <label htmlFor="preview" className="mb-2 block font-medium">Rasm boʻlmasa, shu chizma chiqadi</label>
                  <select id="preview" value={preview} onChange={(event) => setPreview(event.target.value as PreviewKind)} className="field">
                    {Object.entries(previewNames).map(([kind, name]) => <option key={kind} value={kind}>{name}</option>)}
                  </select>
                </div>
              )}
              <input type="hidden" name="preview" value={preview} />
            </div>
          </div>
        </fieldset>

        <div className="grid gap-3">
          <label className="flex items-start gap-3"><input type="checkbox" name="published" defaultChecked={project?.published ?? true} className="mt-1.5 size-4.5 accent-neon" /><span>Saytda koʻrsatish<span className="block text-[0.95rem] text-muted">Belgini olsangiz, loyiha qoralama boʻlib faqat shu yerda turadi.</span></span></label>
          <label className="flex items-start gap-3"><input type="checkbox" name="example" defaultChecked={project?.example ?? false} className="mt-1.5 size-4.5 accent-neon" /><span>“Namuna” deb belgilash<span className="block text-[0.95rem] text-muted">Haqiqiy loyihangiz boʻlsa, belgini olib tashlang.</span></span></label>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
          <button disabled={pending} className={`${buttonClass()} disabled:opacity-70`}>{pending && <LoaderCircle className="size-4.5 animate-spin" aria-hidden="true" />}{pending ? "Saqlanmoqda" : "Saqlash"}</button>
          <Link href="/admin" className={buttonClass({ variant: "quiet" })}>Bekor qilish</Link>
          <p role="alert" className="text-danger">{state.error}</p>
        </div>
      </form>
    </>
  );
}
