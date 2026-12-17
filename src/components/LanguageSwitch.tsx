"use client";

import { motion } from "framer-motion";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";

/** Tombol EN / ID. Pindah bahasa tetap di section yang sedang dilihat. */
export default function LanguageSwitch({ section }: { section: string }) {
	const { locale, t } = useI18n();

	const go = (next: Locale) => {
		if (next === locale) return;
		document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; samesite=lax`;
		const hash = section && section !== "home" ? `#${section}` : "";
		window.location.assign(`/${next}${hash}`);
	};

	return (
		<div role="group" aria-label={t.nav.switchLanguage} className="flex items-center rounded-full border border-line bg-white/[0.03] p-0.5">
			{locales.map((code) => {
				const isActive = code === locale;
				return (
					<button
						key={code}
						type="button"
						onClick={() => go(code)}
						aria-pressed={isActive}
						title={localeNames[code]}
						lang={code}
						className={`relative rounded-full px-2.5 py-1 font-mono text-[11px] uppercase transition-colors ${
							isActive ? "text-bg" : "text-muted hover:text-fg"
						}`}
					>
						{isActive && (
							<motion.span
								layoutId="lang-pill"
								className="absolute inset-0 -z-10 rounded-full bg-fg"
								transition={{ type: "spring", stiffness: 420, damping: 34 }}
							/>
						)}
						{code}
					</button>
				);
			})}
		</div>
	);
}
