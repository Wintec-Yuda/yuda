// Node & koneksi untuk visual 3D di hero.
import type { Localized } from "@/i18n/config";

export type SceneNode = {
	id: string;
	label: string;
	info: Localized;
	pos: [number, number, number];
	kind: "client" | "service" | "data" | "infra";
};

export const nodes: SceneNode[] = [
	{ id: "next", label: "Next.js", info: { en: "web frontend, SSR & routing", id: "frontend web, SSR & routing" }, pos: [-2.3, 1.35, 0.3], kind: "client" },
	{ id: "rn", label: "React Native", info: { en: "iOS & Android app", id: "aplikasi iOS & Android" }, pos: [-2.7, 0, -0.4], kind: "client" },
	{ id: "vue", label: "Vue 3", info: { en: "real-time 24/7 dashboards", id: "dashboard real-time 24 jam" }, pos: [-2.1, -1.35, 0.5], kind: "client" },
	{ id: "api", label: "NestJS", info: { en: "API gateway & microservices", id: "API gateway & microservice" }, pos: [-0.45, 0.05, 0], kind: "service" },
	{ id: "auth", label: "Auth", info: { en: "JWT, sessions, refresh tokens", id: "JWT, session, refresh token" }, pos: [0.95, 1.3, -0.5], kind: "service" },
	{ id: "laravel", label: "Laravel", info: { en: "REST APIs & admin backends", id: "REST API & backend admin" }, pos: [0.95, -1.2, 0.45], kind: "service" },
	{ id: "pg", label: "PostgreSQL", info: { en: "primary relational store", id: "database relasional utama" }, pos: [2.5, 1.65, 0.2], kind: "data" },
	{ id: "redis", label: "Redis", info: { en: "cache, sessions, rate limits", id: "cache, session, rate limit" }, pos: [2.55, 0.45, -0.8], kind: "data" },
	{ id: "minio", label: "MinIO", info: { en: "image & video object storage", id: "penyimpanan gambar & video" }, pos: [2.2, -0.55, 0.9], kind: "data" },
	{ id: "mysql", label: "MySQL", info: { en: "relational store for Laravel", id: "database relasional untuk Laravel" }, pos: [2.45, -1.75, -0.2], kind: "data" },
	{ id: "docker", label: "Docker", info: { en: "containers + CI/CD pipelines", id: "container + pipeline CI/CD" }, pos: [0.1, -2.25, -0.9], kind: "infra" },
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
