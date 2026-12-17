"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiArrowDownRight, FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import { experience, profile, stack } from "@/data/profile";
import { nodes } from "@/data/scene";
import { useI18n } from "@/i18n/I18nProvider";
import LiveClock from "./LiveClock";
import { Card, StatusDot } from "./ui";

const NetworkScene = dynamic(() => import("./NetworkScene"), {
	ssr: false,
	loading: () => <SceneLoading />,
});

function SceneLoading() {
	const { t } = useI18n();
	return <div className="absolute inset-0 grid place-items-center font-mono text-xs text-muted">{t.scene.booting}</div>;
}

const ease = [0.22, 1, 0.36, 1] as const;

const item = {
	hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
	show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease } },
};

function AnimatedName({ text }: { text: string }) {
	return (
		<span aria-label={text} className="block">
			{text.split(" ").map((word, wi) => (
				<span key={wi} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
					<motion.span
						aria-hidden
						className="inline-block"
						initial={{ y: "110%" }}
						animate={{ y: 0 }}
						transition={{ duration: 0.9, delay: 0.15 + wi * 0.09, ease }}
					>
						{word}
					</motion.span>
				</span>
			))}
		</span>
	);
}

function SceneCard() {
	const { t, l } = useI18n();
	const ref = useRef<HTMLDivElement>(null);
	const inView = useInView(ref, { margin: "100px" });
	const [hovered, setHovered] = useState<string | null>(null);
	const node = nodes.find((n) => n.id === hovered);

	return (
		<Card variants={item} className="flex min-h-[360px] flex-col lg:col-span-5 lg:row-span-3 lg:min-h-0">
			<div className="flex items-center justify-between border-b border-line px-4 py-3">
				<div className="flex items-center gap-1.5">
					<span className="size-2.5 rounded-full bg-white/10" />
					<span className="size-2.5 rounded-full bg-white/10" />
					<span className="size-2.5 rounded-full bg-white/10" />
					<span className="ml-2 font-mono text-[11px] text-muted">system.map</span>
				</div>
				<span className="flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent">
					<StatusDot /> live
				</span>
			</div>

			<div ref={ref} className="relative flex-1 touch-pan-y">
				<NetworkScene active={inView} hovered={hovered} onHover={setHovered} />
			</div>

			<div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-3 font-mono text-[11px]">
				<p className="min-w-0 truncate text-muted">
					<span className="text-accent">›</span>{" "}
					{node ? (
						<>
							<span className="text-fg">{node.label.toLowerCase()}</span> — {l(node.info)}
						</>
					) : (
						<>
							<span className="hidden sm:inline">{t.scene.hover}</span>
							<span className="sm:hidden">{t.scene.tap}</span>
						</>
					)}
				</p>
				<div className="flex gap-3 text-muted">
					<span className="flex items-center gap-1.5">
						<i className="size-1.5 rounded-full bg-accent-2" /> {t.scene.client}
					</span>
					<span className="flex items-center gap-1.5">
						<i className="size-1.5 rounded-full bg-accent" /> {t.scene.server}
					</span>
				</div>
			</div>
		</Card>
	);
}

export default function Hero() {
	const { t, l, locale } = useI18n();
	const latest = experience[0];
	const allTech = stack.flatMap((g) => g.items);

	return (
		<section id="home" className="relative flex min-h-[100svh] flex-col pt-18 pb-6 lg:h-[100svh] lg:max-h-[1000px] lg:min-h-[680px]">
			<motion.div
				initial="hidden"
				animate="show"
				variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }}
				className="grid flex-1 gap-3 lg:grid-cols-12 lg:grid-rows-[1fr_1fr_auto]"
			>
				{/* Intro */}
				<Card variants={item} className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-7 lg:row-span-2">
					<div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted">
						<span className="flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1">
							<StatusDot /> {t.hero.available}
						</span>
						<span className="flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-3 py-1">
							<FiMapPin className="size-3" /> {l(profile.location)}
						</span>
					</div>

					<div>
						<p className="mb-3 font-mono text-sm text-accent">{t.hero.greeting}</p>
						<h1 className="text-[2.6rem] leading-[0.95] font-semibold tracking-[-0.04em] sm:text-6xl xl:text-7xl">
							<AnimatedName text={profile.name} />
						</h1>
						<motion.p variants={item} className="mt-5 max-w-xl text-base text-muted sm:text-lg">
							<span className="text-fg">{profile.role}</span> — {l(profile.tagline)}
						</motion.p>
					</div>

					<div className="flex flex-wrap items-center gap-3">
						<a
							href="#contact"
							className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-[#04130b] transition hover:brightness-110"
						>
							{t.hero.talk}
							<FiArrowDownRight className="transition group-hover:rotate-[-45deg]" />
						</a>
						<a
							href={profile.cv}
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition hover:border-white/30 hover:bg-white/5"
						>
							{t.hero.cv} <FiArrowUpRight />
						</a>
						<div className="ml-auto flex items-center gap-1">
							{[
								{ href: profile.socials.github, icon: FiGithub, label: "GitHub" },
								{ href: profile.socials.linkedin, icon: FiLinkedin, label: "LinkedIn" },
								{ href: `mailto:${profile.email}`, icon: FiMail, label: "Email" },
							].map(({ href, icon: Icon, label }) => (
								<a
									key={label}
									href={href}
									target="_blank"
									rel="noreferrer"
									aria-label={label}
									className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-white/5 hover:text-fg"
								>
									<Icon className="size-[18px]" />
								</a>
							))}
						</div>
					</div>
				</Card>

				<SceneCard />

				{/* Quick facts */}
				<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
					<Card variants={item} className="col-span-2 p-5 sm:col-span-1">
						<p className="font-mono text-[11px] text-muted">{t.hero.latestRole}</p>
						<p className="mt-2 font-medium">{latest.role}</p>
						<p className="mt-0.5 text-sm text-muted">@ {latest.company.replace("PT ", "")}</p>
					</Card>
					<Card variants={item} className="p-5">
						<p className="mb-2 font-mono text-[11px] text-muted">{t.hero.localTime}</p>
						<LiveClock timeZone={profile.timezone} locale={locale} />
					</Card>
					<Card variants={item} className="p-5">
						<p className="font-mono text-[11px] text-muted">{t.hero.gpa}</p>
						<p className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
							{profile.education.gpa}
							<span className="text-base text-muted"> / 4.00</span>
						</p>
					</Card>
				</div>
			</motion.div>

			{/* Stack marquee */}
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 0.9, duration: 1 }}
				className="relative mt-3 overflow-hidden rounded-2xl border border-line py-3.5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
			>
				<div className="flex w-max animate-marquee gap-8 font-mono text-sm text-muted hover:[animation-play-state:paused]">
					{[...allTech, ...allTech].map((t, i) => (
						<span key={i} className="flex items-center gap-8 whitespace-nowrap">
							{t}
							<span className="text-accent/50">✦</span>
						</span>
					))}
				</div>
			</motion.div>
		</section>
	);
}
