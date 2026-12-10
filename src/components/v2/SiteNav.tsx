'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { type NavSectionId, navSections } from '../../lib/navigation';
import { socialLinks } from '../../lib/social';

/* ─────────────────────────────────────────────────────────
 * SITE NAV — SCROLL SPY STORYBOARD
 *
 * Desktop: a quiet column pinned to the page's top-left corner, outside the
 * reading column. Below lg it collapses into a sticky bar along the top.
 *
 *   rest    no section reached yet (still on the intro): no marker
 *   enter   a section's top crosses 40% of the viewport: marker springs in
 *   move    next section: the SAME marker glides to its row (layoutId),
 *           never a second one popping in
 *   end     scrolled to the bottom: the last section wins, however short
 * ───────────────────────────────────────────────────────── */
const SPY = {
	line: 0.4, // fraction of the viewport height a section's top must pass
	glide: { type: 'spring', visualDuration: 0.35, bounce: 0.15 } as const,
};

const WORDMARK = { width: 447.862, height: 88.96 } as const;

function useActiveSection() {
	const [active, setActive] = useState<NavSectionId | null>(null);

	useEffect(() => {
		const sync = () => {
			const atBottom =
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
			if (atBottom) {
				setActive(navSections[navSections.length - 1].id);
				return;
			}

			const line = window.innerHeight * SPY.line;
			let current: NavSectionId | null = null;
			for (const section of navSections) {
				const element = document.getElementById(section.id);
				if (element && element.getBoundingClientRect().top <= line) current = section.id;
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
	}, []);

	return active;
}

function Wordmark({ width }: { width: number }) {
	return (
		<a
			href="#top"
			aria-label="Back to top"
			className="block w-fit rounded-sm opacity-90 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-400"
		>
			<img
				src="/brand/duljek.svg"
				alt="Duljek"
				width={width}
				height={(width * WORDMARK.height) / WORDMARK.width}
				className="block h-auto"
			/>
		</a>
	);
}

export function SiteNav() {
	const active = useActiveSection();
	const reduceMotion = useReducedMotion();
	const glide = reduceMotion ? { duration: 0 } : SPY.glide;
	const barRef = useRef<HTMLUListElement>(null);

	/* On a phone the bar's links overflow sideways; keep the current one in it. */
	useEffect(() => {
		const link = active && barRef.current?.querySelector(`a[href="#${active}"]`);
		if (!link || !barRef.current) return;
		barRef.current.scrollTo({
			left: (link as HTMLElement).offsetLeft - barRef.current.clientWidth / 3,
			behavior: reduceMotion ? 'auto' : 'smooth',
		});
	}, [active, reduceMotion]);

	return (
		<>
			{/* Desktop: top-left column */}
			<header className="fixed top-14 left-10 z-40 hidden w-28 flex-col gap-9 lg:flex">
				<Wordmark width={72} />

				<nav aria-label="Sections">
					<ul className="flex flex-col">
						{navSections.map((section) => {
							const isActive = active === section.id;
							return (
								<li key={section.id}>
									<a
										href={`#${section.id}`}
										aria-current={isActive ? 'location' : undefined}
										className={`relative flex h-7 items-center rounded-sm text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400 ${
											isActive ? 'text-stone-900' : 'text-stone-400 hover:text-stone-700'
										}`}
									>
										{isActive && (
											<motion.span
												layoutId="site-nav-marker"
												aria-hidden
												className="absolute -left-3.5 size-1.5 rounded-full bg-stone-900"
												transition={glide}
											/>
										)}
										{section.label}
									</a>
								</li>
							);
						})}
					</ul>
				</nav>

				<div aria-hidden className="h-px w-5 bg-stone-200" />

				<ul aria-label="Elsewhere" className="flex flex-col">
					{socialLinks.map((link) => (
						<li key={link.name}>
							<a
								href={link.href}
								target="_blank"
								rel="noopener noreferrer"
								className="group flex h-7 items-center gap-1 rounded-sm text-sm text-stone-400 transition-colors hover:text-stone-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400"
							>
								{link.name}
								<svg
									width={10}
									height={10}
									viewBox="0 0 10 10"
									fill="none"
									aria-hidden="true"
									className="opacity-0 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
								>
									<path
										d="M3 7l4-4M3.5 3H7v3.5"
										stroke="currentColor"
										strokeWidth={1.25}
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
							</a>
						</li>
					))}
				</ul>
			</header>

			{/* Mobile and tablet: sticky bar along the top */}
			<header className="sticky top-0 z-40 bg-bone-white/85 backdrop-blur-md lg:hidden">
				<div className="mx-auto flex h-14 w-full max-w-page items-center gap-6 px-6">
					<div className="shrink-0">
						<Wordmark width={60} />
					</div>
					<nav aria-label="Sections" className="min-w-0 flex-1">
						<ul
							ref={barRef}
							className="relative -my-2 flex gap-4 overflow-x-auto py-2 pr-6 [mask-image:linear-gradient(to_right,black_80%,transparent)] [scrollbar-width:none]"
						>
							{navSections.map((section) => {
								const isActive = active === section.id;
								return (
									<li key={section.id} className="shrink-0">
										<a
											href={`#${section.id}`}
											aria-current={isActive ? 'location' : undefined}
											className={`relative flex h-7 items-center rounded-sm text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400 ${
												isActive ? 'text-stone-900' : 'text-stone-400'
											}`}
										>
											{section.label}
											{isActive && (
												<motion.span
													layoutId="site-nav-bar"
													aria-hidden
													className="absolute inset-x-0 -bottom-0.5 h-px bg-stone-900"
													transition={glide}
												/>
											)}
										</a>
									</li>
								);
							})}
						</ul>
					</nav>
				</div>
				<div
					aria-hidden
					className="h-px w-full bg-[repeating-linear-gradient(to_right,var(--color-stone-200)_0_4px,transparent_4px_10px)]"
				/>
			</header>
		</>
	);
}
