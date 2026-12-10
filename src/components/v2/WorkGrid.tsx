'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { works } from '../../lib/projects';
import { fadeUp, staggerContainer, viewportOnce } from '../motion/variants';
import { SectionHeading } from '../ui/SectionHeading';
import { type GalleryRequest, ShotGallery } from './ShotGallery';
import { WorkCard } from './WorkCard';

export function WorkGrid() {
	const reduceMotion = useReducedMotion();
	const [gallery, setGallery] = useState<GalleryRequest | null>(null);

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

			<motion.div
				className="grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2"
				variants={staggerContainer}
			>
				{works.map((project) => (
					<motion.div key={project.title} variants={fadeUp}>
						<WorkCard
							project={project}
							onOpen={
								project.shots?.length
									? (index) =>
											setGallery({ title: project.title, shots: project.shots ?? [], index })
									: undefined
							}
						/>
					</motion.div>
				))}
			</motion.div>

			<AnimatePresence>
				{gallery && <ShotGallery request={gallery} onClose={() => setGallery(null)} />}
			</AnimatePresence>
		</motion.div>
	);
}
