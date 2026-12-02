import { NextRequest, NextResponse } from "next/server";
import {
  detectLocale,
  isLocale,
  localeCookie,
  localePreferenceQuery,
  localeRequestHeader,
} from "./lib/i18n";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const firstSegment = pathname.split("/")[1];

  if (isLocale(firstSegment)) {
    if (request.nextUrl.searchParams.get(localePreferenceQuery) === firstSegment) {
      const localizedUrl = request.nextUrl.clone();
      localizedUrl.searchParams.delete(localePreferenceQuery);

      const response = NextResponse.redirect(localizedUrl);
      response.cookies.set(localeCookie, firstSegment, {
        httpOnly: true,
        maxAge: 60 * 60 * 24 * 365,
        path: "/",
        sameSite: "lax",
        secure: request.nextUrl.protocol === "https:",
      });
      return response;
    }

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set(localeRequestHeader, firstSegment);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const savedLocale = request.cookies.get(localeCookie)?.value;
  const locale = isLocale(savedLocale)
    ? savedLocale
    : detectLocale(request.headers.get("accept-language"));
  const localizedUrl = request.nextUrl.clone();
  localizedUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  return NextResponse.redirect(localizedUrl);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|assets/|favicon.ico|icon.svg|.*\\..*).*)",
  ],
};
