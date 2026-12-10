'use client';

import { motion, useReducedMotion, useScroll, useSpring, type Variants } from 'motion/react';
import { altNavSections } from '../../lib/navigation';
import { useScrollSpy } from '../../lib/useScrollSpy';
import { LocalGreeting } from '../v2/LocalGreeting';

/* ─────────────────────────────────────────────────────────
 * RAIL NAV — RULER STORYBOARD
 *
 * A ruler pinned to the page's top-left corner: every section is a tick with
 * its name beside it.
 *
 *   rest     short tick (30% of its length), label in stone-400
 *   hover    tick reaches 65%, label darkens
 *   active   the section's top crosses 40% of the viewport: its tick
 *            draws out to full length and the label turns ink
 *   scroll   the hairline under the list fills left to right with the
 *            page's scroll progress
 *
 * Ticks only ever scale on X from their left end, so nothing in the list
 * moves as they grow.
 *
 *  reduced motion: ticks and the progress line jump instead of springing
 * ───────────────────────────────────────────────────────── */
const RAIL = {
	tick: { type: 'spring', visualDuration: 0.3, bounce: 0.2 } as const,
	progress: { stiffness: 220, damping: 40 }, // critically damped, no wobble
};

const TICK: Variants = {
	rest: { scaleX: 0.3 },
	hover: { scaleX: 0.65 },
	active: { scaleX: 1 },
};

const WORDMARK = { width: 447.862, height: 88.96 } as const;
const SECTION_IDS = altNavSections.map((section) => section.id);

const FOCUS =
	'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400';

function Wordmark({ width }: { width: number }) {
	return (
		<a
			href="#top"
			aria-label="Back to top"
			className={`block w-fit opacity-90 transition-opacity hover:opacity-100 ${FOCUS}`}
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

export function RailNav() {
	const active = useScrollSpy(SECTION_IDS);
	const reduceMotion = useReducedMotion();
	const { scrollYProgress } = useScroll();
	const eased = useSpring(scrollYProgress, RAIL.progress);
	const progress = reduceMotion ? scrollYProgress : eased;
	const tick = reduceMotion ? { duration: 0 } : RAIL.tick;

	return (
		<>
			{/* Desktop: the ruler, outside the reading column */}
			<header className="fixed top-14 left-10 z-40 hidden w-44 flex-col gap-8 whitespace-nowrap lg:flex">
				<Wordmark width={72} />

				<nav aria-label="Sections">
					<ul className="flex flex-col">
						{altNavSections.map((section) => {
							const isActive = active === section.id;
							return (
								<li key={section.id}>
									<motion.a
										href={`#${section.id}`}
										aria-current={isActive ? 'location' : undefined}
										initial={false}
										animate={isActive ? 'active' : 'rest'}
										whileHover={isActive ? undefined : 'hover'}
										className={`flex h-8 items-center gap-3 text-sm transition-colors ${FOCUS} ${
											isActive ? 'text-stone-900' : 'text-stone-400 hover:text-stone-700'
										}`}
									>
										<motion.span
											aria-hidden
											variants={TICK}
											transition={tick}
											className="h-px w-5 origin-left bg-current"
										/>
										{section.label}
									</motion.a>
								</li>
							);
						})}
					</ul>
				</nav>

				<div className="flex flex-col gap-4">
					<div aria-hidden className="h-px w-28 bg-stone-200">
						<motion.div className="h-px origin-left bg-stone-900" style={{ scaleX: progress }} />
					</div>
					<LocalGreeting />
				</div>
			</header>

			{/* Mobile and tablet: a plain sticky bar, to be designed properly later */}
			<header className="sticky top-0 z-40 border-b border-stone-200 bg-bone-white/85 backdrop-blur-md lg:hidden">
				<div className="mx-auto flex h-14 w-full max-w-page items-center gap-6 px-6">
					<div className="shrink-0">
						<Wordmark width={60} />
					</div>
					<nav aria-label="Sections" className="min-w-0 flex-1">
						<ul className="flex gap-4 overflow-x-auto [scrollbar-width:none]">
							{altNavSections.map((section) => {
								const isActive = active === section.id;
								return (
									<li key={section.id} className="shrink-0">
										<a
											href={`#${section.id}`}
											aria-current={isActive ? 'location' : undefined}
											className={`flex h-7 items-center text-sm transition-colors ${FOCUS} ${
												isActive ? 'text-stone-900' : 'text-stone-400'
											}`}
										>
											{section.label}
										</a>
									</li>
								);
							})}
						</ul>
					</nav>
				</div>
			</header>
		</>
	);
}
