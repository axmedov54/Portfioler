"use client";

import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be blocked. The theme still applies to this visit.
  }
}

/** Changing language replaces the <html> element's attributes, so the saved theme is put back. */
export function restoreTheme() {
  try {
    if (localStorage.getItem("theme") === "light") document.documentElement.dataset.theme = "light";
  } catch {
    // No storage, nothing to restore.
  }
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "dark");
}
