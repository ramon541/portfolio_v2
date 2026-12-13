import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { LOCALE_HEADER, localeFromPathname } from "@/config/locale";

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
