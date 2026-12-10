'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type ReactNode, useState } from 'react';
import type { Project } from '../../lib/projects';
import { pastWorks, personalProjects } from '../../lib/projects';
import { fadeUp, staggerContainer, viewportOnce } from '../motion/variants';
import { SectionHeading } from '../ui/SectionHeading';
import { ArchiveRow } from './ArchiveRow';
import { type GalleryRequest, ShotGallery } from './ShotGallery';

interface GroupProps {
	title: string;
	description: ReactNode;
	projects: Project[];
	onOpen: (request: GalleryRequest) => void;
}

function ArchiveGroup({ title, description, projects, onOpen }: GroupProps) {
	const reduceMotion = useReducedMotion();

	return (
		<motion.div
			className="flex flex-col gap-3"
			variants={staggerContainer}
			initial={reduceMotion ? 'visible' : 'hidden'}
			whileInView="visible"
			viewport={viewportOnce}
		>
			<motion.div className="px-3" variants={fadeUp}>
				<SectionHeading title={title}>{description}</SectionHeading>
			</motion.div>
			<ul className="flex flex-col divide-y divide-stone-200/70 px-3">
				{projects.map((project) => (
					<motion.li key={project.title} variants={fadeUp}>
						<ArchiveRow
							project={project}
							onOpen={
								!project.href && project.shots?.length
									? () => onOpen({ title: project.title, shots: project.shots ?? [], index: 0 })
									: undefined
							}
						/>
					</motion.li>
				))}
			</ul>
		</motion.div>
	);
}

export function Archive() {
	const [gallery, setGallery] = useState<GalleryRequest | null>(null);

	return (
		<div className="flex flex-col gap-12">
			<ArchiveGroup
				title="Past Works"
				description="Campus and client work from my college years"
				projects={pastWorks}
				onOpen={setGallery}
			/>
			<ArchiveGroup
				title="Personal Projects"
				description={<>Ideas I&rsquo;ve chased on my own time.</>}
				projects={personalProjects}
				onOpen={setGallery}
			/>
			<AnimatePresence>
				{gallery && <ShotGallery request={gallery} onClose={() => setGallery(null)} />}
			</AnimatePresence>
		</div>
	);
}
