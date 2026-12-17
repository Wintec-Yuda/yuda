"use client";

import { useEffect, useState } from "react";

export default function LiveClock({ timeZone }: { timeZone: string }) {
	const [now, setNow] = useState<Date | null>(null);

	useEffect(() => {
		setNow(new Date());
		const id = setInterval(() => setNow(new Date()), 1000);
		return () => clearInterval(id);
	}, []);

	const fmt = (opts: Intl.DateTimeFormatOptions) =>
		now ? new Intl.DateTimeFormat("en-GB", { timeZone, ...opts }).format(now) : "--";

	return (
		<>
			<p className="font-mono text-2xl tabular-nums tracking-tight sm:text-3xl">
				{fmt({ hour: "2-digit", minute: "2-digit" })}
				<span className="text-base text-muted sm:text-lg">:{fmt({ second: "2-digit" }).padStart(2, "0")}</span>
			</p>
			<p className="mt-1 font-mono text-[11px] text-muted">{fmt({ weekday: "long" })} · UTC+7</p>
		</>
	);
}
