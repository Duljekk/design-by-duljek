import type { Project } from '../../lib/projects';

/* An arrow for a row: a chevron for "opens here", a north-east arrow for
 * "leaves the site". */
export function ActionArrow({ project }: { project: Project }) {
	if (!project.shots?.length && !project.href) return null;

	return (
		<svg
			width={14}
			height={14}
			viewBox="0 0 14 14"
			fill="none"
			aria-hidden="true"
			className="shrink-0 text-stone-300 transition duration-200 group-hover:translate-x-0.5 group-hover:text-stone-700"
		>
			<path
				d={project.shots?.length ? 'M5.5 3.5 9 7l-3.5 3.5' : 'M4.5 9.5l5-5M5 4.5h4.5V9'}
				stroke="currentColor"
				strokeWidth={1.4}
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}
