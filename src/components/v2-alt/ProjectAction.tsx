import type { ReactNode } from 'react';
import type { Project } from '../../lib/projects';

interface Props {
	project: Project;
	className: string;
	children: ReactNode;
	/* Opens the project's shots. Used whenever the project has any. */
	onOpen: () => void;
	/* Pointer or keyboard focus has landed on this project. */
	onActivate?: () => void;
	label?: string;
}

/* The right element for whatever a project does when chosen: a button that
 * opens its shots, a link to where it lives, or plain text when it has
 * neither. Callers style and fill it; this only picks the semantics. */
export function ProjectAction({ project, className, children, onOpen, onActivate, label }: Props) {
	const shared = { className, onPointerEnter: onActivate, onFocus: onActivate };

	if (project.shots?.length) {
		return (
			<button type="button" onClick={onOpen} aria-label={label} {...shared}>
				{children}
			</button>
		);
	}

	if (project.href) {
		return (
			<a
				href={project.href}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={label}
				{...shared}
			>
				{children}
			</a>
		);
	}

	return <div {...shared}>{children}</div>;
}
