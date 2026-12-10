'use client';

import { motion, useReducedMotion } from 'motion/react';
import { tools } from '../../lib/tools';
import { fadeUp, staggerContainer } from '../motion/variants';
import { MorvaLabs } from '../ui/MorvaLabs';
import { InlineMark } from './InlineMark';

const PHOTO = {
	src: '/hero/duljek_photos_1x.webp',
	srcSet:
		'/hero/duljek_photos_1x.webp 1x, /hero/duljek_photos_2x.webp 2x, /hero/duljek_photos_3x.webp 3x',
};

/* The two halves of the job, each marked in the headline by its tool. */
const DESIGN_TOOL = tools.find((tool) => tool.name === 'Figma');
const BUILD_TOOL = tools.find((tool) => tool.name === 'Framer');

export function Hero() {
	const reduceMotion = useReducedMotion();

	return (
		<motion.div
			className="flex flex-col gap-8 px-3"
			initial={reduceMotion ? 'visible' : 'hidden'}
			animate="visible"
			variants={staggerContainer}
		>
			<motion.div className="flex items-center gap-3" variants={fadeUp}>
				<img
					src={PHOTO.src}
					srcSet={PHOTO.srcSet}
					alt="Abdul Zaki Syahrul Rahmat"
					width={42}
					height={48}
					decoding="async"
					className="h-12 w-[42px] rounded-md bg-stone-100 object-cover ring-1 ring-black/10 grayscale transition duration-300 ease-out hover:grayscale-0"
				/>
				<div className="flex flex-col">
					<p className="text-base font-medium text-stone-950">Abdul Zaki Syahrul Rahmat</p>
					<p className="flex flex-wrap items-center gap-1.5 text-base">
						<span className="text-stone-500">Framer Developer at</span>
						<MorvaLabs />
					</p>
				</div>
			</motion.div>

			<motion.h1
				className="text-4xl font-medium tracking-tight text-balance text-stone-950 sm:text-5xl sm:leading-[1.1]"
				variants={fadeUp}
			>
				Turning ideas into digital products,{' '}
				<span className="text-stone-400">from how they work and feel</span>
				{DESIGN_TOOL && (
					<InlineMark
						icon={DESIGN_TOOL.icon}
						iconWidth={DESIGN_TOOL.iconWidth}
						iconHeight={DESIGN_TOOL.iconHeight}
						tilt={-6}
					/>
				)}{' '}
				<span className="text-stone-400">to how they&rsquo;re built</span>
				{BUILD_TOOL && (
					<InlineMark
						icon={BUILD_TOOL.icon}
						iconWidth={BUILD_TOOL.iconWidth}
						iconHeight={BUILD_TOOL.iconHeight}
						tilt={5}
					/>
				)}
			</motion.h1>

			<motion.p className="max-w-[34rem] text-lg leading-7 text-stone-500" variants={fadeUp}>
				I&rsquo;m a <span className="text-stone-800">Product Designer</span> and{' '}
				<span className="text-stone-800">Framer Developer</span>. I care deeply about craft,
				interaction, and the small details that make a product feel right, working across the line
				between design and code to bring ideas to life.
			</motion.p>

			<motion.div className="flex flex-wrap items-center gap-2" variants={fadeUp}>
				<a
					href="mailto:abdulzakisr@gmail.com"
					className="inline-flex h-10 items-center rounded-lg bg-stone-900 px-4 text-sm font-medium text-bone-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_1px_2px_rgba(0,0,0,0.16)] transition hover:bg-stone-800 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400"
				>
					Get in touch
				</a>
				<a
					href="#work"
					className="group inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400"
				>
					See the work
					<svg
						width={12}
						height={12}
						viewBox="0 0 12 12"
						fill="none"
						aria-hidden="true"
						className="transition-transform duration-200 group-hover:translate-y-0.5"
					>
						<path
							d="M6 2v8M2.5 6.5 6 10l3.5-3.5"
							stroke="currentColor"
							strokeWidth={1.4}
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</a>
			</motion.div>
		</motion.div>
	);
}
