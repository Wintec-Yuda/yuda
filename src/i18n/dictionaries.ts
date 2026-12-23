import type { Locale } from "./config";

// Teks UI (tombol, label, judul section). Konten seperti pengalaman & project ada di src/data/profile.ts.

const en = {
	meta: {
		title: "Mochamad Yuda Trinurais — Fullstack Developer",
		description:
			"Fullstack developer building web & mobile products with React, Next.js, Vue, React Native, NestJS, Laravel and Go.",
		ogDescription: "Web & mobile products, end to end.",
	},
	nav: {
		home: "Home",
		stack: "Stack",
		work: "Work",
		projects: "Projects",
		contact: "Contact",
		resume: "Resume",
		openToWork: "open to work",
		switchLanguage: "Switch language",
	},
	hero: {
		available: "Available for new roles",
		greeting: "Hi, I'm",
		talk: "Let's talk",
		cv: "Download CV",
		latestRole: "latest role",
		localTime: "local time · Kediri",
		gpa: "GPA · Informatics",
	},
	scene: {
		booting: "booting scene…",
		hover: "hover a node to inspect",
		tap: "tap a node to inspect",
		client: "client",
		server: "server",
	},
	stack: {
		kicker: "about & stack",
		title: "Frontend to infra, one person.",
		groups: {
			frontend: "frontend",
			backend: "backend",
			database: "database",
			devops: "devops",
			ai: "ai tools",
		},
	},
	work: {
		kicker: "experience",
		title: "Where I've shipped.",
	},
	projects: {
		kicker: "selected work",
		title: "Live demos, and more on the way.",
		building: "building",
		privateCode: "private code",
		compiling: "compiling…",
		meanwhile: "meanwhile, see what I'm pushing on",
	},
	certificates: {
		kicker: "certificates",
		title: "Proof of work.",
		view: "View certificate",
	},
	contact: {
		kicker: "contact",
		title: "Let's build something.",
		pitch: "Hiring, freelancing, or just want to talk shop?",
		pitchMuted: "My inbox is open.",
		send: "Send email",
		copy: "Copy address",
		copied: "Copied!",
		note: "Kediri, ID · UTC+7 · open to remote & on-site",
	},
	footer: {
		built: "Built with Next.js, Three.js & a lot of coffee",
	},
};

export type Dictionary = typeof en;

const id: Dictionary = {
	meta: {
		title: "Mochamad Yuda Trinurais — Fullstack Developer",
		description:
			"Fullstack developer yang membangun produk web & mobile dengan React, Next.js, Vue, React Native, NestJS, Laravel, dan Go.",
		ogDescription: "Produk web & mobile, dari awal sampai akhir.",
	},
	nav: {
		home: "Beranda",
		stack: "Keahlian",
		work: "Pengalaman",
		projects: "Proyek",
		contact: "Kontak",
		resume: "CV",
		openToWork: "terbuka untuk kerja",
		switchLanguage: "Ganti bahasa",
	},
	hero: {
		available: "Terbuka untuk posisi baru",
		greeting: "Halo, saya",
		talk: "Ayo ngobrol",
		cv: "Unduh CV",
		latestRole: "posisi terakhir",
		localTime: "waktu lokal · Kediri",
		gpa: "IPK · Teknik Informatika",
	},
	scene: {
		booting: "memuat scene…",
		hover: "arahkan kursor ke node untuk detail",
		tap: "ketuk node untuk detail",
		client: "klien",
		server: "server",
	},
	stack: {
		kicker: "tentang & keahlian",
		title: "Dari frontend sampai infra.",
		groups: {
			frontend: "frontend",
			backend: "backend",
			database: "database",
			devops: "devops",
			ai: "ai tools",
		},
	},
	work: {
		kicker: "pengalaman",
		title: "Tempat saya berkarya.",
	},
	projects: {
		kicker: "karya pilihan",
		title: "Demo live, dan yang lain menyusul.",
		building: "dibangun",
		privateCode: "kode privat",
		compiling: "mengompilasi…",
		meanwhile: "sementara itu, lihat apa yang sedang saya kerjakan di",
	},
	certificates: {
		kicker: "sertifikat",
		title: "Bukti pengalaman.",
		view: "Lihat sertifikat",
	},
	contact: {
		kicker: "kontak",
		title: "Ayo bangun sesuatu.",
		pitch: "Mau merekrut, butuh freelancer, atau sekadar ngobrol soal teknologi?",
		pitchMuted: "Inbox saya terbuka.",
		send: "Kirim email",
		copy: "Salin alamat",
		copied: "Tersalin!",
		note: "Kediri, ID · UTC+7 · siap remote & on-site",
	},
	footer: {
		built: "Dibuat dengan Next.js, Three.js & banyak kopi",
	},
};

const dictionaries: Record<Locale, Dictionary> = { en, id };

export function getDictionary(locale: Locale): Dictionary {
	return dictionaries[locale];
}
