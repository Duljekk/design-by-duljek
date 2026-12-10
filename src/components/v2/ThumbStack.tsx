'use client';

import { motion, type Transition, type Variants } from 'motion/react';
import type { Shot } from '../../lib/projects';

/* ─────────────────────────────────────────────────────────
 * THUMB STACK — FAN STORYBOARD
 *
 * Three prints dropped loosely on top of each other. The row that owns the
 * stack drives it through the `rest` / `fan` labels (whileHover / whileFocus),
 * so hovering anywhere on the row spreads the pile.
 *
 *   rest   back prints peek out ±6° behind the front one
 *    fan   back prints swing out to ±13° and slide apart 7px,
 *          the front print lifts 2px and grows 6%
 *
 * Prints the project has no image for are left blank, like the back of a
 * photo, so every row reads as the same physical object.
 * ───────────────────────────────────────────────────────── */
const FAN: Transition = { type: 'spring', stiffness: 420, damping: 26 };

const LAYERS: Variants[] = [
	{
		rest: { rotate: -6, x: -2, y: 1, transition: FAN },
		fan: { rotate: -13, x: -9, y: 1, transition: FAN },
	},
	{
		rest: { rotate: 5, x: 2, y: 0, transition: FAN },
		fan: { rotate: 12, x: 9, y: -1, transition: FAN },
	},
	{
		rest: { rotate: -1, y: 0, scale: 1, transition: FAN },
		fan: { rotate: 0, y: -2, scale: 1.06, transition: FAN },
	},
];

interface Props {
	covers: Shot[];
	favicon?: string;
}

export function ThumbStack({ covers, favicon }: Props) {
	/* Back to front: the first cover is the one on top. */
	const prints = [covers[2], covers[1], covers[0]];

	return (
		<span aria-hidden className="relative block h-10 w-[60px] shrink-0">
			{prints.map((cover, layer) => {
				const front = layer === LAYERS.length - 1;
				return (
					<motion.span
						// biome-ignore lint/suspicious/noArrayIndexKey: the three layers are fixed slots
						key={layer}
						variants={LAYERS[layer]}
						className="absolute inset-0 overflow-hidden rounded-[5px] bg-white p-[2px] shadow-[0_1px_3px_rgba(0,0,0,0.12)] ring-1 ring-black/10"
					>
						{cover ? (
							<img
								src={cover.src}
								alt=""
								width={56}
								height={36}
								loading="lazy"
								decoding="async"
								className="size-full rounded-[3px] bg-stone-100 object-cover"
							/>
						) : front ? (
							<span className="flex size-full items-center justify-center rounded-[3px] bg-stone-100">
								{favicon && (
									<img
										src={favicon}
										alt=""
										width={16}
										height={16}
										loading="lazy"
										className="size-4 rounded-sm"
									/>
								)}
							</span>
						) : null}
					</motion.span>
				);
			})}
		</span>
	);
}
