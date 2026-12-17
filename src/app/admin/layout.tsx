import type { Metadata, Viewport } from "next";
import { ThemeScript } from "@/components/layout/theme-script";
import { fontClass } from "../fonts";
import "../globals.css";

export const metadata: Metadata = { title: "Admin panel", robots: { index: false, follow: false } };
export const viewport: Viewport = { themeColor: "#080b12" };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={fontClass} suppressHydrationWarning>
      <head><ThemeScript /></head>
      <body><main className="mx-auto min-h-svh w-[min(100%-2.5rem,60rem)] py-8 sm:py-12">{children}</main></body>
    </html>
  );
}
