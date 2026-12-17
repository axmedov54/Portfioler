"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function TypingRole({ roles }: { roles: string[] }) {
  const reduced = useReducedMotion();
  const [{ role, length, deleting }, setState] = useState({ role: 0, length: roles[0].length, deleting: false });

  useEffect(() => {
    if (reduced) return;
    const full = roles[role].length;
    const pause = !deleting && length === full ? 2200 : deleting ? 32 : 70;
    const timer = setTimeout(() => {
      setState((s) => {
        if (!s.deleting) return s.length < roles[s.role].length ? { ...s, length: s.length + 1 } : { ...s, deleting: true };
        return s.length > 0 ? { ...s, length: s.length - 1 } : { role: (s.role + 1) % roles.length, length: 0, deleting: false };
      });
    }, pause);
    return () => clearTimeout(timer);
  }, [roles, role, length, deleting, reduced]);

  return (
    <p className="text-xl font-medium text-green sm:text-2xl">
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true">
        {reduced ? roles[0] : roles[role].slice(0, length)}
        {!reduced && <span className="caret ml-0.5 inline-block h-[1em] w-[3px] translate-y-[0.14em] rounded-full bg-current" />}
      </span>
    </p>
  );
}
