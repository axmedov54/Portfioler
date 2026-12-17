"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, LoaderCircle, Send, TriangleAlert } from "lucide-react";
import type { Dictionary } from "@/i18n";
import { parseContact, type ContactErrorCode, type ContactField, type ContactResponse } from "@/lib/contact";
import { onMessageAbout } from "@/lib/contact-subject";
import { buttonClass } from "@/components/ui/button";

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; code: ContactErrorCode | "network" };

export function ContactForm({ text }: { text: Dictionary["contact"] }) {
  const form = useRef<HTMLFormElement>(null);
  const success = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [invalid, setInvalid] = useState<ContactField[]>([]);
  const sent = status.state === "sent";

  useEffect(() => onMessageAbout((subject) => {
    setStatus((current) => (current.state === "sent" ? { state: "idle" } : current));
    // Wait for the form in case the success message was showing.
    requestAnimationFrame(() => {
      const field = form.current?.elements.namedItem("subject");
      if (field instanceof HTMLInputElement) field.value = subject;
      setInvalid((fields) => fields.filter((name) => name !== "subject"));
    });
  }), []);

  useEffect(() => {
    if (sent) success.current?.focus();
  }, [sent]);

  function flag(fields: ContactField[]) {
    setInvalid(fields);
    const first = form.current?.elements.namedItem(fields[0]);
    if (first instanceof HTMLElement) first.focus();
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.state === "sending") return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const check = parseContact(values);
    if (check.invalid.length > 0) {
      setStatus({ state: "error", code: "validation" });
      flag(check.invalid);
      return;
    }

    setInvalid([]);
    setStatus({ state: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...check.data, website: values.website }),
      });
      const result = (await response.json()) as ContactResponse;
      if (result.ok) return setStatus({ state: "sent" });
      setStatus({ state: "error", code: result.error });
      if (result.fields?.length) flag(result.fields);
    } catch {
      setStatus({ state: "error", code: "network" });
    }
  }

  function field(name: ContactField, label: string, placeholder: string, props: { type?: string; autoComplete?: string; maxLength: number; rows?: number }) {
    const bad = invalid.includes(name);
    const shared = {
      id: `contact-${name}`, name, placeholder, required: true, className: "field",
      "aria-invalid": bad, "aria-describedby": bad ? `contact-${name}-error` : undefined,
      onChange: () => bad && setInvalid((fields) => fields.filter((item) => item !== name)),
    };
    return (
      <div className={name === "name" || name === "email" ? "" : "sm:col-span-2"}>
        <label htmlFor={shared.id} className="mb-2 block font-medium">{label}</label>
        {props.rows ? <textarea {...shared} {...props} className="field resize-y" /> : <input {...shared} type={props.type} autoComplete={props.autoComplete} maxLength={props.maxLength} />}
        {bad && <p id={`contact-${name}-error`} className="mt-1.5 text-[0.95rem] text-danger">{text.errors[name]}</p>}
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-5 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div key="sent" ref={success} tabIndex={-1} role="status" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex min-h-96 flex-col items-start justify-center outline-none">
            <CircleCheck className="size-12 text-green" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-5 text-3xl font-semibold tracking-tight">{text.sent}</h3>
            <p className="mt-2 max-w-md text-muted">{text.sentText}</p>
            <button type="button" onClick={() => setStatus({ state: "idle" })} className={`${buttonClass({ variant: "quiet" })} mt-7`}>{text.another}</button>
          </motion.div>
        ) : (
          <motion.form key="form" ref={form} onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-5 sm:grid-cols-2">
            {field("name", text.name, text.namePlaceholder, { type: "text", autoComplete: "name", maxLength: 100 })}
            {field("email", text.email, text.emailPlaceholder, { type: "email", autoComplete: "email", maxLength: 254 })}
            {field("subject", text.subject, text.subjectPlaceholder, { type: "text", maxLength: 150 })}
            {field("message", text.message, text.messagePlaceholder, { rows: 6, maxLength: 5000 })}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" disabled={status.state === "sending"} className={`${buttonClass()} w-full disabled:opacity-70 sm:w-auto`}>
                {status.state === "sending" ? <LoaderCircle className="size-4.5 animate-spin" aria-hidden="true" /> : <Send className="size-4.5" aria-hidden="true" />}
                {status.state === "sending" ? text.sending : text.send}
              </button>
              <div role="alert">
                {status.state === "error" && (
                  <p className="mt-4 flex items-start gap-2 text-danger">
                    <TriangleAlert className="mt-1 size-4 shrink-0" aria-hidden="true" />{text.errors[status.code]}
                  </p>
                )}
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
