import { coversFor, faviconFor } from '../../lib/covers';
import { type Project, pastWorks, personalProjects } from '../../lib/projects';
import { SectionHeading } from '../ui/SectionHeading';
import { OutArrow } from './OutArrow';

/* Older work as a ledger: one group per year, newest first, the way the data
 * already runs. Personal projects close it as a last group of their own. */

const CATEGORY_LABEL = { product: 'Product', web: 'Web' } as const;

interface Group {
	label: string;
	projects: Project[];
}

/* A date reads "Feb - Jun 2024" or "Nov 2023 - Aug 2024": the year a project
 * is filed under is the last one mentioned. */
const yearOf = (date: string) => date.match(/\d{4}/g)?.at(-1) ?? '';

function byYear(projects: Project[]): Group[] {
	const groups: Group[] = [];
	for (const project of projects) {
		const label = yearOf(project.date);
		const last = groups.at(-1);
		if (last?.label === label) last.projects.push(project);
		else groups.push({ label, projects: [project] });
	}
	return groups;
}

const linkOf = (project: Project) => project.href ?? project.shots?.[0]?.href;

/* The project's own favicon; failing that a sliver of its cover, then its
 * initial. */
function Mark({ project }: { project: Project }) {
	const favicon = faviconFor(project);
	const cover = coversFor(project)[0];

	return (
		<span className="flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-md bg-stone-100 text-xs font-medium text-stone-600 ring-1 ring-stone-950/10">
			{favicon ? (
				<img src={favicon} alt="" width={14} height={14} loading="lazy" decoding="async" />
			) : cover ? (
				<img
					src={cover.src}
					alt=""
					width={24}
					height={24}
					loading="lazy"
					decoding="async"
					className="size-full object-cover"
				/>
			) : (
				project.title.charAt(0)
			)}
		</span>
	);
}

function Row({ project, personal = false }: { project: Project; personal?: boolean }) {
	const href = linkOf(project);
	const rowClass = 'group -mx-3 flex items-center gap-3 rounded-lg px-3 py-2.5';

	const body = (
		<>
			<Mark project={project} />
			<span className="flex min-w-0 flex-col">
				<span className="flex min-w-0 items-baseline gap-2">
					<span className="truncate font-medium text-stone-900">{project.title}</span>
					{project.category && (
						<span className="shrink-0 text-sm text-stone-500">
							{CATEGORY_LABEL[project.category]}
						</span>
					)}
				</span>
				{personal && <span className="text-sm text-stone-500">{project.date}</span>}
			</span>
			<span className="ml-auto flex shrink-0 items-center gap-2 text-sm text-stone-500 tabular-nums">
				{href && (
					<OutArrow className="-translate-x-1 opacity-0 transition duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
				)}
				{!personal && project.date}
			</span>
		</>
	);

	return (
		<li>
			{href ? (
				<a
					href={href}
					target="_blank"
					rel="noreferrer noopener"
					className={`${rowClass} transition-colors duration-200 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-stone-400`}
				>
					{body}
				</a>
			) : (
				<div className={rowClass}>{body}</div>
			)}
		</li>
	);
}

export function Ledger() {
	const groups = byYear(pastWorks);

	return (
		<div className="flex flex-col gap-6">
			<SectionHeading title="Past Works">
				Campus and client work from my college years
			</SectionHeading>

			<div className="flex flex-col">
				{groups.map((group) => (
					<section
						key={group.label}
						aria-label={group.label}
						className="grid grid-cols-[5rem_1fr] border-t border-stone-200 py-1.5"
					>
						<h3 className="py-2.5 text-sm leading-6 text-stone-500 tabular-nums">{group.label}</h3>
						<ul className="flex min-w-0 flex-col">
							{group.projects.map((project) => (
								<Row key={project.title} project={project} />
							))}
						</ul>
					</section>
				))}

				<section
					aria-label="Personal projects"
					className="grid grid-cols-[5rem_1fr] border-t border-stone-200 py-1.5"
				>
					<h3 className="py-2.5 text-sm leading-6 text-stone-500">Personal</h3>
					<ul className="flex min-w-0 flex-col">
						{personalProjects.map((project) => (
							<Row key={project.title} project={project} personal />
						))}
					</ul>
				</section>
			</div>
		</div>
	);
}
