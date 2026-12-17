import { NextResponse, type NextRequest } from "next/server";
import { defaultLang, isLang } from "@/i18n/config";

/** Sends addresses without a language, such as "/", to /en or /uz. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLang(pathname.split("/")[1])) return NextResponse.next();

  const saved = request.cookies.get("lang")?.value;
  const preferred = request.headers.get("accept-language")?.split(",")[0].slice(0, 2).toLowerCase();
  const lang = isLang(saved) ? saved : isLang(preferred) ? preferred : defaultLang;

  const url = request.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|admin(?:/|$)|media/|_next|.*\\..*).*)"],
};
