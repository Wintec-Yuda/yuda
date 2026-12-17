"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";

/** Card with a glow that follows the pointer. */
export function Card({ className = "", children, ...rest }: HTMLMotionProps<"div">) {
	const onMove = (e: MouseEvent<HTMLDivElement>) => {
		const r = e.currentTarget.getBoundingClientRect();
		e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
		e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
	};
	return (
		<motion.div onMouseMove={onMove} className={`card ${className}`} {...rest}>
			{children}
		</motion.div>
	);
}

/** Fade + slide in when scrolled into view. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
	return (
		<motion.div
			className={className}
			initial={{ opacity: 0, y: 28 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-60px" }}
			transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
		>
			{children}
		</motion.div>
	);
}

export function SectionTitle({ index, title, kicker }: { index: string; title: string; kicker?: string }) {
	return (
		<Reveal className="mb-8 flex items-end justify-between gap-4 sm:mb-12">
			<div>
				<p className="mb-3 font-mono text-xs text-accent">
					<span className="text-muted">{index} /</span> {kicker}
				</p>
				<h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
			</div>
		</Reveal>
	);
}

export function Tag({ children }: { children: ReactNode }) {
	return (
		<span className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-white/70">
			{children}
		</span>
	);
}

export function StatusDot() {
	return <span className="inline-block size-2 shrink-0 animate-pulse-dot rounded-full bg-accent" />;
}
