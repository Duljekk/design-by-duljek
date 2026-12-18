import type { Element, ElementContent } from 'hast';
import { defineHastPlugin } from 'satteri';

/* Markdown extensions for blog posts, styled by `.prose` in global.css:
 *
 *   > [!NOTE]                    → <aside class="callout callout-note" role="note">
 *   > Body text.                    with a "Note" title line
 *
 *   ![Alt](./shot.png "Caption") → <figure><button data-zoom><img></button>
 *   (image alone in its paragraph)   <figcaption>Caption</figcaption></figure>
 *
 *   | table |                    → wrapped in <div class="table-scroll">
 *
 * A hast plugin for Astro 7's Sätteri processor, which no longer runs remark
 * plugins. It runs before Astro's image marker, so images keep their optimisation. */

const CALLOUT_TITLES: Record<string, string> = {
	NOTE: 'Note',
	TIP: 'Tip',
	IMPORTANT: 'Important',
	WARNING: 'Warning',
	CAUTION: 'Caution',
};

const CALLOUT_MARKER = /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*\n?/i;

const isBlank = (node: ElementContent) => node.type === 'text' && node.value.trim() === '';

function toCallout(node: Element): Element | undefined {
	const index = node.children.findIndex((child) => !isBlank(child));
	const first = node.children[index];
	if (first?.type !== 'element' || first.tagName !== 'p') return;
	const lead = first.children[0];
	if (lead?.type !== 'text') return;

	const match = lead.value.match(CALLOUT_MARKER);
	if (!match) return;

	const type = match[1].toUpperCase();
	const rest = lead.value.slice(match[0].length);
	const body: ElementContent[] = rest
		? [{ ...lead, value: rest }, ...first.children.slice(1)]
		: first.children.slice(1);

	const title: Element = {
		type: 'element',
		tagName: 'p',
		properties: { className: ['callout-title'] },
		children: [{ type: 'text', value: CALLOUT_TITLES[type] }],
	};

	return {
		type: 'element',
		tagName: 'aside',
		properties: { className: ['callout', `callout-${type.toLowerCase()}`], role: 'note' },
		children: [
			title,
			...(body.length > 0 ? [{ ...first, children: body }] : []),
			...node.children.slice(index + 1).filter((child) => !isBlank(child)),
		],
	};
}

/* The framed image's rendered width: the 681px page, less the Container and
 * .prose gutters (12px a side each) and the frame (7px a side). Without it the
 * srcset would be picked for the full viewport width. */
const FIGURE_SIZES = '(min-width: 681px) 619px, calc(100vw - 62px)';

/* Every image alone in its paragraph becomes a captioned figure. The caption is
 * the image title, or its alt text when there is no title. The image sits in a
 * button that ProseZoom opens in the shot lightbox. */
function toFigure(node: Element): Element | undefined {
	const content = node.children.filter((child) => !isBlank(child));
	const image = content[0];
	if (content.length !== 1 || image.type !== 'element' || image.tagName !== 'img') return;

	const { title, ...rest } = image.properties;
	const properties = { ...rest, sizes: FIGURE_SIZES };
	const alt = typeof properties.alt === 'string' ? properties.alt : '';
	const caption = typeof title === 'string' && title !== '' ? title : alt;

	const zoom: Element = {
		type: 'element',
		tagName: 'button',
		properties: {
			type: 'button',
			className: ['figure-zoom'],
			dataZoom: '',
			ariaLabel: alt ? `Enlarge: ${alt}` : 'Enlarge image',
			ariaHaspopup: 'dialog',
		},
		children: [{ ...image, properties }],
	};

	const children: ElementContent[] = [zoom];
	if (caption) {
		children.push({
			type: 'element',
			tagName: 'figcaption',
			properties: {},
			children: [{ type: 'text', value: caption }],
		});
	}

	return { type: 'element', tagName: 'figure', properties: {}, children };
}

/* Tables scroll sideways inside this box on narrow screens rather than
 * widening the page. */
const tableScroll: Element = {
	type: 'element',
	tagName: 'div',
	properties: { className: ['table-scroll'] },
	children: [],
};

export const prosePlugin = defineHastPlugin({
	name: 'prose',
	element: {
		filter: ['blockquote', 'p', 'table'],
		visit(node, ctx) {
			if (node.tagName === 'table') {
				ctx.wrapNode(node, tableScroll);
				return;
			}
			const replacement = node.tagName === 'blockquote' ? toCallout(node) : toFigure(node);
			if (replacement) ctx.replaceNode(node, replacement);
		},
	},
});
