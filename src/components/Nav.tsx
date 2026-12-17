"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiBriefcase, FiFolder, FiHome, FiLayers, FiSend } from "react-icons/fi";
import { profile } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries";
import { useI18n } from "@/i18n/I18nProvider";
import LanguageSwitch from "./LanguageSwitch";
import { StatusDot } from "./ui";

const links: { id: keyof Dictionary["nav"]; icon: typeof FiHome }[] = [
	{ id: "home", icon: FiHome },
	{ id: "stack", icon: FiLayers },
	{ id: "work", icon: FiBriefcase },
	{ id: "projects", icon: FiFolder },
	{ id: "contact", icon: FiSend },
];

function useActiveSection() {
	const [active, setActive] = useState("home");
	useEffect(() => {
		const els = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
		const io = new IntersectionObserver(
			(entries) => {
				entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
			},
			{ rootMargin: "-45% 0px -50% 0px" },
		);
		els.forEach((el) => io.observe(el));
		return () => io.disconnect();
	}, []);
	return active;
}

export default function Nav() {
	const { t } = useI18n();
	const active = useActiveSection();
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 20);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<>
			{/* Top bar */}
			<header
				className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
					scrolled ? "border-b border-line bg-bg/70 backdrop-blur-xl" : "border-b border-transparent"
				}`}
			>
				<div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
					<a href="#home" className="font-mono text-sm">
						<span className="text-accent">~/</span>
						{profile.shortName.toLowerCase()}
						<span className="ml-0.5 inline-block w-2 animate-pulse text-accent">_</span>
					</a>

					<nav className="hidden items-center gap-1 md:flex">
						{links.slice(1).map((l) => (
							<a
								key={l.id}
								href={`#${l.id}`}
								className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${
									active === l.id ? "text-fg" : "text-muted hover:text-fg"
								}`}
							>
								{active === l.id && (
									<motion.span
										layoutId="nav-pill"
										className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]"
										transition={{ type: "spring", stiffness: 400, damping: 32 }}
									/>
								)}
								{t.nav[l.id]}
							</a>
						))}
					</nav>

					<div className="flex items-center gap-3">
						<span className="flex items-center gap-2 font-mono text-[11px] text-muted">
							<StatusDot /> <span className="hidden lg:inline">{t.nav.openToWork}</span>
						</span>
						<LanguageSwitch section={active} />
						<a
							href={profile.cv}
							target="_blank"
							rel="noreferrer"
							className="hidden rounded-full bg-fg px-4 py-1.5 text-sm font-medium text-bg transition hover:bg-accent md:inline-block"
						>
							{t.nav.resume}
						</a>
					</div>
				</div>
			</header>

			{/* Mobile bottom dock */}
			<nav className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 md:hidden">
				<div className="flex items-center gap-1 rounded-full border border-line bg-surface/80 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl">
					{links.map((l) => {
						const Icon = l.icon;
						const isActive = active === l.id;
						return (
							<a
								key={l.id}
								href={`#${l.id}`}
								aria-label={t.nav[l.id]}
								className={`relative flex h-11 items-center gap-2 rounded-full px-3.5 text-sm transition-colors ${
									isActive ? "text-bg" : "text-muted"
								}`}
							>
								{isActive && (
									<motion.span
										layoutId="dock-pill"
										className="absolute inset-0 -z-10 rounded-full bg-accent"
										transition={{ type: "spring", stiffness: 420, damping: 34 }}
									/>
								)}
								<Icon className="size-[18px]" />
								{isActive && (
									<motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: "auto" }} className="overflow-hidden whitespace-nowrap text-xs font-medium">
										{t.nav[l.id]}
									</motion.span>
								)}
							</a>
						);
					})}
				</div>
			</nav>
		</>
	);
}
