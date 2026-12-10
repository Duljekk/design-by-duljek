'use client';

import { animate, motion, useMotionValue } from 'motion/react';
import { type RefObject, useEffect, useRef } from 'react';
import type { DeskPrint as Print } from '../../lib/desk';

export interface PrintSpring {
	stiffness: number;
	damping: number;
}

interface Props {
	print: Print;
	/* Resting place in px from the desk's centre, and lean in degrees. */
	x: number;
	y: number;
	rotate: number;
	/* Bumped on every deal, so a print that was dragged away is sent back even
	 * when its resting place has not changed. */
	deal: number;
	delay: number;
	width: number;
	lift: number;
	spring: PrintSpring;
	zIndex: number;
	instant: boolean;
	deskRef: RefObject<HTMLDivElement | null>;
	onRaise: () => void;
	onOpen: () => void;
}

const ASPECT = 10 / 16;

/* One print on the desk. It owns its position as motion values: dragging
 * writes to them directly and a deal springs them to the new resting place,
 * so neither ever re-renders the desk. */
export function DeskPrint({
	print,
	x,
	y,
	rotate,
	deal,
	delay,
	width,
	lift,
	spring,
	zIndex,
	instant,
	deskRef,
	onRaise,
	onOpen,
}: Props) {
	const posX = useMotionValue(0);
	const posY = useMotionValue(0);
	const lean = useMotionValue(0);
	/* A drag ends in a click on the same element; this tells the two apart. */
	const dragged = useRef(false);
	const height = width * ASPECT;

	// biome-ignore lint/correctness/useExhaustiveDependencies: `deal` re-sends a print whose target is unchanged; spring and delay are read at deal time only
	useEffect(() => {
		const transition = instant ? { duration: 0 } : ({ type: 'spring', ...spring, delay } as const);
		const controls = [
			animate(posX, x, transition),
			animate(posY, y, transition),
			animate(lean, rotate, transition),
		];
		return () => {
			for (const control of controls) control.stop();
		};
	}, [deal, x, y, rotate, instant]);

	return (
		<motion.button
			type="button"
			aria-label={`Open ${print.shot.alt}`}
			drag
			dragConstraints={deskRef}
			dragElastic={0.14}
			whileHover={{ scale: (1 + lift) / 2 }}
			whileDrag={{ scale: lift, boxShadow: '0 18px 36px -12px rgba(0,0,0,0.28)' }}
			onPointerDown={onRaise}
			onDragStart={() => {
				dragged.current = true;
			}}
			onClick={() => {
				if (dragged.current) {
					dragged.current = false;
					return;
				}
				onOpen();
			}}
			className="absolute top-1/2 left-1/2 cursor-grab touch-none rounded-lg bg-white p-1 shadow-[0_1px_3px_rgba(0,0,0,0.12)] ring-1 ring-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400 active:cursor-grabbing"
			style={{
				x: posX,
				y: posY,
				rotate: lean,
				zIndex,
				width,
				height,
				marginLeft: -width / 2,
				marginTop: -height / 2,
			}}
		>
			<img
				src={print.shot.src}
				srcSet={print.shot.srcSet}
				alt=""
				width={print.shot.width}
				height={print.shot.height}
				loading="lazy"
				decoding="async"
				draggable={false}
				className="pointer-events-none block size-full rounded-[5px] bg-stone-100 object-cover"
			/>
		</motion.button>
	);
}
