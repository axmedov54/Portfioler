"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { Dictionary } from "@/i18n";
import { languages, type Lang } from "@/i18n/config";
import { site } from "@/content/site";
import { Star } from "@/components/ui/star";
import { restoreTheme, setTheme, useTheme } from "@/components/ui/use-theme";

const sections = ["about", "skills", "projects", "services", "journey", "contact"] as const;

/** The section crossing the middle of the screen. */
function useActiveSection(path: string) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      }),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const id of ["home", ...sections]) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, [path]);
  return active;
}

export function Header({ lang, nav }: { lang: Lang; nav: Dictionary["nav"] }) {
  const path = usePathname();
  const active = useActiveSection(path);
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  useLayoutEffect(restoreTheme, [lang]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 pt-3">
      <div className="shell rounded-2xl border border-line bg-panel-strong shadow-(--shadow) backdrop-blur-xl">
        <div className="flex h-14 items-center gap-2 pr-2 pl-4">
          <Link href={`/${lang}#home`} aria-label={`${site.name}. ${nav.home}`} className="mr-auto flex items-center gap-2.5 font-semibold tracking-tight">
            <Star className="size-6 text-green" />
            <span>{site.firstName}<span className="hidden xl:inline"> {site.name.slice(site.firstName.length + 1)}</span></span>
          </Link>

          <nav aria-label={nav.label} className="hidden lg:block">
            <ul className="flex">
              {sections.map((id) => (
                <li key={id}>
                  <Link href={`/${lang}#${id}`} aria-current={active === id ? "location" : undefined} className={`relative block px-3.5 py-2 text-[0.95rem] transition-colors hover:text-ink ${active === id ? "text-ink" : "text-muted"}`}>
                    {active === id && <motion.span layoutId="nav-pill" transition={{ type: "spring", stiffness: 420, damping: 36 }} className="absolute inset-0 -z-10 rounded-lg bg-blue/18" />}
                    {nav[id]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div role="group" aria-label={nav.language} className="ml-1 flex rounded-lg border border-line p-0.5">
            {languages.map((code) => (
              <Link
                key={code}
                href={path.replace(/^\/[^/]*/, `/${code}`)}
                hrefLang={code}
                scroll={false}
                aria-current={code === lang ? "true" : undefined}
                aria-label={code === "en" ? "English" : "Oʻzbekcha"}
                onClick={() => { document.cookie = `lang=${code};path=/;max-age=31536000;samesite=lax`; }}
                className={`grid h-9 min-w-9 place-items-center rounded-md px-1.5 text-[0.95rem] font-medium transition-colors ${code === lang ? "bg-blue/18 text-ink" : "text-muted hover:text-ink"}`}
              >
                {code === "en" ? "En" : "Uz"}
              </Link>
            ))}
          </div>

          <button type="button" aria-label={theme === "dark" ? nav.toLight : nav.toDark} onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="grid size-10 place-items-center overflow-hidden rounded-lg transition-colors hover:bg-blue/18">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={theme} initial={{ rotate: -70, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 70, opacity: 0 }} transition={{ duration: 0.16 }}>
                {theme === "dark" ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? nav.closeMenu : nav.openMenu} onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-lg lg:hidden">
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav id="mobile-menu" aria-label={nav.label} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: "easeOut" }} className="overflow-hidden lg:hidden">
              <ul className="border-t border-line p-2">
                {sections.map((id) => (
                  <li key={id}>
                    <Link href={`/${lang}#${id}`} onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-3 text-lg font-medium ${active === id ? "bg-blue/18" : ""}`}>{nav[id]}</Link>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
