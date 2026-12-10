'use client';

import { AnimatePresence, motion, type Transition, useReducedMotion } from 'motion/react';
import { type KeyboardEvent, useEffect, useRef, useState } from 'react';
import type { Shot } from '../../lib/projects';
import { BlurImage } from '../ui/BlurImage';

/* ─────────────────────────────────────────────────────────
 * SHOT GALLERY — STORYBOARD
 *
 * A native modal <dialog>, so focus is trapped and the page behind is inert
 * for free. It fills the viewport transparently and draws its own scrim, so
 * the scrim can fade with Motion (a ::backdrop cannot).
 *
 *    0ms   scrim fades in, panel rises 12px and scales 0.98 → 1
 *  step    ←/→, the side buttons or a thumbnail: the shot slides 40px in
 *          the direction of travel while the previous one slides out
 *  close   Escape, the scrim or ×: panel and scrim fade out, then focus goes
 *          back to whatever opened the gallery
 *
 *  reduced motion: no travel or scale, fades only
 * ───────────────────────────────────────────────────────── */
const GALLERY = {
	scrim: { duration: 0.2, ease: 'easeOut' } as Transition,
	panel: { type: 'spring', visualDuration: 0.4, bounce: 0.1 } as Transition,
	slide: { type: 'spring', visualDuration: 0.4, bounce: 0 } as Transition,
	fade: { duration: 0.15, ease: 'easeOut' } as Transition,
	travel: 40, // px a shot slides in and out by
};

const PRIVATE_NOTE = "This one's private. Want to see it? Just ask me directly.";

export interface GalleryRequest {
	title: string;
	shots: Shot[];
	index: number;
}

interface Props {
	request: GalleryRequest;
	onClose: () => void;
}

function linkLabel(href: string) {
	return href.includes('dribbble.com') ? 'View on Dribbble' : 'Open case study';
}

