import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { LOCALE_HEADER, localeFromPathname } from "@/config/locale";
import { isProjectId } from "@/features/portfolio/project-ids";

function isKnownProjectSlug(slug: string): boolean {
  try {
    return isProjectId(decodeURIComponent(slug));
  } catch {
    return false;
  }
}

/**
 * Forwards path locale as a request header so SSR `not-found` can localize
 * without Client `useParams` (DEC-V2-010).
 */
export function proxy(request: NextRequest) {
  const actionId = request.headers.get("next-action");
  if (request.method === "POST" && actionId && /^.{1,9}$/.test(actionId)) {
    return new Response("Bad Request", { status: 400 });
  }

  const locale = localeFromPathname(request.nextUrl.pathname);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(LOCALE_HEADER, locale);

  // Resolve missing projects before the case page starts streaming its shell.
  const projectRoute = /^\/[^/]+\/projects\/([^/]+)\/?$/.exec(request.nextUrl.pathname);
  if (projectRoute && !isKnownProjectSlug(projectRoute[1])) {
    return NextResponse.rewrite(new URL("/_not-found", request.url), {
      status: 404,
      request: { headers: requestHeaders },
    });
  }

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon[^/]*$|.*\\..*).*)",
    {
      source: "/:path*",
      has: [{ type: "header", key: "next-action", value: ".{1,9}" }],
    },
  ],
};
