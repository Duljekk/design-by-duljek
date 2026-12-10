'use client';

import { AnimatePresence, type MotionValue, motion } from 'motion/react';
import { coversFor, faviconFor } from '../../lib/covers';
import type { Project } from '../../lib/projects';

/* ─────────────────────────────────────────────────────────
 * CURSOR PREVIEW — a print that rides beside the pointer
 *
 *   show    pointer lands on a row: the print pops in from 92% scale,
 *           leaning 3 degrees
 *   move    it trails the pointer on a spring owned by the list
 *   swap    another row: the picture crossfades, the print stays put
 *   hide    pointer leaves the list: fades and shrinks away
 *
 * A project with no picture shows its favicon on a blank print instead.
 * ───────────────────────────────────────────────────────── */
const PREVIEW = {
	pop: { type: 'spring', visualDuration: 0.25, bounce: 0.2 } as const,
	swap: { duration: 0.18, ease: 'easeOut' } as const,
	lean: -3,
};

interface Props {
	project: Project | null;
	x: MotionValue<number>;
	y: MotionValue<number>;
}

export function CursorPreview({ project, x, y }: Props) {
	const cover = project ? coversFor(project)[0] : undefined;
	const favicon = project ? faviconFor(project) : undefined;

	return (
		<motion.div
			aria-hidden
			className="pointer-events-none absolute top-0 left-0 z-20"
			style={{ x, y }}
		>
			<AnimatePresence>
				{project && (
					<motion.div
						className="relative h-[130px] w-52 overflow-hidden rounded-lg bg-white p-1 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.3)] ring-1 ring-black/10"
						initial={{ opacity: 0, scale: 0.92, rotate: 0 }}
						animate={{ opacity: 1, scale: 1, rotate: PREVIEW.lean }}
						exit={{ opacity: 0, scale: 0.95, transition: PREVIEW.swap }}
						transition={PREVIEW.pop}
					>
						<AnimatePresence initial={false}>
							<motion.span
								key={project.title}
								className="absolute inset-1 flex items-center justify-center overflow-hidden rounded-[5px] bg-stone-100"
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={PREVIEW.swap}
							>
								{cover ? (
									<img
										src={cover.src}
										alt=""
										width={cover.width}
										height={cover.height}
										decoding="async"
										className="size-full object-cover"
									/>
								) : (
									favicon && (
										<img
											src={favicon}
											alt=""
											width={24}
											height={24}
											className="size-6 rounded-sm"
										/>
									)
								)}
							</motion.span>
						</AnimatePresence>
					</motion.div>
				)}
			</AnimatePresence>
		</motion.div>
	);
}
