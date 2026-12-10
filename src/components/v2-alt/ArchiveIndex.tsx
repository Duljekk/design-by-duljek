'use client';

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { type PointerEvent, type ReactNode, useState } from 'react';
import { type Project, pastWorks, personalProjects } from '../../lib/projects';
import { useCanHover } from '../../lib/useCanHover';
import { fadeUp, staggerContainer, viewportOnce } from '../motion/variants';
import { SectionHeading } from '../ui/SectionHeading';
import { type GalleryRequest, ShotGallery } from '../v2/ShotGallery';
import { ActionArrow } from './ActionArrow';
import { CursorPreview } from './CursorPreview';
import { ProjectAction } from './ProjectAction';

/* ─────────────────────────────────────────────────────────
 * ARCHIVE INDEX — STORYBOARD
 *
 * Older work as a plain index, one line each. The pictures stay out of the
 * way until asked for.
 *
 *   rest    every row at full strength
 *   hover   the row under the pointer stays, the others fall back to 40%;
 *           a print of the project appears beside the pointer and trails
 *           it (see CursorPreview)
 *   leave   rows return, the print fades
 *
 * Touch and reduced motion get the list alone: no print, no trailing.
 * ───────────────────────────────────────────────────────── */
const TRAIL = {
	spring: { stiffness: 380, damping: 32 },
	offset: { x: 28, y: -65 }, // px from the pointer to the print's top-left corner
};

const CATEGORY_LABEL = { web: 'Web', product: 'Product' } as const;

interface Group {
	title: string;
	description: ReactNode;
	projects: Project[];
}

const GROUPS: Group[] = [
	{
		title: 'Past Works',
		description: 'Campus and client work from my college years',
		projects: pastWorks,
	},
	{
		title: 'Personal Projects',
		description: <>Ideas I&rsquo;ve chased on my own time.</>,
		projects: personalProjects,
	},
];

export function ArchiveIndex() {
	const reduceMotion = useReducedMotion();
	const canHover = useCanHover();
	const [hovered, setHovered] = useState<Project | null>(null);
	const [gallery, setGallery] = useState<GalleryRequest | null>(null);

	const pointerX = useMotionValue(0);
	const pointerY = useMotionValue(0);
	const trailX = useSpring(pointerX, TRAIL.spring);
	const trailY = useSpring(pointerY, TRAIL.spring);

	const showPreview = canHover && !reduceMotion;

	const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
		if (!showPreview) return;
		const rect = event.currentTarget.getBoundingClientRect();
		const x = event.clientX - rect.left + TRAIL.offset.x;
		const y = event.clientY - rect.top + TRAIL.offset.y;
		pointerX.set(x);
		pointerY.set(y);
		/* Arriving from outside: start at the pointer rather than flying in from
		 * wherever the print was last left. */
		if (!hovered) {
			trailX.jump(x);
			trailY.jump(y);
		}
	};

	return (
		<div
			className="relative flex flex-col gap-12"
			onPointerMove={handlePointerMove}
			onPointerLeave={() => setHovered(null)}
		>
			{GROUPS.map((group) => (
				<motion.div
					key={group.title}
					className="flex flex-col gap-3"
					variants={staggerContainer}
					initial={reduceMotion ? 'visible' : 'hidden'}
					whileInView="visible"
					viewport={viewportOnce}
				>
					<motion.div className="px-3" variants={fadeUp}>
						<SectionHeading title={group.title}>{group.description}</SectionHeading>
					</motion.div>

					<motion.ul
						className="group/list flex flex-col divide-y divide-stone-200/70 px-3"
						variants={fadeUp}
						onPointerLeave={() => setHovered(null)}
					>
						{group.projects.map((project) => (
							<li key={project.title}>
								<ProjectAction
									project={project}
									onOpen={() =>
										setGallery({ title: project.title, shots: project.shots ?? [], index: 0 })
									}
									onActivate={() => setHovered(project)}
									className="group flex min-h-12 w-full items-center gap-4 rounded-sm py-3 text-left transition-opacity duration-200 group-hover/list:opacity-40 hover:opacity-100! focus-visible:opacity-100! focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-400"
								>
									<span className="flex min-w-0 flex-1 flex-col">
										<span className="text-base font-medium text-stone-800">{project.title}</span>
										{!project.category && (
											<span className="text-sm text-stone-400">{project.date}</span>
										)}
									</span>
									{project.category && (
										<>
											<span className="shrink-0 text-sm text-stone-400">
												{CATEGORY_LABEL[project.category]}
											</span>
											<span className="w-36 shrink-0 text-right text-sm text-stone-400 tabular-nums">
												{project.date}
											</span>
										</>
									)}
									<ActionArrow project={project} />
								</ProjectAction>
							</li>
						))}
					</motion.ul>
				</motion.div>
			))}

			{showPreview && <CursorPreview project={hovered} x={trailX} y={trailY} />}

			<AnimatePresence>
				{gallery && <ShotGallery request={gallery} onClose={() => setGallery(null)} />}
			</AnimatePresence>
		</div>
	);
}
