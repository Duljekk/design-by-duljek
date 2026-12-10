export interface NavSection {
	id: string;
	label: string;
}

/* The V2 page's sections, in page order. The ids are the anchors on the page's
 * <section> elements, so the nav and the page cannot drift apart. */
export const navSections = [
	{ id: 'work', label: 'Work' },
	{ id: 'playground', label: 'Playground' },
	{ id: 'archive', label: 'Archive' },
	{ id: 'tools', label: 'Tools' },
	{ id: 'contact', label: 'Contact' },
] as const satisfies readonly NavSection[];

export type NavSectionId = (typeof navSections)[number]['id'];

/* The same contract for the V2-alt page. */
export const altNavSections = [
	{ id: 'work', label: 'Work' },
	{ id: 'desk', label: 'Desk' },
	{ id: 'archive', label: 'Archive' },
	{ id: 'tools', label: 'Tools' },
	{ id: 'contact', label: 'Contact' },
] as const satisfies readonly NavSection[];

/* And for the V2-alt-2 page. */
export const alt2NavSections = [
	{ id: 'work', label: 'Work' },
	{ id: 'feel', label: 'Feel' },
	{ id: 'archive', label: 'Archive' },
	{ id: 'tools', label: 'Tools' },
	{ id: 'contact', label: 'Contact' },
] as const satisfies readonly NavSection[];
