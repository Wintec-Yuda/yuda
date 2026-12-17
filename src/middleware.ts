import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";

const COOKIE = "NEXT_LOCALE";

/** Pilih bahasa: cookie pilihan user → bahasa browser → default. */
function detectLocale(req: NextRequest): Locale {
	const saved = req.cookies.get(COOKIE)?.value;
	if (saved && isLocale(saved)) return saved;

	const header = req.headers.get("accept-language") ?? "";
	const preferred = header
		.split(",")
		.map((part) => part.split(";")[0].trim().toLowerCase().slice(0, 2));
	return preferred.find(isLocale) ?? defaultLocale;
}

export function middleware(req: NextRequest) {
	const { pathname } = req.nextUrl;
	const first = pathname.split("/")[1];
	if (isLocale(first)) return NextResponse.next();

	const url = req.nextUrl.clone();
	url.pathname = `/${detectLocale(req)}${pathname === "/" ? "" : pathname}`;
	return NextResponse.redirect(url);
}

export const config = {
	// Lewati file statis (cv, gambar, favicon) dan aset Next.js.
	matcher: ["/((?!_next|api|.*\\..*).*)"],
};
