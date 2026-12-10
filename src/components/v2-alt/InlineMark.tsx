'use client';

import { motion, useReducedMotion } from 'motion/react';

/* ─────────────────────────────────────────────────────────
 * INLINE MARK — a tool's icon set into a line of headline type
 *
 * Sized in em, so it follows whatever text it sits in.
 *
 *   rest    leans `tilt` degrees, like a sticker pressed on by hand
 *   hover   straightens up and grows 12% (snappy spring)
 *
 *  reduced motion: stays put
 * ───────────────────────────────────────────────────────── */
const MARK = {
	hoverScale: 1.12,
	spring: { type: 'spring', stiffness: 500, damping: 18 } as const,
};

interface Props {
	/* File name in public/icons/tools. */
	icon: string;
	iconWidth: number;
	iconHeight: number;
	tilt: number;
}

export function InlineMark({ icon, iconWidth, iconHeight, tilt }: Props) {
	const reduceMotion = useReducedMotion();

	return (
		<motion.span
			aria-hidden
			className="mx-[0.12em] inline-flex size-[0.86em] items-center justify-center rounded-[0.22em] bg-stone-950 align-[-0.1em] shadow-[inset_0_-0.05em_0_rgba(255,255,255,0.2),0_0.04em_0.1em_rgba(0,0,0,0.25)]"
			initial={false}
			style={{ rotate: tilt }}
			whileHover={reduceMotion ? undefined : { rotate: 0, scale: MARK.hoverScale }}
			transition={MARK.spring}
		>
			<img
				src={`/icons/tools/${icon}`}
				alt=""
				width={iconWidth}
				height={iconHeight}
				className="block h-[0.5em] w-auto"
			/>
		</motion.span>
	);
}
