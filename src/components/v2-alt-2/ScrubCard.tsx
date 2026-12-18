'use client';

import { type KeyboardEvent, type PointerEvent, type ReactNode, useRef, useState } from 'react';
import { mailto } from '../../lib/contact';
import { coversFor } from '../../lib/covers';
import type { Project, Shot } from '../../lib/projects';
import { BlurImage } from '../ui/BlurImage';
import type { LightboxRequest } from '../ui/ShotLightbox';
import { OutArrow } from './OutArrow';

/* ─────────────────────────────────────────────────────────
 * SCRUB CARD: INTERACTION STORYBOARD
 *
 * A project's shots are stacked in one frame. The strip of segments under the
 * frame is both the count and the map: each segment owns the slice of the
 * frame directly above it.
 *
 *   rest      cover showing, first segment inked
 *   approach  pointer or focus arrives: the other shots mount and start
 *             loading behind the cover
 *   scrub     pointer moves across the frame: the slice it is over picks the
 *             shot, which fades in over the ones before it (150ms)
 *   leave     the frame keeps the shot it was left on, so the press that
 *             follows opens the one being looked at
 *   keys      ← → step through the shots while the frame has focus
 *   segment   a press on a segment jumps straight to its shot (touch has no
 *             hover to scrub with)
 *
 * Shots layer upward: every shot at or below the current one stays opaque, so
 * a fade never passes through an empty frame.
 * ───────────────────────────────────────────────────────── */

const PRIVATE_NOTE = "This one's private. Want to see it? Just ask me directly.";

const frameClass =
	'group relative block aspect-16/10 w-full overflow-hidden rounded-md bg-stone-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400';

const chipClass =
	'absolute top-3 right-3 inline-flex items-center gap-1 rounded-md bg-bone-white px-2 py-1 text-xs font-medium text-stone-900 shadow-sm shadow-stone-950/20';

const revealClass =
	'translate-y-1 opacity-0 transition duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100';

const hostOf = (href: string) =>
	href.startsWith('/') ? 'Case study' : new URL(href).hostname.replace(/^www\./, '');

interface Props {
	project: Project;
	onExpand: (request: LightboxRequest) => void;
}

export function ScrubCard({ project, onExpand }: Props) {
	const covers = coversFor(project);
	const [active, setActive] = useState(0);
	const [armed, setArmed] = useState(false);
	const frameRef = useRef<HTMLButtonElement>(null);

	const shot: Shot | undefined = covers[active];
	const many = covers.length > 1;
	const href = shot?.href ?? project.href;
	const position = many ? `, shot ${active + 1} of ${covers.length}` : '';

	const scrub = (event: PointerEvent<HTMLElement>) => {
		if (!many || event.pointerType !== 'mouse') return;
		const rect = event.currentTarget.getBoundingClientRect();
		const slice = Math.floor(((event.clientX - rect.left) / rect.width) * covers.length);
		setActive(Math.min(covers.length - 1, Math.max(0, slice)));
	};

	const step = (event: KeyboardEvent<HTMLElement>) => {
		if (!many) return;
		const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
		if (!delta) return;
		event.preventDefault();
		setArmed(true);
		setActive((current) => Math.min(covers.length - 1, Math.max(0, current + delta)));
	};

	const arm = () => setArmed(true);
	const handlers = { onPointerEnter: arm, onPointerMove: scrub, onFocus: arm, onKeyDown: step };

	const layers: ReactNode = (
		<>
			{covers.map(
				(cover, index) =>
					(index === 0 || armed) && (
						/* Each shot keeps its own proportions and is centred on the frame:
						 * a 16:10 shot fills it, a wider link preview sits on the mat
						 * with nothing cropped off its sides. */
						<span
							key={cover.src}
							className={`absolute inset-x-0 top-1/2 -translate-y-1/2 transition-opacity duration-150 ease-out ${
								index <= active ? 'opacity-100' : 'opacity-0'
							}`}
							style={{ aspectRatio: `${cover.width} / ${cover.height}` }}
						>
							<BlurImage
								src={cover.src}
								srcSet={cover.srcSet}
								alt=""
								width={cover.width}
								height={cover.height}
							/>
						</span>
					),
			)}
			{/* Shots with a light ground would otherwise bleed into the page. */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-stone-950/10 ring-inset"
			/>
		</>
	);

	let frame: ReactNode;

	if (href) {
		frame = (
			<a
				href={href}
				target="_blank"
				rel="noreferrer noopener"
				aria-label={`${project.title}: ${shot?.alt ?? project.title}${position}. Opens ${hostOf(href)}`}
				className={frameClass}
				{...handlers}
			>
				{layers}
				<span className={`${chipClass} ${revealClass}`}>
					{hostOf(href)}
					<OutArrow />
				</span>
			</a>
		);
	} else if (shot?.expandable) {
		frame = (
			<button
				ref={frameRef}
				type="button"
				aria-label={`${project.title}: ${shot.alt}${position}. Expand`}
				className={`${frameClass} cursor-zoom-in`}
				onClick={() => frameRef.current && onExpand({ shot, source: frameRef.current })}
				{...handlers}
			>
				{layers}
				<span className={`${chipClass} ${revealClass}`}>Expand</span>
			</button>
		);
	} else {
		frame = (
			<a
				href={mailto}
				aria-label={`${project.title}${position}. ${PRIVATE_NOTE} Opens an email`}
				className={frameClass}
				{...handlers}
			>
				{layers}
				<span className={chipClass}>Private</span>
				<span
					className={`absolute inset-x-3 bottom-3 rounded-md bg-stone-950/90 px-3 py-2 text-sm text-stone-100 ${revealClass}`}
				>
					{PRIVATE_NOTE}
				</span>
			</a>
		);
	}

	return (
		<article className="flex flex-col">
			{frame}

			{/* Always present, so a single-shot card keeps the same rhythm as its
			    neighbour in the row. */}
			<div className="mt-2 flex h-3 items-center gap-1">
				{many &&
					covers.map((cover, index) => (
						<button
							key={cover.src}
							type="button"
							tabIndex={-1}
							aria-label={`Show shot ${index + 1} of ${covers.length}`}
							aria-pressed={index === active}
							className="group/segment flex h-3 flex-1 items-center"
							onClick={() => {
								setArmed(true);
								setActive(index);
							}}
						>
							<span
								className={`block h-0.5 w-full rounded-full transition-colors duration-150 ${
									index === active
										? 'bg-stone-900'
										: 'bg-stone-200 group-hover/segment:bg-stone-400'
								}`}
							/>
						</button>
					))}
			</div>

			<div className="mt-1.5 flex items-baseline justify-between gap-4">
				<h3 className="text-base font-medium text-stone-900">{project.title}</h3>
				<p className="shrink-0 text-sm text-stone-500 tabular-nums">{project.date}</p>
			</div>
		</article>
	);
}
