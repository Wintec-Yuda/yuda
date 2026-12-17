export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = { en: "English", id: "Bahasa Indonesia" };

/** Format tanggal/jam per bahasa. */
export const intlLocale: Record<Locale, string> = { en: "en-GB", id: "id-ID" };

export function isLocale(value: string): value is Locale {
	return (locales as readonly string[]).includes(value);
}

/** Teks konten yang punya versi tiap bahasa. */
export type Localized = Record<Locale, string>;
