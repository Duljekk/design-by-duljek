'use client';

import { useDialKit } from 'dialkit';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { seeded } from '../../lib/crossGrid';
import { arrange, type DeskLayout, pickPrints } from '../../lib/desk';
import { works } from '../../lib/projects';
import { fadeUp, staggerContainer, viewportOnce } from '../motion/variants';
import { SectionHeading } from '../ui/SectionHeading';
import { type GalleryRequest, ShotGallery } from '../v2/ShotGallery';
import { DeskPrint } from './DeskPrint';

/* ─────────────────────────────────────────────────────────
 * DESK — STORYBOARD
 *
 * Nine prints of project shots on a dotted desk, free to push around.
 *
 *   before   every print sits in one pile at the centre
 *   enter    once 40% of the desk is on screen the pile is dealt out:
 *            each print springs to a scattered spot, 30ms after the last
 *   drag     a print comes to the top of the pile, lifts 6% with a deeper
 *            shadow, follows the pointer, and can be tossed; the desk's
 *            edges hold it in
 *   click    (no drag) opens that shot in the gallery
 *   deal     Scatter / Tidy / Stack send every print to a new arrangement
 *            on the same spring; Scatter reshuffles on every press
 *
 * Print size, lean and the spring are DialKit values ("Desk" panel), so the
 * feel can be tuned on the page.
 *
 *  reduced motion: deals land instantly, dragging still works
 * ───────────────────────────────────────────────────────── */
const DESK = {
	prints: 9,
	stagger: 0.03, // s between prints in a deal
	seed: 24, // offsets the seeded PRNG so the first scatter looks composed
};

const prints = pickPrints(works, DESK.prints);

const LAYOUTS: { id: DeskLayout; label: string }[] = [
	{ id: 'scatter', label: 'Scatter' },
	{ id: 'tidy', label: 'Tidy' },
	{ id: 'stack', label: 'Stack' },
];

interface Arrangement {
	layout: DeskLayout;
	deal: number;
}

export function Desk() {
	const reduceMotion = useReducedMotion();
	const deskRef = useRef<HTMLDivElement>(null);
	const inView = useInView(deskRef, { once: true, amount: 0.4 });

	const [size, setSize] = useState({ width: 0, height: 0 });
	const [arrangement, setArrangement] = useState<Arrangement>({ layout: 'stack', deal: 0 });
	/* Print indices from the bottom of the pile to the top. */
	const [order, setOrder] = useState(() => prints.map((_, index) => index));
	const [gallery, setGallery] = useState<GalleryRequest | null>(null);

	const dial = useDialKit('Desk', {
		print: {
			width: [168, 110, 210],
			tilt: [8, 0, 24],
			lift: [1.06, 1, 1.2],
		},
		spring: {
			stiffness: [240, 60, 600],
			damping: [22, 6, 60],
		},
	});

	useEffect(() => {
		const desk = deskRef.current;
		if (!desk) return;
		const sync = () => setSize({ width: desk.clientWidth, height: desk.clientHeight });
		sync();
		const observer = new ResizeObserver(sync);
		observer.observe(desk);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (inView) setArrangement({ layout: 'scatter', deal: 1 });
	}, [inView]);

	const placements = useMemo(
		() =>
			arrange(
				arrangement.layout,
				prints.length,
				seeded(DESK.seed + arrangement.deal),
				dial.print.tilt,
			),
		[arrangement, dial.print.tilt],
	);

	const dealTo = (layout: DeskLayout) =>
		setArrangement((current) => ({ layout, deal: current.deal + 1 }));

	const raise = (index: number) =>
		setOrder((current) =>
			current[current.length - 1] === index
				? current
				: [...current.filter((item) => item !== index), index],
		);

	return (
		<motion.div
			className="flex flex-col gap-6"
			variants={staggerContainer}
			initial={reduceMotion ? 'visible' : 'hidden'}
			whileInView="visible"
			viewport={viewportOnce}
		>
			<motion.div className="px-3" variants={fadeUp}>
				<SectionHeading title="Desk">
					Loose shots from the work above. Drag them around, toss them, or click one to open it.
				</SectionHeading>
			</motion.div>

			<motion.div
				className="overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
				variants={fadeUp}
			>
				<div
					ref={deskRef}
					className="relative h-[460px] bg-[radial-gradient(var(--color-stone-200)_1px,transparent_1px)] bg-[size:16px_16px] bg-center"
				>
					{prints.map((print, index) => (
						<DeskPrint
							key={print.shot.src}
							print={print}
							x={placements[index].x * size.width}
							y={placements[index].y * size.height}
							rotate={placements[index].rotate}
							deal={arrangement.deal}
							delay={index * DESK.stagger}
							width={dial.print.width}
							lift={dial.print.lift}
							spring={dial.spring}
							zIndex={order.indexOf(index) + 1}
							instant={Boolean(reduceMotion)}
							deskRef={deskRef}
							onRaise={() => raise(index)}
							onOpen={() =>
								setGallery({ title: print.title, shots: print.shots, index: print.index })
							}
						/>
					))}
				</div>

				<div className="flex items-center justify-between gap-3 border-t border-dashed border-stone-200 px-4 py-2.5">
					<p className="text-sm text-stone-400">{prints.length} prints</p>
					<div className="flex items-center gap-0.5">
						{LAYOUTS.map((layout) => (
							<button
								key={layout.id}
								type="button"
								onClick={() => dealTo(layout.id)}
								aria-pressed={arrangement.layout === layout.id}
								className={`h-8 rounded-lg px-2.5 text-sm transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-stone-400 ${
									arrangement.layout === layout.id
										? 'bg-stone-100 text-stone-900'
										: 'text-stone-500 hover:bg-stone-100 hover:text-stone-900'
								}`}
							>
								{layout.label}
							</button>
						))}
					</div>
				</div>
			</motion.div>

			<AnimatePresence>
				{gallery && <ShotGallery request={gallery} onClose={() => setGallery(null)} />}
			</AnimatePresence>
		</motion.div>
	);
}
