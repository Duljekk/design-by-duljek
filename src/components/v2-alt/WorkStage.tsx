'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { coversFor } from '../../lib/covers';
import { type Project, works } from '../../lib/projects';
import { fadeUp, staggerContainer, viewportOnce } from '../motion/variants';
import { BlurImage } from '../ui/BlurImage';
import { SectionHeading } from '../ui/SectionHeading';
import { type GalleryRequest, ShotGallery } from '../v2/ShotGallery';
import { ActionArrow } from './ActionArrow';
import { ProjectAction } from './ProjectAction';

/* ─────────────────────────────────────────────────────────
 * WORK STAGE — STORYBOARD
 *
 * One large frame with the list of projects beneath it. The list is the
 * control: whichever row the pointer or keyboard focus is on is on stage.
 *
 *   rest     first project on stage, its row highlighted
 *   move     pointer or focus lands on another row: the highlight glides
 *            to it (one shared layer, never a second one), and the stage
 *            crossfades to that project, the incoming shot settling from
 *            1.03 scale
 *   press    the stage or a row: opens the project's shots, or its site
 *            when it has none
 *
 *  reduced motion: highlight jumps, plain crossfade
 * ───────────────────────────────────────────────────────── */
const STAGE = {
	glide: { type: 'spring', visualDuration: 0.25, bounce: 0.12 } as const,
	swap: { duration: 0.35, ease: 'easeOut' } as const,
	settleFrom: 1.03, // scale the incoming shot eases down from
};

const isLocked = (project: Project) =>
	Boolean(project.shots?.every((shot) => !shot.href && !shot.expandable));

export function WorkStage() {
	const reduceMotion = useReducedMotion();
	const [active, setActive] = useState(0);
	const [gallery, setGallery] = useState<GalleryRequest | null>(null);

	const project = works[active];
	const cover = coversFor(project)[0];

	const open = (target: Project) =>
		setGallery({ title: target.title, shots: target.shots ?? [], index: 0 });

	return (
		<motion.div
			className="flex flex-col gap-6"
			variants={staggerContainer}
			initial={reduceMotion ? 'visible' : 'hidden'}
			whileInView="visible"
			viewport={viewportOnce}
		>
			<motion.div className="px-3" variants={fadeUp}>
				<SectionHeading title="Recent Works">
					Things I&rsquo;ve designed and built at{' '}
					<span className="font-medium text-stone-800">Morva Labs</span>
				</SectionHeading>
			</motion.div>

			<motion.div variants={fadeUp}>
				<ProjectAction
					project={project}
					onOpen={() => open(project)}
					label={project.shots?.length ? `Open ${project.title} shots` : `Visit ${project.title}`}
					className="group block w-full rounded-2xl bg-stone-100 p-1.5 text-left ring-1 ring-black/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400"
				>
					<span className="relative block aspect-[16/10] overflow-hidden rounded-[10px] bg-stone-200">
						<AnimatePresence initial={false}>
							{cover && (
								<motion.span
									key={cover.src}
									className="absolute inset-0"
									initial={{ opacity: 0, scale: reduceMotion ? 1 : STAGE.settleFrom }}
									animate={{ opacity: 1, scale: 1 }}
									exit={{ opacity: 0 }}
									transition={STAGE.swap}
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

						{isLocked(project) && (
							<span className="absolute top-2.5 left-2.5 rounded-md bg-white/85 px-1.5 py-0.5 text-xs font-medium text-stone-600 backdrop-blur">
								Private
							</span>
						)}

						<span className="absolute right-2.5 bottom-2.5 translate-y-1 rounded-md bg-white/90 px-2 py-1 text-xs font-medium text-stone-800 opacity-0 shadow-sm backdrop-blur transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
							{project.shots?.length ? 'Open shots' : 'Visit site'}
						</span>
					</span>
				</ProjectAction>
			</motion.div>

			<motion.ul className="flex flex-col" variants={fadeUp}>
				{works.map((item, index) => {
					const isActive = index === active;
					const shotCount = item.shots?.length ?? 0;
					return (
						<li key={item.title}>
							<ProjectAction
								project={item}
								onOpen={() => open(item)}
								onActivate={() => setActive(index)}
								className="group relative flex h-11 w-full items-center gap-3 rounded-lg px-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400"
							>
								{isActive && (
									<motion.span
										layoutId="work-stage-highlight"
										aria-hidden
										className="absolute inset-0 rounded-lg bg-stone-100"
										transition={reduceMotion ? { duration: 0 } : STAGE.glide}
									/>
								)}
								<span
									className={`relative text-base font-medium transition-colors ${
										isActive ? 'text-stone-950' : 'text-stone-500'
									}`}
								>
									{item.title}
								</span>
								{shotCount > 1 && (
									<span className="relative text-sm text-stone-400 tabular-nums">
										{shotCount} shots
									</span>
								)}
								<span className="relative ml-auto text-sm text-stone-400 tabular-nums">
									{item.date}
								</span>
								<span className="relative">
									<ActionArrow project={item} />
								</span>
							</ProjectAction>
						</li>
					);
				})}
			</motion.ul>

			<AnimatePresence>
				{gallery && <ShotGallery request={gallery} onClose={() => setGallery(null)} />}
			</AnimatePresence>
		</motion.div>
	);
}
