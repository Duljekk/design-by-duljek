import previewData from './link-previews.json';
import type { Project, Shot } from './projects';

interface Preview {
	image?: string;
	imageWidth?: number;
	imageHeight?: number;
	favicon?: string;
}

const previews = previewData as Record<string, Preview | undefined>;

/* Every image a project can be pictured by, best first: its own shots, then a
 * hand-picked preview image, then the og:image scraped at build time. A project
 * with none of these comes back empty and is shown by its favicon instead. */
export function coversFor(project: Project): Shot[] {
	if (project.shots?.length) return project.shots;

	const preview = project.href ? previews[project.href] : undefined;
	const src = project.previewImage ?? preview?.image;
	if (!src) return [];

	return [
		{
			src,
			width: preview?.imageWidth ?? 1200,
			height: preview?.imageHeight ?? 630,
			alt: project.title,
		},
	];
}

export const faviconFor = (project: Project): string | undefined =>
	project.href ? previews[project.href]?.favicon : undefined;
