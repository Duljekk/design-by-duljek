import data from './projects.json';

export interface Shot {
	src: string;
	srcSet?: string;
	width: number;
	height: number;
	alt: string;
	href?: string;
	/* A shot with no `href` is locked. `expandable` makes it open in a lightbox
	 * instead, showing `full` (a higher-res file) when there is one. */
	expandable?: boolean;
	full?: string;
	/* An mp4 that plays on the card in place of the image; `src` is then its poster
	 * still. Video shots must be `expandable`, since the lightbox is their link. */
	video?: string;
	/* Full-size clip the lightbox plays in place of `video`. */
	fullVideo?: string;
}

/* Past Works are split across a tab strip; every entry there carries one. */
export type ProjectCategory = 'product' | 'web';

/* Recent Works are split into labelled runs; the list orders by this. */
export type WorkGroup = 'framer' | 'product' | 'social';

export const workGroups: readonly { id: WorkGroup; label: string }[] = [
	{ id: 'framer', label: 'Framer Development' },
	{ id: 'product', label: 'Product & Web Design' },
	{ id: 'social', label: 'SaaS Marketing' },
];

export interface Project {
	title: string;
	date: string;
	category?: ProjectCategory;
	group?: WorkGroup;
	href?: string;
	/* Overrides the scraped og:image for this link — a file in public/, used
	 * when the target site publishes none or a poor one. */
	previewImage?: string;
	/* Fraction of the preview card's width the og:image fills. Below 1 it sits
	 * centred and padded — right for logo-style images that look overblown
	 * bleeding edge to edge. */
	previewImageScale?: number;
	/* Pins the preview card's og:image container to this height in px, instead
	 * of deriving it from the image's own aspect ratio. */
	previewImageHeight?: number;
	/* Scales this project's shot card (frame and shell) against the Figma size, where 1 is full size. */
	shotScale?: number;
	shots?: Shot[];
}

/* Single source of truth for both sections, and for the build-time
 * link-preview scraper (scripts/fetch-link-previews.mjs reads the JSON
 * directly, so it stays plain JSON rather than a .ts module). */
export const works = (data.works as Project[]).toSorted(
	(a, b) =>
		workGroups.findIndex((group) => group.id === a.group) -
		workGroups.findIndex((group) => group.id === b.group),
);
/* Cast: TypeScript widens the JSON's `category` strings, which no longer
 * satisfy the ProjectCategory union. */
export const pastWorks = data.pastWorks as Project[];
export const personalProjects: Project[] = data.personalProjects;
