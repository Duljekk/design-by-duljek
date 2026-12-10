'use client';

import { useEffect, useState } from 'react';

const TICK_MS = 15_000;

function greetingFor(hour: number) {
	if (hour < 5) return 'Good night';
	if (hour < 12) return 'Good morning';
	if (hour < 18) return 'Good afternoon';
	return 'Good evening';
}

/* The visitor's own time, so it only exists in the browser. Until it mounts
 * the line is held open with invisible stand-in text of the same shape, so the
 * hero does not shift when the real one arrives. */
export function LocalGreeting() {
	const [now, setNow] = useState<Date | null>(null);

	useEffect(() => {
		setNow(new Date());
		const id = window.setInterval(() => setNow(new Date()), TICK_MS);
		return () => window.clearInterval(id);
	}, []);

	const time = now?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

	return (
		<p className="flex items-center gap-2 text-sm text-stone-400">
			<span aria-hidden className="relative flex size-2">
				<span className="absolute inset-0 animate-ping rounded-full bg-stone-300 motion-reduce:hidden" />
				<span className="relative size-2 rounded-full bg-stone-400" />
			</span>
			<span className={now ? '' : 'invisible'}>
				{now ? greetingFor(now.getHours()) : 'Good afternoon'}
				<span className="px-1.5 text-stone-300">&middot;</span>
				<time className="tabular-nums">{time ?? '00:00'}</time>
			</span>
		</p>
	);
}
