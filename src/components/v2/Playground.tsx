'use client';

import {
	animate,
	type MotionStyle,
	motion,
	useInView,
	useMotionValue,
	useReducedMotion,
} from 'motion/react';
import {
	type CSSProperties,
	type PointerEvent,
	useCallback,
	useEffect,
	useRef,
	useState,
} from 'react';
import { blank, type Cells, COLS, greeting, lineBetween, noise, ROWS } from '../../lib/crossGrid';
import { fadeUp, staggerContainer, viewportOnce } from '../motion/variants';
import { SectionHeading } from '../ui/SectionHeading';

/* ─────────────────────────────────────────────────────────
 * PLAYGROUND — STORYBOARD
 *
 * A field of crosses spelling HELLO that the visitor can draw over.
 *
 *  enter   once 60% of the field is on screen, a ripple rings out from the
 *          centre: crosses swell as the ring passes them (1.6s, easeOut)
 *  hover   crosses within ~3 cells of the pointer swell toward it
 *  press   paints the cell under the pointer in the chosen shade; pressing a
 *          cell that already holds that shade erases it instead, and the rest
 *          of the stroke keeps doing whichever it started with
 *  drag    every cell the pointer crosses, gaps filled in between events
 *
 * The swell is plain CSS (`.cross` in global.css): the pointer and ripple are
 * Motion values written into custom properties on the field, and each cross
 * works out its own distance from them, so nothing re-renders per frame.
 *
 *  reduced motion: no swell, no ripple, drawing only
 * ───────────────────────────────────────────────────────── */
const RIPPLE = {
	reach: COLS, // cells the ring travels, enough to clear the far corners
	transition: { duration: 1.6, ease: 'easeOut' } as const,
};

const OFF = -99; // parks the pointer / ripple far outside the field

const SHADES = [
	'text-stone-200',
	'text-stone-300',
	'text-stone-400',
	'text-stone-600',
	'text-stone-900',
] as const;

const SHADE_NAMES = ['Eraser', 'Light', 'Mid', 'Dark', 'Ink'] as const;

function Cross({ className = '' }: { className?: string }) {
	return (
		<svg viewBox="0 0 10 10" aria-hidden="true" className={`block size-full ${className}`.trim()}>
			<path d="M5 1.25v7.5M1.25 5h7.5" stroke="currentColor" strokeWidth={2.1} />
		</svg>
	);
}

