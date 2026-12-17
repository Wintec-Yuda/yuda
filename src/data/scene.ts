// Node & koneksi untuk visual 3D di hero.

export type SceneNode = {
	id: string;
	label: string;
	info: string;
	pos: [number, number, number];
	kind: "client" | "service" | "data" | "infra";
};

export const nodes: SceneNode[] = [
	{ id: "next", label: "Next.js", info: "web frontend, SSR & routing", pos: [-2.3, 1.35, 0.3], kind: "client" },
	{ id: "rn", label: "React Native", info: "iOS & Android app", pos: [-2.7, 0, -0.4], kind: "client" },
	{ id: "vue", label: "Vue 3", info: "real-time 24/7 dashboards", pos: [-2.1, -1.35, 0.5], kind: "client" },
	{ id: "api", label: "NestJS", info: "API gateway & microservices", pos: [-0.45, 0.05, 0], kind: "service" },
	{ id: "auth", label: "Auth", info: "JWT, sessions, refresh tokens", pos: [0.95, 1.3, -0.5], kind: "service" },
	{ id: "laravel", label: "Laravel", info: "REST APIs & admin backends", pos: [0.95, -1.2, 0.45], kind: "service" },
	{ id: "pg", label: "PostgreSQL", info: "primary relational store", pos: [2.5, 1.65, 0.2], kind: "data" },
	{ id: "redis", label: "Redis", info: "cache, sessions, rate limits", pos: [2.55, 0.45, -0.8], kind: "data" },
	{ id: "minio", label: "MinIO", info: "image & video object storage", pos: [2.2, -0.55, 0.9], kind: "data" },
	{ id: "mysql", label: "MySQL", info: "relational store for Laravel", pos: [2.45, -1.75, -0.2], kind: "data" },
	{ id: "docker", label: "Docker", info: "containers + CI/CD pipelines", pos: [0.1, -2.25, -0.9], kind: "infra" },
];

export const edges: [string, string][] = [
	["next", "api"],
	["rn", "api"],
	["vue", "api"],
	["api", "auth"],
	["api", "laravel"],
	["auth", "pg"],
	["auth", "redis"],
	["api", "minio"],
	["laravel", "mysql"],
	["laravel", "redis"],
	["docker", "api"],
	["docker", "laravel"],
];
