'use client';

import { useEffect, useState } from 'react';

const LINE = 0.4; // fraction of the viewport height a section's top must pass

/* The id of the section the reader is in, or null while still above the first.
 * Scrolled to the very bottom, the last section wins however short it is.
 * `ids` must be a stable reference (a module constant), in page order. */
export function useScrollSpy(ids: readonly string[]) {
	const [active, setActive] = useState<string | null>(null);

	useEffect(() => {
		const sync = () => {
			const atBottom =
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
			if (atBottom) {
				setActive(ids[ids.length - 1] ?? null);
				return;
			}

			const line = window.innerHeight * LINE;
			let current: string | null = null;
			for (const id of ids) {
				const element = document.getElementById(id);
				if (element && element.getBoundingClientRect().top <= line) current = id;
			}
			setActive(current);
		};

		sync();
		window.addEventListener('scroll', sync, { passive: true });
		window.addEventListener('resize', sync);
		return () => {
			window.removeEventListener('scroll', sync);
			window.removeEventListener('resize', sync);
		};
	}, [ids]);

	return active;
}
