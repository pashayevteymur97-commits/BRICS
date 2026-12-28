import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { getProject } from "@/data/projects";
import { SESSION_COOKIE, verifySession } from "@/lib/admin-auth";

/** Picks the visitor's best language from the Accept-Language header. */
function preferredLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { lang } of ranked) {
    if ((locales as readonly string[]).includes(lang)) return lang as Locale;
  }
  return defaultLocale;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  // Private admin panel: everything except the login page needs a valid session.
  if (first === "admin") {
    if (pathname === "/admin/login") return NextResponse.next();
    if (await verifySession(request.cookies.get(SESSION_COOKIE)?.value)) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  if ((locales as readonly string[]).includes(first)) {
    // Links to projects that are not on the site (any more) lead to the project list.
    const slug = pathname.match(/^\/[^/]+\/portfolio\/([^/]+)\/?$/)?.[1];
    if (!slug || getProject(slug)) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = `/${first}/portfolio`;
    return NextResponse.redirect(url);
  }

  // No language in the URL: redirect, e.g. /portfolio -> /az/portfolio
  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next.js internals, the API, and files with an extension (images, robots.txt, sitemap.xml…).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
