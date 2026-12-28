// Semua konten portfolio ada di sini. Ubah file ini saja untuk update isi web.
// Teks yang tampil ke pengunjung ditulis dua bahasa: { en: "...", id: "..." }.
// Teks UI (tombol, judul section) ada di src/i18n/dictionaries.ts.
import type { Localized } from "@/i18n/config";

export type StackGroup = {
	key: "frontend" | "backend" | "database" | "devops" | "ai";
	items: string[];
};

export type Experience = {
	role: string;
	company: string;
	type: Localized;
	period: Localized;
	points: Localized[];
	tags: string[];
};

export type Project = {
	title: string;
	description: Localized;
	tags: string[];
	status: "live" | "building";
	url?: string;
	repo?: string;
	image?: string;
};

export type Certificate = {
	title: Localized;
	issuer: string;
	period: Localized;
	image: string;
};

export const profile = {
	name: "Mochamad Yuda Trinurais",
	shortName: "Yuda",
	role: "Fullstack Developer",
	tagline: {
		en: "I build web & mobile products end to end, from microservices and APIs to real-time dashboards and pixel-perfect interfaces.",
		id: "Saya membangun produk web & mobile dari ujung ke ujung, mulai dari microservice dan API sampai dashboard real-time dan antarmuka yang rapi.",
	},
	location: { en: "Kediri, East Java", id: "Kediri, Jawa Timur" },
	timezone: "Asia/Jakarta",
	available: true,
	email: "mochamadyudatrinurais@gmail.com",
	cv: "/cv/Mochamad_Yuda_Trinurais.pdf",
	socials: {
		github: "https://github.com/Wintec-Yuda",
		linkedin: "https://www.linkedin.com/in/mochamad-yuda-trinurais-4a87a1309",
	},
	education: {
		school: "Universitas Nusantara PGRI Kediri",
		degree: { en: "B.Sc. Informatics Engineering", id: "S1 Teknik Informatika" },
		period: "2020 — 2024",
		gpa: "3.84",
	},
	about: {
		en: "Fullstack developer with an Informatics Engineering degree (GPA 3.84). I work across React, Next.js, Vue and React Native on the frontend, and Node.js, NestJS, Laravel and Go on the backend. I design microservices and REST APIs, run PostgreSQL, MySQL and Redis, and ship with Docker and CI/CD. I use AI tools like Claude Code with a structured flow (plan, build, review, refactor) so every line is validated before it reaches the codebase.",
		id: "Fullstack developer lulusan S1 Teknik Informatika (IPK 3.84). Saya bekerja dengan React, Next.js, Vue, dan React Native di sisi frontend, serta Node.js, NestJS, Laravel, dan Go di sisi backend. Saya merancang microservice dan REST API, mengelola PostgreSQL, MySQL, dan Redis, serta melakukan deployment dengan Docker dan CI/CD. Saya memakai AI tools seperti Claude Code dengan alur terstruktur (perencanaan, implementasi, review, refactoring) agar setiap baris kode tervalidasi sebelum masuk codebase.",
	},
};

export const stack: StackGroup[] = [
	{ key: "frontend", items: ["React", "Next.js", "Vue", "React Native", "TypeScript", "JavaScript", "Tailwind CSS"] },
	{ key: "backend", items: ["Node.js", "NestJS", "Laravel", "PHP", "Go", "Python", "REST API", "Microservices"] },
	{ key: "database", items: ["PostgreSQL", "MySQL", "Redis", "MinIO"] },
	{ key: "devops", items: ["Docker", "CI/CD", "Git"] },
	{ key: "ai", items: ["LangGraph", "LangChain", "Gemini API", "Claude Code", "GitHub Copilot", "Cursor"] },
];

