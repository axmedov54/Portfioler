"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Trash2 } from "lucide-react";

function Confirm() {
  const { pending } = useFormStatus();
  return <button autoFocus disabled={pending} className="min-h-10 rounded-lg bg-danger px-3 font-semibold text-bg disabled:opacity-60">{pending ? "Oʻchirilmoqda" : "Oʻchirish"}</button>;
}

/** Deleting cannot be undone, so it takes a second press. */
export function DeleteButton({ name, action }: { name: string; action: () => Promise<void> }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" aria-label={`${name}: oʻchirish`} title="Oʻchirish" onClick={() => setAsking(true)} className="grid size-10 place-items-center rounded-lg text-danger transition-colors hover:bg-danger/15">
        <Trash2 className="size-4.5" aria-hidden="true" />
      </button>
    );
  }
  return (
    <form action={action} className="ml-1 flex gap-1" aria-label={`${name}: oʻchirishni tasdiqlash`}>
      <Confirm />
      <button type="button" onClick={() => setAsking(false)} className="min-h-10 rounded-lg px-3 text-muted hover:text-ink">Bekor qilish</button>
    </form>
  );
}
