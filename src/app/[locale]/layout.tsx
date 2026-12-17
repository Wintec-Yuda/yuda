import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { I18nProvider } from "@/i18n/I18nProvider";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

type Props = { params: Promise<{ locale: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params;
	if (!isLocale(locale)) return {};
	const t = getDictionary(locale);
	return {
		title: t.meta.title,
		description: t.meta.description,
		alternates: {
			canonical: `/${locale}`,
			languages: { en: "/en", id: "/id", "x-default": "/en" },
		},
		openGraph: {
			title: t.meta.title,
			description: t.meta.ogDescription,
			type: "website",
			locale: locale === "id" ? "id_ID" : "en_US",
		},
	};
}

export const viewport: Viewport = {
	themeColor: "#07090b",
};

export default async function RootLayout({ children, params }: Props & { children: React.ReactNode }) {
	const { locale } = await params;
	if (!isLocale(locale)) notFound();

	return (
		<html lang={locale}>
			<body className={`${geistSans.variable} ${geistMono.variable}`}>
				<I18nProvider locale={locale}>
					<SmoothScroll />
					{children}
				</I18nProvider>
			</body>
		</html>
	);
}
