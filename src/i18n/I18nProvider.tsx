"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale, Localized } from "./config";
import { getDictionary, type Dictionary } from "./dictionaries";

type I18n = {
	locale: Locale;
	/** Teks UI dari kamus. */
	t: Dictionary;
	/** Ambil versi bahasa aktif dari konten { en, id }. */
	l: (text: Localized) => string;
};

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
	const value: I18n = { locale, t: getDictionary(locale), l: (text) => text[locale] };
	return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
	const ctx = useContext(I18nContext);
	if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
	return ctx;
}