export const experience: Experience[] = [
	{
		role: "Fullstack Developer",
		company: "PT Hitztar Cipta Persona",
		type: { en: "Full-time", id: "Full-time" },
		period: { en: "Oct 2026 — Nov 2026", id: "Okt 2026 — Nov 2026" },
		points: [
			{
				en: "Designed and built an authentication microservice with NestJS, TypeScript, PostgreSQL and Redis.",
				id: "Merancang dan membangun microservice autentikasi dengan NestJS, TypeScript, PostgreSQL, dan Redis.",
			},
			{
				en: "Developed a React Native mobile app: features, testing, bug fixing and performance tuning.",
				id: "Mengembangkan aplikasi mobile React Native: fitur, pengujian, perbaikan bug, dan optimasi performa.",
			},
			{
				en: "Built the Next.js web frontend for social media and marketplace apps on a NestJS backend.",
				id: "Membangun frontend web Next.js untuk aplikasi media sosial dan marketplace dengan backend NestJS.",
			},
			{
				en: "Managed image and video storage with MinIO; built and deployed with Docker and CI/CD.",
				id: "Mengelola penyimpanan gambar dan video dengan MinIO; build dan deploy dengan Docker dan CI/CD.",
			},
		],
		tags: ["NestJS", "React Native", "Next.js", "Redis", "MinIO", "Docker"],
	},
	{
		role: "Frontend Developer",
		company: "PT Krida Indotama Teknologi (Krida Technologies)",
		type: { en: "Remote", id: "Remote (WFH)" },
		period: { en: "Jul 2025 — Jul 2026", id: "Jul 2025 — Jul 2026" },
		points: [
			{
				en: "Built a Vue 3 operational monitoring dashboard running in real time, 24/7.",
				id: "Membangun dashboard monitoring operasional berbasis Vue 3 yang berjalan real-time 24 jam.",
			},
			{
				en: "Created interactive data visualizations with ECharts, plus Leaflet and custom SVG maps.",
				id: "Membuat visualisasi data interaktif dengan ECharts, serta peta interaktif Leaflet dan SVG kustom.",
			},
			{
				en: "Turned Figma designs into responsive, production-ready interfaces wired to REST APIs.",
				id: "Mengubah desain Figma menjadi antarmuka responsif siap production yang terhubung ke REST API.",
			},
			{
				en: "Architected reusable components so the codebase stays easy to maintain and extend.",
				id: "Merancang komponen reusable agar codebase mudah dirawat dan dikembangkan.",
			},
		],
		tags: ["Vue 3", "ECharts", "Leaflet", "REST API", "Figma"],
	},
	{
		role: "Web Programmer",
		company: "PT Venturo Pro Indonesia",
		type: { en: "Internship", id: "Magang" },
		period: { en: "Mar 2025 — Jul 2025", id: "Mar 2025 — Jul 2025" },
		points: [
			{
				en: "Built a hospital information system as an individual project, with a Laravel 11 backend and a Vue 3 frontend.",
				id: "Mengerjakan proyek mandiri sistem informasi rumah sakit dengan backend Laravel 11 dan frontend Vue 3.",
			},
			{
				en: "Covered the full patient flow: registration, queue, examination and medicine pickup.",
				id: "Membangun alur pelayanan pasien dari pendaftaran, antrean, pemeriksaan, hingga pengambilan obat.",
			},
		],
		tags: ["Laravel 11", "PHP", "Vue 3"],
	},
	{
		role: "Web Developer",
		company: "PT Kalbe Farma",
		type: { en: "Internship", id: "Magang" },
		period: { en: "Feb 2023 — Jun 2023", id: "Feb 2023 — Jun 2023" },
		points: [
			{
				en: "Designed and developed a web system that digitalized internal training, from registration to result reporting.",
				id: "Merancang dan mengembangkan sistem web digitalisasi pelatihan internal, dari registrasi hingga pelaporan hasil.",
			},
			{
				en: "Used Laravel 10 and jQuery to build an app integrated with the company database.",
				id: "Menggunakan Laravel 10 dan jQuery untuk membangun aplikasi yang terintegrasi dengan database perusahaan.",
			},
		],
		tags: ["Laravel 10", "PHP", "jQuery"],
	},
];