export function ShotGallery({ request, onClose }: Props) {
	const { title, shots } = request;
	const reduceMotion = useReducedMotion();
	const dialogRef = useRef<HTMLDialogElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const [[index, direction], setPage] = useState<[number, number]>([request.index, 0]);

	const shot = shots[index];
	const many = shots.length > 1;

	useEffect(() => {
		const opener = document.activeElement as HTMLElement | null;
		const root = document.documentElement;
		const overflow = root.style.overflow;

		dialogRef.current?.showModal();
		/* showModal() lands on the first focusable element, which is the
		 * full-screen scrim; the visible close button is the useful start. */
		closeRef.current?.focus();
		root.style.overflow = 'hidden';

		return () => {
			root.style.overflow = overflow;
			opener?.focus();
		};
	}, []);

	const go = (step: 1 | -1) =>
		setPage(([current]) => [(current + step + shots.length) % shots.length, step]);

	const jump = (next: number) => setPage(([current]) => [next, next > current ? 1 : -1]);

	const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
		if (!many) return;
		if (event.key === 'ArrowRight') go(1);
		if (event.key === 'ArrowLeft') go(-1);
	};

	const travel = reduceMotion ? 0 : GALLERY.travel;
	const slide = {
		enter: (dir: number) => ({ opacity: 0, x: dir * travel }),
		center: { opacity: 1, x: 0 },
		exit: (dir: number) => ({ opacity: 0, x: dir * -travel }),
	};

	return (
		<motion.dialog
			ref={dialogRef}
			aria-label={`${title} shots`}
			onCancel={(event) => {
				event.preventDefault();
				onClose();
			}}
			onKeyDown={handleKeyDown}
			className="fixed inset-0 m-0 size-full max-h-none max-w-none bg-transparent p-0 backdrop:bg-transparent open:flex open:items-center open:justify-center"
		>
			<motion.button
				type="button"
				tabIndex={-1}
				aria-label="Close gallery"
				onClick={onClose}
				className="absolute inset-0 cursor-default bg-stone-950/60 backdrop-blur-[3px]"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				transition={GALLERY.scrim}
			/>

			<motion.div
				className="relative flex w-[min(100%-2rem,calc((100dvh-15rem)*1.6))] flex-col gap-4"
				initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
				animate={{ opacity: 1, y: 0, scale: 1 }}
				exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.99 }}
				transition={reduceMotion ? GALLERY.fade : GALLERY.panel}
			>
				<div className="flex items-center justify-between gap-4">
					<p className="flex items-baseline gap-2 text-sm">
						<span className="font-medium text-stone-100">{title}</span>
						{many && (
							<span className="text-stone-400 tabular-nums">
								{index + 1} / {shots.length}
							</span>
						)}
					</p>
					<button
						type="button"
						onClick={onClose}
						aria-label="Close"
						ref={closeRef}
						className="flex size-8 items-center justify-center rounded-full bg-white/10 text-stone-200 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-300"
					>
						<svg width={12} height={12} viewBox="0 0 12 12" fill="none" aria-hidden="true">
							<path
								d="M2.5 2.5l7 7m0-7l-7 7"
								stroke="currentColor"
								strokeWidth={1.5}
								strokeLinecap="round"
							/>
						</svg>
					</button>
				</div>

				<div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-stone-900 ring-1 ring-white/10">
					<AnimatePresence initial={false} custom={direction}>
						<motion.div
							key={index}
							custom={direction}
							variants={slide}
							initial="enter"
							animate="center"
							exit="exit"
							transition={reduceMotion ? GALLERY.fade : GALLERY.slide}
							className="absolute inset-0"
						>
							<BlurImage
								src={shot.expandable && shot.full ? shot.full : shot.src}
								srcSet={shot.expandable && shot.full ? undefined : shot.srcSet}
								alt={shot.alt}
								width={shot.width}
								height={shot.height}
							/>
						</motion.div>
					</AnimatePresence>

					{many && (
						<>
							<StepButton side="left" onClick={() => go(-1)} />
							<StepButton side="right" onClick={() => go(1)} />
						</>
					)}
				</div>

				<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<p className="text-sm text-stone-300">
						{shot.href || shot.expandable ? shot.alt : PRIVATE_NOTE}
					</p>
					{shot.href && (
						<a
							href={shot.href}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex h-8 w-fit shrink-0 items-center rounded-lg bg-white px-3 text-sm font-medium text-stone-900 transition-colors hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-300"
						>
							{linkLabel(shot.href)}
						</a>
					)}
				</div>

				{many && (
					<ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
						{shots.map((item, i) => (
							<li key={item.src} className="shrink-0">
								<button
									type="button"
									onClick={() => jump(i)}
									aria-label={`Show ${item.alt}`}
									aria-current={i === index ? 'true' : undefined}
									className={`block h-10 w-16 overflow-hidden rounded-md ring-1 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-300 ${
										i === index
											? 'opacity-100 ring-white/70'
											: 'opacity-45 ring-white/10 hover:opacity-80'
									}`}
								>
									<img
										src={item.src}
										alt=""
										width={64}
										height={40}
										loading="lazy"
										className="size-full object-cover"
									/>
								</button>
							</li>
						))}
					</ul>
				)}
			</motion.div>
		</motion.dialog>
	);
}

function StepButton({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
	return (
		<button
			type="button"
			onClick={onClick}
			aria-label={side === 'left' ? 'Previous shot' : 'Next shot'}
			className={`absolute top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-stone-800 shadow-sm backdrop-blur transition hover:bg-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-300 ${
				side === 'left' ? 'left-3' : 'right-3'
			}`}
		>
			<svg
				width={14}
				height={14}
				viewBox="0 0 14 14"
				fill="none"
				aria-hidden="true"
				className={side === 'left' ? 'rotate-180' : ''}
			>
				<path
					d="M5.5 3.5 9 7l-3.5 3.5"
					stroke="currentColor"
					strokeWidth={1.5}
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		</button>
	);
}
