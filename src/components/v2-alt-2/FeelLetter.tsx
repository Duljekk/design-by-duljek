'use client';

import {
	animate,
	motion,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
	useVelocity,
} from 'motion/react';
import { type KeyboardEvent, type PointerEvent, type RefObject, useRef, useState } from 'react';
import { type Glyph, WORDMARK } from '../../lib/wordmark';

/* ─────────────────────────────────────────────────────────
 * FEEL LETTER: ONE GLYPH OF THE WORDMARK, ON A SPRING
 *
 *   rest     sits in its slot, flat on the stage
 *   grab     lifts (scale up, a shadow opens under it) and follows the pointer,
 *            leaning into the direction of travel
 *   release  flies home on the section's current spring, carrying the speed it
 *            was thrown with, so an underdamped spring visibly overshoots
 *   pluck    Enter or Space kicks it upward and lets the same spring settle it
 *
 *  reduced motion: it still drags (the reader is moving it), but it does not
 *  lean and it returns on a stiff, critically damped spring
 * ───────────────────────────────────────────────────────── */

const LEAN_SPRING = { stiffness: 300, damping: 20 } as const; // how the lean itself settles
const REDUCED_RETURN = { stiffness: 600, damping: 60 } as const;

const SHADOW = {
	rest: 'drop-shadow(0px 0px 0px rgb(12 10 9 / 0))',
	lifted: 'drop-shadow(0px 14px 12px rgb(12 10 9 / 0.2))',
} as const;

export interface LetterTuning {
	lean: number; // deg of tilt at full speed
	leanAt: number; // px/s that counts as full speed
	lift: number; // scale while held
	elastic: number; // how far past the stage's edge it stretches
	kick: number; // px/s a keyboard pluck throws it upward
}

interface SpringParams {
	stiffness: number;
	damping: number;
}

/* How far the letter may travel from its slot, in px, before the stage's edge
 * starts to resist. */
interface Limits {
	top: number;
	right: number;
	bottom: number;
	left: number;
}

interface Props {
	glyph: Glyph;
	spring: SpringParams;
	tuning: LetterTuning;
	bounds: RefObject<HTMLDivElement | null>;
	onGrab: () => void;
}

export function FeelLetter({ glyph, spring, tuning, bounds, onGrab }: Props) {
	const reduceMotion = useReducedMotion();
	const x = useMotionValue(0);
	const y = useMotionValue(0);

	/* The lean is derived inside a motion callback, which outlives the render
	 * that made it; reading through a ref keeps a DialKit change live. */
	const tuningRef = useRef(tuning);
	tuningRef.current = tuning;

	const speed = useVelocity(x);
	const lean = useTransform(speed, (pxPerSecond) => {
		if (reduceMotion) return 0;
		const { lean: degrees, leanAt } = tuningRef.current;
		return Math.max(-1, Math.min(1, pxPerSecond / leanAt)) * degrees;
	});
	const rotate = useSpring(lean, LEAN_SPRING);

	const home = reduceMotion ? REDUCED_RETURN : spring;

	/* Measured on each grab rather than handed to Motion as a ref: its own ref
	 * measurement runs once at mount, before the stage has settled, and left
	 * the first letter resting off its slot. The slot is the letter's box with
	 * its current travel taken back out, so a grab mid-flight still measures
	 * from home. */
	const [limits, setLimits] = useState<Limits>();
	const measure = (event: PointerEvent<HTMLButtonElement>) => {
		const stage = bounds.current?.getBoundingClientRect();
		if (!stage) return;
		const own = event.currentTarget.getBoundingClientRect();
		const left = own.left - x.get();
		const top = own.top - y.get();
		setLimits({
			top: stage.top - top,
			right: stage.right - (left + own.width),
			bottom: stage.bottom - (top + own.height),
			left: stage.left - left,
		});
	};

	const pluck = (event: KeyboardEvent<HTMLButtonElement>) => {
		if (event.key !== 'Enter' && event.key !== ' ') return;
		event.preventDefault();
		onGrab();
		animate(y, 0, { type: 'spring', ...home, velocity: -tuning.kick });
	};

	return (
		<motion.button
			type="button"
			aria-label={`Letter ${glyph.letter}. Drag it and let go, or press Enter to pluck it`}
			className="absolute inset-y-0 cursor-grab touch-none rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-400 active:cursor-grabbing"
			style={{
				left: `${(glyph.x / WORDMARK.width) * 100}%`,
				width: `${(glyph.width / WORDMARK.width) * 100}%`,
				x,
				y,
				rotate,
			}}
			drag
			dragConstraints={limits}
			dragElastic={tuning.elastic}
			dragSnapToOrigin
			dragTransition={{
				bounceStiffness: home.stiffness,
				bounceDamping: home.damping,
				restDelta: 0.5,
				restSpeed: 5,
			}}
			initial={false}
			animate={{ scale: 1, filter: SHADOW.rest, zIndex: 0 }}
			whileDrag={{ scale: tuning.lift, filter: SHADOW.lifted, zIndex: 10 }}
			onPointerDown={measure}
			onDragStart={onGrab}
			onKeyDown={pluck}
		>
			<svg
				aria-hidden="true"
				viewBox={`${glyph.x} 0 ${glyph.width} ${WORDMARK.height}`}
				className="block size-full overflow-visible fill-stone-900"
			>
				<path d={glyph.d} />
			</svg>
		</motion.button>
	);
}
