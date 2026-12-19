import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import { Certificates, Contact, Footer, Projects, Stack, Work } from "@/components/Sections";

export default function Home() {
	return (
		<>
			<div aria-hidden className="bg-grid pointer-events-none fixed inset-0 -z-10" />
			<div
				aria-hidden
				className="pointer-events-none fixed -top-40 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[120px]"
			/>
			<Nav />
			<main className="mx-auto max-w-7xl px-4 sm:px-6">
				<Hero />
				<Stack />
				<Work />
				<Projects />
				<Certificates />
				<Contact />
				<Footer />
			</main>
		</>
	);
}
