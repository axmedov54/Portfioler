import type { Dictionary } from "@/i18n";
import type { Lang } from "@/i18n/config";
import { site } from "@/content/site";

export function Footer({ dict, lang }: { dict: Dictionary; lang: Lang }) {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-3 py-10 text-muted sm:flex-row sm:items-center sm:justify-between">
        <p><span className="font-medium text-ink">{site.name}</span>, {site.location[lang]}</p>
        <p>{dict.footer.built}</p>
        <a href="#home" className="font-medium text-ink underline-offset-4 hover:underline">{dict.footer.top}</a>
      </div>
    </footer>
  );
}
