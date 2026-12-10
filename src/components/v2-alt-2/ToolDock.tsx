'use client';

import { useDialKit } from 'dialkit';
import {
	AnimatePresence,
	type MotionValue,
	motion,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
} from 'motion/react';
import { type PointerEvent, useState } from 'react';
import { type Tool, tools } from '../../lib/tools';
import { SectionHeading } from '../ui/SectionHeading';

/* ─────────────────────────────────────────────────────────
 * TOOL DOCK: MAGNIFY STORYBOARD
 *
 *   rest    nine tiles on a plate, caption asks you to pick one
 *   point   the pointer's x is published to every tile; each one swells by
 *           how close it is (a cosine falloff over `reach` px), growing up
 *           out of the plate from its bottom edge
 *   name    the tile under the pointer, or holding focus, puts its name and
 *           what it is for in the caption (old line blurs out, new one in)
 *   press   pins a tile: a dot lights under it and its caption stays once the
 *           pointer has gone, which is also how touch gets at the captions
 *   leave   every tile settles back on the same spring
 *
 * Tiles scale by transform only. At the stock magnify and gap two swollen
 * neighbours stop just short of touching (worst case is the pointer midway
 * between them), so nothing has to be pushed aside and the plate never
 * changes size. Raising magnify in DialKit past about 1.3 lets them overlap.
 *
 *  reduced motion: no swell, the caption swaps without the blur
 * ───────────────────────────────────────────────────────── */

const DOCK = {
	tile: 44, // px, matches size-11 below
	gap: 12, // px, matches gap-3 below
	magnify: 1.3, // × scale of the tile directly under the pointer
	reach: 120, // px either side of the pointer that feel it
	stiffness: 400,
	damping: 30,
	iconScale: 44 / 32, // icons are drawn for the 32px chip on the main page
} as const;

const AWAY = Number.POSITIVE_INFINITY; // pointer.x while it is off the dock

const CAPTION = {
	blur: 4, // px
	rise: 4, // px
	swap: { duration: 0.14, ease: 'easeOut' },
} as const;

interface Tuning {
	magnify: number;
	reach: number;
	stiffness: number;
	damping: number;
}

interface TileProps {
	tool: Tool;
	index: number;
	pointer: MotionValue<number>;
	tuning: Tuning;
	pinned: boolean;
	onName: (index: number | null) => void;
	onPress: (index: number) => void;
}

function DockTile({ tool, index, pointer, tuning, pinned, onName, onPress }: TileProps) {
	const reduceMotion = useReducedMotion();
	const centre = index * (DOCK.tile + DOCK.gap) + DOCK.tile / 2;

	const swell = useTransform(pointer, (px) => {
		const distance = Math.abs(px - centre);
		if (reduceMotion || !(distance < tuning.reach)) return 1;
		const closeness = 0.5 + 0.5 * Math.cos((Math.PI * distance) / tuning.reach);
		return 1 + (tuning.magnify - 1) * closeness;
	});
	const scale = useSpring(swell, { stiffness: tuning.stiffness, damping: tuning.damping });

	/* Border and bottom highlight share one inset shadow, as on the main page's
	 * chips, so they clip to the same rounded edge. */
	const ring = [
		tool.border ? `inset 0 0 0 1px ${tool.border}` : null,
		`inset 0 -2px 0 rgba(${tool.highlightRgb ?? '255,255,255'},${tool.highlight ?? 0.2})`,
	]
		.filter(Boolean)
		.join(', ');

	return (
		<li className="relative">
			<motion.button
				type="button"
				aria-label={`${tool.name}: ${tool.description}`}
				aria-pressed={pinned}
				className="relative flex size-11 origin-bottom items-center justify-center overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400"
				style={{ scale, backgroundColor: tool.background }}
				onPointerEnter={(event) => event.pointerType === 'mouse' && onName(index)}
				onPointerLeave={() => onName(null)}
				onFocus={() => {
					pointer.set(centre);
					onName(index);
				}}
				onBlur={() => {
					pointer.set(AWAY);
					onName(null);
				}}
				onClick={() => onPress(index)}
			>
				<img
					src={`/icons/tools/${tool.icon}`}
					alt=""
					width={tool.iconWidth * DOCK.iconScale}
					height={tool.iconHeight * DOCK.iconScale}
					loading="lazy"
					decoding="async"
					className="block"
				/>
				{tool.background && (
					<span
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 rounded-xl"
						style={{ boxShadow: ring }}
					/>
				)}
			</motion.button>
			<span
				aria-hidden="true"
				className={`absolute -bottom-2 left-1/2 -ml-0.5 size-1 rounded-full bg-stone-500 transition-opacity duration-200 ${
					pinned ? 'opacity-100' : 'opacity-0'
				}`}
			/>
		</li>
	);
}

export function ToolDock() {
	const reduceMotion = useReducedMotion();
	const pointer = useMotionValue(AWAY);
	const [named, setNamed] = useState<number | null>(null);
	const [pinned, setPinned] = useState<number | null>(null);

	const tuning = useDialKit('Dock', {
		magnify: [DOCK.magnify, 1, 2],
		reach: [DOCK.reach, 40, 240],
		stiffness: [DOCK.stiffness, 50, 1000],
		damping: [DOCK.damping, 5, 80],
	});

	const track = (event: PointerEvent<HTMLUListElement>) => {
		if (event.pointerType !== 'mouse') return;
		pointer.set(event.clientX - event.currentTarget.getBoundingClientRect().left);
	};

	const shown = named ?? pinned;
	const tool = shown === null ? null : tools[shown];
	const hidden = reduceMotion
		? { opacity: 0 }
		: { opacity: 0, y: CAPTION.rise, filter: `blur(${CAPTION.blur}px)` };

	return (
		<div className="flex flex-col gap-6">
			<SectionHeading title="Tools">What I use to design, build, and experiment.</SectionHeading>

			<div className="flex flex-col items-center gap-5 pt-6">
				<div className="rounded-3xl bg-stone-100 p-3 ring-1 ring-stone-200 ring-inset">
					<ul className="flex gap-3" onPointerMove={track} onPointerLeave={() => pointer.set(AWAY)}>
						{tools.map((item, index) => (
							<DockTile
								key={item.name}
								tool={item}
								index={index}
								pointer={pointer}
								tuning={tuning}
								pinned={pinned === index}
								onName={setNamed}
								onPress={(pressed) =>
									setPinned((current) => (current === pressed ? null : pressed))
								}
							/>
						))}
					</ul>
				</div>

				<div aria-live="polite" className="h-12 text-center text-base">
					<AnimatePresence mode="wait" initial={false}>
						<motion.p
							key={tool?.name ?? 'idle'}
							className="flex flex-col"
							initial={hidden}
							animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
							exit={hidden}
							transition={CAPTION.swap}
						>
							{tool ? (
								<>
									<span className="font-medium text-stone-900">{tool.name}</span>
									<span className="text-stone-500">{tool.description}</span>
								</>
							) : (
								<span className="text-stone-500">Pick one to see what it&rsquo;s for.</span>
							)}
						</motion.p>
					</AnimatePresence>
				</div>
			</div>
		</div>
	);
}
