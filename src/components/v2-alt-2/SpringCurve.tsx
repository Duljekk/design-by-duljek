'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useMemo } from 'react';
import { springCurve } from '../../lib/springCurve';

/* The spring's step response as a small plot: time runs left to right, the
 * dashed rule is the target, and anything above it is overshoot. Redrawn from
 * the left each time the spring changes. */
const PLOT = {
	width: 96,
	height: 32,
	durationMs: 600, // time the plot covers
	baseline: 28, // y of position 0
	target: 9, // y of position 1, leaving headroom for overshoot
	draw: { duration: 0.5, ease: 'easeOut' },
} as const;

interface Props {
	id: string;
	stiffness: number;
	damping: number;
}

export function SpringCurve({ id, stiffness, damping }: Props) {
	const reduceMotion = useReducedMotion();

	const path = useMemo(() => {
		const points = springCurve({ stiffness, damping }, PLOT.durationMs);
		const stepX = PLOT.width / (points.length - 1);
		const travel = PLOT.baseline - PLOT.target;
		return points
			.map((position, index) => {
				const px = (index * stepX).toFixed(2);
				const py = (PLOT.baseline - position * travel).toFixed(2);
				return `${index === 0 ? 'M' : 'L'}${px} ${py}`;
			})
			.join('');
	}, [stiffness, damping]);

	return (
		<svg
			aria-hidden="true"
			viewBox={`0 0 ${PLOT.width} ${PLOT.height}`}
			width={PLOT.width}
			height={PLOT.height}
			className="block shrink-0 overflow-visible"
			fill="none"
		>
			<path
				d={`M0 ${PLOT.target}H${PLOT.width}`}
				className="stroke-stone-300"
				strokeWidth="1"
				strokeDasharray="2 3"
			/>
			<motion.path
				key={id}
				d={path}
				className="stroke-stone-900"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
				initial={reduceMotion ? false : { pathLength: 0 }}
				animate={{ pathLength: 1 }}
				transition={PLOT.draw}
			/>
		</svg>
	);
}
