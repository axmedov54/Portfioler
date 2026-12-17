"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";
import { buttonClass } from "@/components/ui/button";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="mt-8">
      <label htmlFor="password" className="mb-2 block font-medium">Parol</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required autoFocus className="field" aria-invalid={Boolean(state.error)} aria-describedby="login-error" />
      <p id="login-error" role="alert" className="mt-2 min-h-6 text-[0.95rem] text-danger">{state.error}</p>
      <button disabled={pending} className={`${buttonClass()} mt-3 w-full disabled:opacity-70`}>{pending ? "Tekshirilmoqda" : "Kirish"}</button>
    </form>
  );
}
