'use client';

import { motion, useReducedMotion } from 'motion/react';
import { github, linkedin } from '../../lib/contact';
import { alt2NavSections } from '../../lib/navigation';
import { useScrollSpy } from '../../lib/useScrollSpy';
import { SPRING } from '../motion/variants';
import { OutArrow } from './OutArrow';

/* ─────────────────────────────────────────────────────────
 * SIDE NAV: MARKER STORYBOARD
 *
 *   scroll  the section under the reading line becomes current: its label
 *           goes ink, and the marker slides down the list to sit beside it
 *           (brisk spring, no overshoot: the travel is one row)
 *   above   before the first section there is no current row, so no marker
 *  reduced  the marker jumps instead of sliding
 * ───────────────────────────────────────────────────────── */

const SECTION_IDS = alt2NavSections.map((section) => section.id);

const WORDMARK = { width: 72, height: 14.3 } as const; // px, duljek.svg scaled to the nav

const ELSEWHERE = [
	{ label: 'LinkedIn', href: linkedin },
	{ label: 'GitHub', href: github },
] as const;

const focusRing =
	'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-400';

function Wordmark() {
	return (
		<a href="#top" aria-label="Duljek, back to top" className={`block w-fit ${focusRing}`}>
			<img
				src="/brand/duljek.svg"
				alt=""
				width={WORDMARK.width}
				height={WORDMARK.height}
				className="block"
			/>
		</a>
	);
}

export function SideNav() {
	const reduceMotion = useReducedMotion();
	const active = useScrollSpy(SECTION_IDS);

	return (
		<>
			{/* lg and up: pinned to the window's top-left, level with the intro. */}
			<header className="fixed top-14 left-10 z-40 hidden flex-col lg:flex">
				<Wordmark />

				<nav aria-label="Sections" className="mt-9">
					<ul className="flex flex-col gap-2.5 text-sm">
						{alt2NavSections.map((section) => {
							const current = section.id === active;
							return (
								<li key={section.id} className="relative">
									{current && (
										<motion.span
											aria-hidden="true"
											layoutId="alt2-nav-marker"
											className="absolute top-1/2 -left-3.5 -mt-0.5 size-1 rounded-full bg-stone-950"
											transition={reduceMotion ? { duration: 0 } : SPRING.brisk}
										/>
									)}
									<a
										href={`#${section.id}`}
										aria-current={current ? 'location' : undefined}
										className={`transition-colors duration-200 ${focusRing} ${
											current ? 'text-stone-950' : 'text-stone-500 hover:text-stone-950'
										}`}
									>
										{section.label}
									</a>
								</li>
							);
						})}
					</ul>
				</nav>

				<span aria-hidden="true" className="my-5 h-px w-6 bg-stone-300" />

				<ul className="flex flex-col gap-2.5 text-sm">
					{ELSEWHERE.map((link) => (
						<li key={link.label}>
							<a
								href={link.href}
								target="_blank"
								rel="noreferrer noopener"
								className={`group inline-flex items-center gap-1 text-stone-500 transition-colors duration-200 hover:text-stone-950 ${focusRing}`}
							>
								{link.label}
								<OutArrow className="opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100" />
							</a>
						</li>
					))}
				</ul>
			</header>

			{/* Below lg there is no room beside the column: the same links sit in a
			    plain row above it. */}
			<header className="mx-auto flex w-full max-w-page items-center justify-between gap-6 px-3 pt-6 lg:hidden">
				<Wordmark />
				<nav aria-label="Sections">
					<ul className="flex gap-4 text-sm">
						{alt2NavSections.map((section) => (
							<li key={section.id}>
								<a
									href={`#${section.id}`}
									className={`text-stone-500 transition-colors duration-200 hover:text-stone-950 ${focusRing}`}
								>
									{section.label}
								</a>
							</li>
						))}
					</ul>
				</nav>
			</header>
		</>
	);
}
