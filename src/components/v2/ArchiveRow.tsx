'use client';

import { motion } from 'motion/react';
import { coversFor, faviconFor } from '../../lib/covers';
import type { Project } from '../../lib/projects';
import { ThumbStack } from './ThumbStack';

const CATEGORY_LABEL = { web: 'Web', product: 'Product' } as const;

interface Props {
	project: Project;
	/* Opens the gallery. Passed for projects with shots and no link of their own. */
	onOpen?: () => void;
}

export function ArchiveRow({ project, onOpen }: Props) {
	const body = (
		<>
			<ThumbStack covers={coversFor(project)} favicon={faviconFor(project)} />
			<span className="flex min-w-0 flex-1 flex-col">
				<span className="text-base font-medium text-stone-800 transition-colors group-hover:text-stone-950">
					{project.title}
				</span>
				<span className="text-sm text-stone-400">{project.date}</span>
			</span>
			{project.category && (
				<span className="hidden shrink-0 rounded-md border border-stone-200 px-1.5 py-0.5 text-xs text-stone-500 sm:block">
					{CATEGORY_LABEL[project.category]}
				</span>
			)}
			{(project.href || onOpen) && (
				<svg
					width={14}
					height={14}
					viewBox="0 0 14 14"
					fill="none"
					aria-hidden="true"
					className="shrink-0 text-stone-300 transition duration-200 group-hover:translate-x-0.5 group-hover:text-stone-700"
				>
					<path
						d={onOpen ? 'M5.5 3.5 9 7l-3.5 3.5' : 'M4.5 9.5l5-5M5 4.5h4.5V9'}
						stroke="currentColor"
						strokeWidth={1.4}
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			)}
		</>
	);

	const className =
		'group flex w-full items-center gap-4 rounded-lg py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-400';
	const motionProps = { initial: 'rest', animate: 'rest', whileHover: 'fan', whileFocus: 'fan' };

	if (project.href) {
		return (
			<motion.a
				href={project.href}
				target="_blank"
				rel="noopener noreferrer"
				className={className}
				{...motionProps}
			>
				{body}
			</motion.a>
		);
	}

	if (onOpen) {
		return (
			<motion.button type="button" onClick={onOpen} className={className} {...motionProps}>
				{body}
			</motion.button>
		);
	}

	return (
		<motion.div className={className} {...motionProps}>
			{body}
		</motion.div>
	);
}