// Project baru: tambahkan di sini. status: "live" | "building". Tanpa url, kartunya tidak bisa diklik dan diberi label kode privat.
// Contoh project live:
// {
//   title: "Nama Project",
//   description: { en: "Short description.", id: "Deskripsi singkat." },
//   tags: ["Next.js", "NestJS"],
//   status: "live",
//   url: "https://...",
//   repo: "https://github.com/...",
//   image: "/projects/nama.png",
// },
export const projects: Project[] = [
	{
		title: "Assyifa Water — Delivery",
		description: {
			en: "Android app and web dashboard built for a water-gallon delivery business. Customers order from their phone; the owner runs scheduling, routes, stock and payments, even without signal. Delivery routes follow real roads using Dijkstra on map tiles, and Postgres row-level security limits what each role can read. Code can be walked through in an interview.",
			id: "Aplikasi Android dan dashboard web untuk usaha antar galon. Pelanggan memesan dari HP; pemilik mengatur jadwal, rute, stok, dan pembayaran, termasuk saat tidak ada sinyal. Rute antar mengikuti jalan dengan algoritma Dijkstra dari data peta, dan akses data tiap peran dibatasi row-level security di Postgres. Kodenya bisa ditunjukkan saat wawancara.",
		},
		tags: ["React Native", "Expo", "Next.js", "TypeScript", "Supabase", "PostgreSQL"],
		status: "live",
		image: "/projects/assyifa-water.jpg",
	},
	{
		title: "Fondasi — Dev Cheat Sheet",
		description: {
			en: "An Indonesian cheat sheet of 147 software development fundamentals in 18 topics, from auth, security and databases to payments, mobile apps, AI features and deployment. Each page is a quick card: an animated flow or worked example, must and never rules, picks for Laravel, Next.js, NestJS, Go, React and Vue, and a copy-ready AI prompt.",
			id: "Contekan berbahasa Indonesia berisi 147 fundamental pengembangan aplikasi dalam 18 topik, dari autentikasi, keamanan, dan database sampai pembayaran, aplikasi mobile, fitur AI, dan deployment. Setiap halaman berupa kartu singkat: alur beranimasi atau contoh langsung, aturan wajib dan jangan, pilihan untuk Laravel, Next.js, NestJS, Go, React, dan Vue, serta prompt AI siap salin.",
		},
		tags: ["Next.js", "TypeScript", "MDX", "Tailwind CSS"],
		status: "live",
		url: "https://fondasi.vercel.app",
		repo: "https://github.com/Wintec-Yuda/fondasi",
		image: "/projects/fondasi.jpg",
	},
	{
		title: "Gudangku — Inventory",
		description: {
			en: "Multi-warehouse inventory app: stock in, out, transfers and stock counts, manager approval for big stock-outs, full audit trail, EN/ID. Stock logic lives in Postgres so stock never goes negative, even under concurrent requests. Live demo with one-click roles.",
			id: "Aplikasi inventory multi-gudang: barang masuk, keluar, transfer, dan stock opname, approval manager untuk stok keluar besar, audit trail lengkap, EN/ID. Logika stok ada di Postgres sehingga stok tidak pernah minus, bahkan saat request bersamaan. Demo live dengan login role sekali klik.",
		},
		tags: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Neon"],
		status: "live",
		url: "https://y-inventory.vercel.app",
		repo: "https://github.com/Wintec-Yuda/inventory",
		image: "/projects/gudangku.jpg",
	},
	{
		title: "Gudangku Copilot — AI Agent",
		description: {
			en: "An AI agent for Gudangku built with LangGraph: it answers stock questions from live data through tools on Gudangku's API, drafts purchase orders and turns supplier invoices into goods receipts. Anything that changes stock pauses at an approval card (human-in-the-loop), and a live graph panel shows every step the agent took. Gemini with model fallback, EN/ID.",
			id: "AI agent untuk Gudangku yang dibangun dengan LangGraph: menjawab pertanyaan stok dari data live lewat tool ke API Gudangku, menyusun draft PO, dan memproses invoice supplier menjadi penerimaan barang. Setiap aksi yang mengubah stok berhenti di kartu persetujuan (human-in-the-loop), dan panel graph live menampilkan setiap langkah agent. Gemini dengan fallback model, EN/ID.",
		},
		tags: ["LangGraph", "Gemini", "Next.js", "TypeScript", "PostgreSQL"],
		status: "live",
		url: "https://y-inventory-copilot.vercel.app",
		repo: "https://github.com/Wintec-Yuda/inventory-copilot",
		image: "/projects/copilot.jpg",
	},
	{
		title: "Road Twin — Digital Twin",
		description: {
			en: "A digital twin of Helsinki's Ring I road, built on open data from six real traffic sensors. Replay actual traffic jams in 3D, close a lane to see how the queue grows, or let it search for the smallest change that would clear the jam. The traffic simulation runs in the browser, and its replays were checked against days it had not seen. A live view shows the road right now.",
			id: "Kembaran digital jalan lingkar Kehä I di Helsinki, dari data terbuka enam sensor lalu lintas sungguhan. Macet yang benar-benar terjadi bisa diputar ulang dalam 3D, lajurnya bisa ditutup untuk melihat antreannya memanjang, dan perubahan terkecil supaya tidak macet bisa dicari otomatis. Simulasinya berjalan di browser, dan putar ulangnya diuji dengan hari yang belum pernah dilihatnya. Ada juga tampilan live keadaan jalan saat ini.",
		},
		tags: ["Next.js", "TypeScript", "Three.js", "Simulation", "Open Data"],
		status: "live",
		url: "https://road-twin.vercel.app",
		image: "/projects/road-twin.jpg",
	},
	{
		title: "Laptop Twin — Digital Twin",
		description: {
			en: "A digital twin of my own MacBook's battery. It records the real sensors every minute, predicts the charge one hour ahead, then scores each prediction against what actually happened. The result is a 3D laptop you can take apart, with a timeline to replay and what-if scenarios. The online demo plays back a real recording; live data stays on the laptop.",
			id: "Kembaran digital baterai MacBook saya sendiri. Sensor aslinya direkam tiap menit, isinya ditebak satu jam ke depan, lalu setiap tebakan dinilai dengan kenyataan. Hasilnya tampil di laptop 3D yang bisa dibongkar, dengan garis waktu yang bisa diputar ulang dan skenario \"bagaimana kalau\". Demo online memutar rekaman asli; data langsungnya tetap di laptop.",
		},
		tags: ["Next.js", "TypeScript", "Three.js", "SQLite", "GitHub Actions"],
		status: "live",
		url: "https://wintec-yuda.github.io/laptop-twin/",
		repo: "https://github.com/Wintec-Yuda/laptop-twin",
		image: "/projects/laptop-twin.jpg",
	},
];

export const certificates: Certificate[] = [
	{
		title: { en: "Employment Letter — Frontend Developer", id: "Surat Keterangan Kerja — Frontend Developer" },
		issuer: "PT Krida Indotama Teknologi (Krida Technologies)",
		period: { en: "Jul 2025 — Jul 2026", id: "Jul 2025 — Jul 2026" },
		image: "/certificates/krida.jpg",
	},
	{
		title: { en: "Web Programmer Internship", id: "Magang Web Programmer" },
		issuer: "PT Venturo Pro Indonesia",
		period: { en: "Mar — Jul 2025", id: "Mar — Jul 2025" },
		image: "/certificates/venturo.jpg",
	},
	{
		title: { en: "MSIB Batch 4 — Web Developer", id: "MSIB Angkatan 4 — Web Developer" },
		issuer: "PT Dankos Farma (A Kalbe Company)",
		period: { en: "Feb — Jun 2023", id: "Feb — Jun 2023" },
		image: "/certificates/msib-dankos.jpg",
	},
];
