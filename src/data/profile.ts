// Semua konten portfolio ada di sini. Ubah file ini saja untuk update isi web.

export type StackGroup = { group: string; items: string[] };

export type Experience = {
	role: string;
	company: string;
	type: string;
	period: string;
	points: string[];
	tags: string[];
};

export type Project = {
	title: string;
	description: string;
	tags: string[];
	status: "live" | "building";
	url?: string;
	repo?: string;
	image?: string;
};

export const profile = {
	name: "Mochamad Yuda Trinurais",
	shortName: "Yuda",
	role: "Fullstack Developer",
	tagline:
		"I build web & mobile products end to end, from microservices and APIs to real-time dashboards and pixel-perfect interfaces.",
	location: "Kediri, East Java",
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
		degree: "B.Sc. Informatics Engineering",
		period: "2020 — 2024",
		gpa: "3.84",
	},
	about:
		"Fullstack developer with an Informatics Engineering degree (GPA 3.84). I work across React, Next.js, Vue and React Native on the frontend, and Node.js, NestJS and Laravel on the backend. I design microservices and REST APIs, run PostgreSQL, MySQL and Redis, and ship with Docker and CI/CD. I use AI tools like Claude Code with a structured flow (plan, build, review, refactor) so every line is validated before it reaches the codebase.",
} as const;

export const stack: StackGroup[] = [
	{
		group: "Frontend",
		items: ["React", "Next.js", "Vue", "React Native", "TypeScript", "JavaScript", "Tailwind CSS"],
	},
	{
		group: "Backend",
		items: ["Node.js", "NestJS", "Laravel", "PHP", "Python", "REST API", "Microservices"],
	},
	{ group: "Database", items: ["PostgreSQL", "MySQL", "Redis", "MinIO"] },
	{ group: "DevOps", items: ["Docker", "CI/CD", "Git"] },
	{ group: "AI Tools", items: ["Claude Code", "GitHub Copilot", "Cursor"] },
];

export const experience: Experience[] = [
	{
		role: "Fullstack Developer",
		company: "PT Hitztar Cipta Persona",
		type: "Full-time",
		period: "Oct 2026 — Nov 2026",
		points: [
			"Designed and built an authentication microservice with NestJS, TypeScript, PostgreSQL and Redis.",
			"Developed a React Native mobile app: features, testing, bug fixing and performance tuning.",
			"Built the Next.js web frontend for social media and marketplace apps on a NestJS backend.",
			"Managed image and video storage with MinIO; built and deployed with Docker and CI/CD.",
		],
		tags: ["NestJS", "React Native", "Next.js", "Redis", "MinIO", "Docker"],
	},
	{
		role: "Frontend Developer",
		company: "Krida Technologies",
		type: "Remote",
		period: "Aug 2025 — Jul 2026",
		points: [
			"Built a Vue 3 operational monitoring dashboard running in real time, 24/7.",
			"Created interactive data visualizations with ECharts, plus Leaflet and custom SVG maps.",
			"Turned Figma designs into responsive, production-ready interfaces wired to REST APIs.",
			"Architected reusable components so the codebase stays easy to maintain and extend.",
		],
		tags: ["Vue 3", "ECharts", "Leaflet", "REST API", "Figma"],
	},
];

// Project baru: tambahkan di sini. status: "live" | "building"
// Contoh project live:
// {
//   title: "Nama Project",
//   description: "Deskripsi singkat.",
//   tags: ["Next.js", "NestJS"],
//   status: "live",
//   url: "https://...",
//   repo: "https://github.com/...",
//   image: "/projects/nama.png",
// },
export const projects: Project[] = [
	{
		title: "Project 01",
		description: "Something new is being built here. Stay tuned.",
		tags: ["Next.js", "NestJS"],
		status: "building",
	},
	{
		title: "Project 02",
		description: "Something new is being built here. Stay tuned.",
		tags: ["React Native", "Redis"],
		status: "building",
	},
	{
		title: "Project 03",
		description: "Something new is being built here. Stay tuned.",
		tags: ["Vue", "PostgreSQL"],
		status: "building",
	},
];
