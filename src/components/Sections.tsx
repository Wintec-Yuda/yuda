"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FiArrowUpRight, FiCheck, FiCopy, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { certificates, experience, profile, projects, stack } from "@/data/profile";
import { useI18n } from "@/i18n/I18nProvider";
import { Card, Reveal, SectionTitle, StatusDot, Tag } from "./ui";

/* ───────────── Stack ───────────── */

export function Stack() {
	const { t, l } = useI18n();
	return (
		<section id="stack" className="scroll-mt-20 py-14 sm:py-20">
			<SectionTitle index="01" kicker={t.stack.kicker} title={t.stack.title} />
			<div className="grid gap-3 lg:grid-cols-12">
				<Reveal className="lg:col-span-5">
					<Card className="h-full p-6 sm:p-8">
						<p className="text-lg leading-relaxed text-white/80">{l(profile.about)}</p>
						<div className="mt-8 border-t border-line pt-6 font-mono text-xs text-muted">
							<p className="text-fg">{profile.education.school}</p>
							<p className="mt-1">
								{l(profile.education.degree)} · {profile.education.period}
							</p>
						</div>
					</Card>
				</Reveal>
				<div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
					{stack.map((g, i) => (
						<Reveal key={g.key} delay={i * 0.06} className={i === 0 ? "sm:col-span-2" : ""}>
							<Card className="h-full p-5 sm:p-6">
								<p className="mb-4 flex items-center justify-between font-mono text-xs text-muted">
									{t.stack.groups[g.key]}
									<span>{String(g.items.length).padStart(2, "0")}</span>
								</p>
								<div className="flex flex-wrap gap-2">
									{g.items.map((t) => (
										<motion.span
											key={t}
											whileHover={{ y: -3 }}
											className="cursor-default rounded-lg border border-line bg-white/[0.03] px-3 py-1.5 text-sm transition-colors hover:border-accent/40 hover:text-accent"
										>
											{t}
										</motion.span>
									))}
								</div>
							</Card>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}

/* ───────────── Work ───────────── */

export function Work() {
	const { t, l } = useI18n();
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
	const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

	return (
		<section id="work" className="scroll-mt-20 py-14 sm:py-20">
			<SectionTitle index="02" kicker={t.work.kicker} title={t.work.title} />
			<div ref={ref} className="relative pl-6 sm:pl-10">
				<div className="absolute top-2 bottom-2 left-[5px] w-px bg-line sm:left-[13px]" />
				<motion.div
					style={{ scaleY }}
					className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-gradient-to-b from-accent to-accent-2 sm:left-[13px]"
				/>
				<div className="space-y-6">
					{experience.map((job, i) => (
						<Reveal key={job.company} delay={i * 0.05} className="relative">
							<span className="absolute top-7 -left-6 grid size-[11px] place-items-center rounded-full border border-accent/50 bg-bg sm:-left-10 sm:size-[27px]">
								<span className="size-1.5 rounded-full bg-accent sm:size-2" />
							</span>
							<Card className="p-6 sm:p-8">
								<div className="flex flex-wrap items-start justify-between gap-2">
									<div>
										<h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{job.role}</h3>
										<p className="mt-1 text-muted">
											{job.company} <span className="text-white/20">·</span> {l(job.type)}
										</p>
									</div>
									<span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">{l(job.period)}</span>
								</div>
								<ul className="mt-6 grid gap-3 text-[15px] text-white/75 md:grid-cols-2 md:gap-x-8">
									{job.points.map((p) => (
										<li key={p.en} className="flex gap-3">
											<span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" />
											{l(p)}
										</li>
									))}
								</ul>
								<div className="mt-6 flex flex-wrap gap-2">
									{job.tags.map((t) => (
										<Tag key={t}>{t}</Tag>
									))}
								</div>
							</Card>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}

/* ───────────── Projects ───────────── */

function BuildingPreview({ seed }: { seed: number }) {
	const { t } = useI18n();
	const lines = [72, 48, 86, 34, 64].map((w, i) => ((w + seed * 13 + i * 7) % 60) + 30);
	return (
		<div className="relative h-full p-5 font-mono text-[11px]">
			<div className="space-y-2.5">
				{lines.map((w, i) => (
					<div key={i} className="shimmer h-2.5 animate-shimmer rounded" style={{ width: `${w}%`, animationDelay: `${i * 0.15}s` }} />
				))}
			</div>
			<div className="absolute inset-x-5 bottom-5">
				<div className="mb-2 flex justify-between text-muted">
					<span>
						<span className="text-accent">$</span> npm run build
					</span>
					<span className="animate-pulse">{t.projects.compiling}</span>
				</div>
				<div className="h-1 overflow-hidden rounded-full bg-white/5">
					<motion.div
						className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
						initial={{ width: "8%" }}
						whileInView={{ width: ["8%", "72%", "40%", "88%"] }}
						transition={{ duration: 6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: seed * 0.4 }}
					/>
				</div>
			</div>
		</div>
	);
}

export function Projects() {
	const { t, l } = useI18n();
	return (
		<section id="projects" className="scroll-mt-20 py-14 sm:py-20">
			<SectionTitle index="03" kicker={t.projects.kicker} title={t.projects.title} />
			<div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
				{projects.map((p, i) => {
					const live = p.status === "live";
					const Wrapper = live && p.url ? "a" : "div";
					return (
						<Reveal key={p.title} delay={i * 0.08} className="w-[82%] shrink-0 snap-center sm:w-auto">
							<Card className="group h-full">
								<Wrapper
									{...(live && p.url ? { href: p.url, target: "_blank", rel: "noreferrer" } : {})}
									className="flex h-full flex-col"
								>
									<div className="relative aspect-[16/10] border-b border-line bg-white/[0.02]">
										{live && p.image ? (
											// eslint-disable-next-line @next/next/no-img-element
											<img src={p.image} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
										) : (
											<BuildingPreview seed={i} />
										)}
									</div>
									<div className="flex flex-1 flex-col p-5">
										<div className="flex items-center justify-between">
											<h3 className="font-semibold">{p.title}</h3>
											{live && p.url ? (
												<FiArrowUpRight className="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
											) : (
												<span className="shrink-0 rounded-full bg-white/5 px-2 py-0.5 font-mono text-[10px] text-muted">{live ? t.projects.privateCode : t.projects.building}</span>
											)}
										</div>
										<p className="mt-2 flex-1 text-sm text-muted">{l(p.description)}</p>
										<div className="mt-4 flex flex-wrap gap-2">
											{p.tags.map((t) => (
												<Tag key={t}>{t}</Tag>
											))}
										</div>
									</div>
								</Wrapper>
							</Card>
						</Reveal>
					);
				})}
			</div>
			<Reveal>
				<p className="mt-6 font-mono text-xs text-muted">
					<span className="text-accent">›</span> {t.projects.meanwhile}{" "}
					<a href={profile.socials.github} target="_blank" rel="noreferrer" className="text-fg underline decoration-white/20 underline-offset-4 hover:decoration-accent">
						GitHub
					</a>
				</p>
			</Reveal>
		</section>
	);
}

/* ───────────── Certificates ───────────── */

export function Certificates() {
	const { t, l } = useI18n();
	return (
		<section id="certificates" className="scroll-mt-20 py-14 sm:py-20">
			<SectionTitle index="04" kicker={t.certificates.kicker} title={t.certificates.title} />
			<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				{certificates.map((c, i) => (
					<Reveal key={c.image} delay={i * 0.08}>
						<Card className="group h-full">
							<a href={c.image} target="_blank" rel="noreferrer" aria-label={`${t.certificates.view}: ${l(c.title)}`} className="flex h-full flex-col">
								<div className="aspect-[1600/1131] overflow-hidden border-b border-line bg-white/[0.02]">
									{/* eslint-disable-next-line @next/next/no-img-element */}
									<img src={c.image} alt={`${l(c.title)}, ${c.issuer}`} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
								</div>
								<div className="flex flex-1 items-start justify-between gap-4 p-5">
									<div>
										<h3 className="font-semibold">{l(c.title)}</h3>
										<p className="mt-1 text-sm text-muted">{c.issuer}</p>
										<p className="mt-3 font-mono text-[11px] text-muted">{l(c.period)}</p>
									</div>
									<FiArrowUpRight className="mt-1 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
								</div>
							</a>
						</Card>
					</Reveal>
				))}
			</div>
		</section>
	);
}

/* ───────────── Contact ───────────── */

function TypedLine({ text, start, onDone }: { text: string; start: boolean; onDone?: () => void }) {
	const [n, setN] = useState(0);
	useEffect(() => {
		if (!start) return;
		if (n >= text.length) {
			onDone?.();
			return;
		}
		const id = setTimeout(() => setN((v) => v + 1), 45);
		return () => clearTimeout(id);
	}, [start, n, text, onDone]);
	return <>{text.slice(0, n)}</>;
}

export function Contact() {
	const { t } = useI18n();
	const [started, setStarted] = useState(false);
	const [typed, setTyped] = useState(false);
	const [copied, setCopied] = useState(false);

	const copy = async () => {
		await navigator.clipboard.writeText(profile.email);
		setCopied(true);
		setTimeout(() => setCopied(false), 1800);
	};

	const rows = [
		{ k: "email", v: profile.email, href: `mailto:${profile.email}`, icon: FiMail },
		{ k: "github", v: profile.socials.github.replace("https://", ""), href: profile.socials.github, icon: FiGithub },
		{ k: "linkedin", v: "in/mochamad-yuda-trinurais", href: profile.socials.linkedin, icon: FiLinkedin },
	];

	return (
		<section id="contact" className="scroll-mt-20 py-14 sm:py-20">
			<SectionTitle index="05" kicker={t.contact.kicker} title={t.contact.title} />
			<div className="grid gap-3 lg:grid-cols-12">
				<Reveal className="min-w-0 lg:col-span-7">
					<Card className="h-full font-mono text-sm">
						<div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
							<span className="size-2.5 rounded-full bg-[#ff5f57]/70" />
							<span className="size-2.5 rounded-full bg-[#febc2e]/70" />
							<span className="size-2.5 rounded-full bg-[#28c840]/70" />
							<span className="ml-2 text-[11px] text-muted">zsh — yuda@kediri</span>
						</div>
						<motion.div className="space-y-3 p-5 sm:p-6" onViewportEnter={() => setStarted(true)} viewport={{ once: true }}>
							<p>
								<span className="text-accent">➜</span> <span className="text-accent-2">~</span>{" "}
								<TypedLine text="yuda --contact" start={started} onDone={() => setTyped(true)} />
								{!typed && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-fg" />}
							</p>
							{rows.map((r, i) => (
								<motion.a
									key={r.k}
									href={r.href}
									target="_blank"
									rel="noreferrer"
									initial={{ opacity: 0, x: -8 }}
									animate={typed ? { opacity: 1, x: 0 } : {}}
									transition={{ delay: 0.15 + i * 0.12 }}
									className="group flex items-center gap-3 rounded-lg px-2 py-1.5 -mx-2 transition hover:bg-white/[0.04]"
								>
									<r.icon className="shrink-0 text-muted group-hover:text-accent" />
									<span className="hidden w-16 shrink-0 text-muted sm:block">{r.k}</span>
									<span className="truncate text-fg group-hover:text-accent">{r.v}</span>
								</motion.a>
							))}
							<motion.p initial={{ opacity: 0 }} animate={typed ? { opacity: 1 } : {}} transition={{ delay: 0.6 }} className="flex items-center gap-2 pt-2 text-muted">
								<StatusDot /> {t.contact.note}
							</motion.p>
						</motion.div>
					</Card>
				</Reveal>

				<Reveal delay={0.1} className="lg:col-span-5">
					<Card className="flex h-full flex-col justify-between gap-8 p-6 sm:p-8">
						<p className="text-2xl leading-snug font-medium tracking-tight sm:text-3xl">
							{t.contact.pitch} <span className="text-muted">{t.contact.pitchMuted}</span>
						</p>
						<div className="flex flex-wrap gap-3">
							<a
								href={`mailto:${profile.email}`}
								className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-[#04130b] transition hover:brightness-110"
							>
								<FiMail /> {t.contact.send}
							</a>
							<button
								onClick={copy}
								className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition hover:border-white/30 hover:bg-white/5"
							>
								{copied ? <FiCheck className="text-accent" /> : <FiCopy />}
								{copied ? t.contact.copied : t.contact.copy}
							</button>
						</div>
					</Card>
				</Reveal>
			</div>
		</section>
	);
}

export function Footer() {
	const { t } = useI18n();
	return (
		<footer className="flex flex-col items-center justify-between gap-2 border-t border-line py-8 pb-28 font-mono text-[11px] text-muted sm:flex-row md:pb-8">
			<p>© {new Date().getFullYear()} {profile.name}</p>
			<p>{t.footer.built}</p>
		</footer>
	);
}