export function Playground() {
	const reduceMotion = useReducedMotion();
	const [cells, setCells] = useState<Cells>(greeting);
	const [brush, setBrush] = useState(4);

	const fieldRef = useRef<HTMLDivElement>(null);
	const stroke = useRef<{ value: number; last: [number, number] } | null>(null);

	const pointerX = useMotionValue(OFF);
	const pointerY = useMotionValue(OFF);
	const wave = useMotionValue(OFF);
	const waveX = useMotionValue(COLS / 2);
	const waveY = useMotionValue(ROWS / 2);

	const inView = useInView(fieldRef, { once: true, amount: 0.6 });

	const ripple = useCallback(
		(x = COLS / 2, y = ROWS / 2) => {
			if (reduceMotion) return;
			waveX.set(x);
			waveY.set(y);
			animate(wave, [0, RIPPLE.reach], {
				...RIPPLE.transition,
				onComplete: () => wave.set(OFF),
			});
		},
		[reduceMotion, wave, waveX, waveY],
	);

	useEffect(() => {
		if (inView) ripple();
	}, [inView, ripple]);

	/* Pointer position in cell units, plus the whole cell it falls in. */
	const locate = (event: PointerEvent<HTMLDivElement>) => {
		const rect = event.currentTarget.getBoundingClientRect();
		const x = ((event.clientX - rect.left) / rect.width) * COLS;
		const y = ((event.clientY - rect.top) / rect.height) * ROWS;
		const cell: [number, number] = [
			Math.min(COLS - 1, Math.max(0, Math.floor(x))),
			Math.min(ROWS - 1, Math.max(0, Math.floor(y))),
		];
		return { x, y, cell };
	};

	const paint = (points: [number, number][], value: number) =>
		setCells((current) => {
			const next = [...current];
			for (const [x, y] of points) next[y * COLS + x] = value;
			return next;
		});

	const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
		if (event.button !== 0) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		const { cell } = locate(event);
		const value = cells[cell[1] * COLS + cell[0]] === brush ? 0 : brush;
		stroke.current = { value, last: cell };
		paint([cell], value);
	};

	const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
		const { x, y, cell } = locate(event);
		if (event.pointerType === 'mouse') {
			pointerX.set(x);
			pointerY.set(y);
		}
		if (!stroke.current) return;
		const [lastX, lastY] = stroke.current.last;
		if (lastX === cell[0] && lastY === cell[1]) return;
		paint(lineBetween(stroke.current.last, cell), stroke.current.value);
		stroke.current.last = cell;
	};

	const endStroke = () => {
		stroke.current = null;
	};

	const handlePointerLeave = () => {
		pointerX.set(OFF);
		pointerY.set(OFF);
	};

	const fieldStyle = {
		'--px': pointerX,
		'--py': pointerY,
		'--wave': wave,
		'--wx': waveX,
		'--wy': waveY,
	} as MotionStyle;

	const actions = [
		{ label: 'Ripple', run: () => ripple(), hidden: reduceMotion },
		{ label: 'Shuffle', run: () => setCells(noise()) },
		{ label: 'Clear', run: () => setCells(blank()) },
		{ label: 'Reset', run: () => setCells(greeting()) },
	];

	return (
		<motion.div
			className="flex flex-col gap-6"
			variants={staggerContainer}
			initial={reduceMotion ? 'visible' : 'hidden'}
			whileInView="visible"
			viewport={viewportOnce}
		>
			<motion.div className="px-3" variants={fadeUp}>
				<SectionHeading title="Playground">
					A canvas of crosses. Press and drag to draw, press a mark again to erase it.
				</SectionHeading>
			</motion.div>

			<motion.div
				className="overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
				variants={fadeUp}
			>
				<div className="p-4 sm:p-6">
					<motion.div
						ref={fieldRef}
						role="img"
						aria-label="Drawing canvas made of crosses. It starts out spelling HELLO."
						className="grid grid-cols-23 cursor-crosshair touch-none select-none"
						style={fieldStyle}
						onPointerDown={handlePointerDown}
						onPointerMove={handlePointerMove}
						onPointerUp={endStroke}
						onPointerCancel={endStroke}
						onPointerLeave={handlePointerLeave}
					>
						{cells.map((level, i) => (
							<span
								// biome-ignore lint/suspicious/noArrayIndexKey: cells are fixed grid positions
								key={i}
								className={`cross aspect-square p-[12%] ${SHADES[level]}`}
								style={
									{
										'--cx': (i % COLS) + 0.5,
										'--cy': Math.floor(i / COLS) + 0.5,
									} as CSSProperties
								}
							>
								<Cross />
							</span>
						))}
					</motion.div>
				</div>

				<div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-stone-200 px-3 py-2.5 sm:px-4">
					<fieldset className="flex items-center gap-1">
						<legend className="sr-only">Shade</legend>
						{SHADES.map((shade, level) => (
							<button
								key={shade}
								type="button"
								onClick={() => setBrush(level)}
								aria-pressed={brush === level}
								aria-label={SHADE_NAMES[level]}
								title={SHADE_NAMES[level]}
								className={`flex size-8 items-center justify-center rounded-lg transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-stone-400 ${
									brush === level
										? 'bg-stone-100 ring-1 ring-stone-300'
										: 'hover:bg-stone-100 active:scale-95'
								}`}
							>
								<span className={`block size-3.5 ${shade}`}>
									<Cross />
								</span>
							</button>
						))}
					</fieldset>

					<div className="flex items-center gap-0.5">
						{actions
							.filter((action) => !action.hidden)
							.map((action) => (
								<button
									key={action.label}
									type="button"
									onClick={action.run}
									className="h-8 rounded-lg px-2.5 text-sm text-stone-500 transition hover:bg-stone-100 hover:text-stone-900 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-stone-400"
								>
									{action.label}
								</button>
							))}
					</div>
				</div>
			</motion.div>
		</motion.div>
	);
}
