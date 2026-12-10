'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { coversFor } from '../../lib/covers';
import type { Project } from '../../lib/projects';
import { BlurImage } from '../ui/BlurImage';

/* ─────────────────────────────────────────────────────────
 * WORK CARD — FLIP-THROUGH STORYBOARD
 *
 *   rest    first shot in a padded stone frame
 *  hover    frame lifts 2px, image eases up to 1.03 scale;
 *           a project with several shots starts flipping through them,
 *           one every 1.1s, crossfading in place, with dots showing where
 *           in the set it is
 *  leave    flipping stops and the card returns to its first shot
 *
 *  reduced motion: no flipping, no scale
 * ───────────────────────────────────────────────────────── */
const FLIP = {
	everyMs: 1100,
	fade: { duration: 0.35, ease: 'easeOut' } as const,
};

interface Props {
	project: Project;
	/* Opens the gallery on the shot currently showing. Only passed for projects
	 * that have shots; a project that only links out is a plain link. */
	onOpen?: (index: number) => void;
}

export function WorkCard({ project, onOpen }: Props) {
	const reduceMotion = useReducedMotion();
	const covers = coversFor(project);
	const [hovered, setHovered] = useState(false);
	const [index, setIndex] = useState(0);

	const flips = covers.length > 1 && !reduceMotion;
	const locked = Boolean(project.shots?.every((shot) => !shot.href && !shot.expandable));

	useEffect(() => {
		if (!hovered || !flips) return;
		const id = window.setInterval(
			() => setIndex((current) => (current + 1) % covers.length),
			FLIP.everyMs,
		);
		return () => window.clearInterval(id);
	}, [hovered, flips, covers.length]);

	const cover = covers[index] ?? covers[0];

	const frame = (
		<>
			<span className="relative block aspect-[16/10] overflow-hidden rounded-[10px] bg-stone-200">
				<span className="block size-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
					<AnimatePresence initial={false}>
						{cover && (
							<motion.span
								key={cover.src}
								className="absolute inset-0"
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={FLIP.fade}
							>
								<BlurImage
									src={cover.src}
									srcSet={cover.srcSet}
									alt={cover.alt}
									width={cover.width}
									height={cover.height}
								/>
							</motion.span>
						)}
					</AnimatePresence>
				</span>

				{locked && (
					<span className="absolute top-2.5 left-2.5 rounded-md bg-white/85 px-1.5 py-0.5 text-xs font-medium text-stone-600 backdrop-blur">
						Private
					</span>
				)}

				{covers.length > 1 && (
					<span
						aria-hidden
						className="absolute inset-x-0 bottom-2.5 flex justify-center gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
					>
						{covers.map((item, i) => (
							<span
								key={item.src}
								className={`h-1 rounded-full bg-white shadow-[0_0_2px_rgba(0,0,0,0.3)] transition-all duration-300 ${
									i === index ? 'w-3 opacity-100' : 'w-1 opacity-60'
								}`}
							/>
						))}
					</span>
				)}
			</span>
		</>
	);

	const frameClass =
		'group block rounded-2xl bg-stone-100 p-1.5 ring-1 ring-black/[0.06] transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400 motion-reduce:hover:translate-y-0';

	const hoverHandlers = {
		onPointerEnter: () => setHovered(true),
		onPointerLeave: () => {
			setHovered(false);
			setIndex(0);
		},
	};

	return (
		<article className="flex flex-col gap-3">
			{onOpen ? (
				<button
					type="button"
					onClick={() => onOpen(index)}
					aria-label={`Open ${project.title} shots`}
					className={`${frameClass} w-full cursor-zoom-in text-left`}
					{...hoverHandlers}
				>
					{frame}
				</button>
			) : (
				<a
					href={project.href}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={`Visit ${project.title}`}
					className={frameClass}
					{...hoverHandlers}
				>
					{frame}
				</a>
			)}

			<div className="flex items-baseline justify-between gap-3 px-1">
				<h3 className="text-base font-medium text-stone-900">{project.title}</h3>
				<p className="shrink-0 text-sm text-stone-400 tabular-nums">{project.date}</p>
			</div>
		</article>
	);
}
