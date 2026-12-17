import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
	title: "Mochamad Yuda Trinurais — Fullstack Developer",
	description:
		"Fullstack developer building web & mobile products with React, Next.js, Vue, React Native, NestJS and Laravel.",
	openGraph: {
		title: "Mochamad Yuda Trinurais — Fullstack Developer",
		description: "Web & mobile products, end to end.",
		type: "website",
	},
};

export const viewport: Viewport = {
	themeColor: "#07090b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body className={`${geistSans.variable} ${geistMono.variable}`}>
				<SmoothScroll />
				{children}
			</body>
		</html>
	);
}
