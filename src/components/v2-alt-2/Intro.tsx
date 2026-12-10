'use client';

import { motion, useReducedMotion } from 'motion/react';
import { mailto, whatsapp } from '../../lib/contact';
import { blurIn, staggerContainer } from '../motion/variants';
import { MorvaLabs } from '../ui/MorvaLabs';

/* ─────────────────────────────────────────────────────────
 * INTRO: ENTRANCE STORYBOARD
 *
 * The one staged entrance on the page. Everything below it is simply there.
 *
 *    0ms   identity row resolves into focus (8px rise, 6px blur → 0)
 *  120ms   statement, first clause in ink
 *  240ms   statement, second clause in grey
 *  360ms   bio
 *  480ms   actions
 *
 *  reduced motion: all of it is on the page from the first frame
 * ───────────────────────────────────────────────────────── */

const PHOTO = {
	src: '/hero/duljek_photos_1x.webp',
	srcSet:
		'/hero/duljek_photos_1x.webp 1x, /hero/duljek_photos_2x.webp 2x, /hero/duljek_photos_3x.webp 3x, /hero/duljek_photos_4x.webp 4x',
	width: 70,
	height: 80,
} as const;

const focusRing =
	'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400';

interface Props {
	/* The day this build went out, already formatted. */
	updated: string;
}

export function Intro({ updated }: Props) {
	const reduceMotion = useReducedMotion();

	return (
		<motion.header
			className="flex flex-col"
			variants={staggerContainer}
			initial={reduceMotion ? 'visible' : 'hidden'}
			animate="visible"
		>
			<motion.div className="flex items-start justify-between gap-6" variants={blurIn}>
				<div className="flex items-center gap-3">
					<span className="block h-12 w-10.5 shrink-0 overflow-hidden rounded-md bg-stone-100 ring-1 ring-stone-950/10">
						<img
							src={PHOTO.src}
							srcSet={PHOTO.srcSet}
							alt=""
							width={PHOTO.width}
							height={PHOTO.height}
							decoding="async"
							className="block size-full object-cover grayscale transition duration-300 ease-out hover:grayscale-0"
						/>
					</span>
					<div className="flex flex-col text-base">
						<h1 className="font-medium text-stone-950">Abdul Zaki Syahrul Rahmat</h1>
						<p className="flex flex-wrap items-center gap-x-2 text-stone-600">
							Framer Developer at <MorvaLabs />
						</p>
					</div>
				</div>
				<p className="pt-0.5 text-sm text-stone-500 tabular-nums">Updated {updated}</p>
			</motion.div>

			<p className="mt-14 text-5xl leading-display font-medium tracking-display text-balance">
				<motion.span className="block text-stone-950" variants={blurIn}>
					Turning ideas into digital products,
				</motion.span>
				<motion.span className="block text-stone-500" variants={blurIn}>
					from how they work and feel to how they&rsquo;re built.
				</motion.span>
			</p>

			<motion.p className="mt-8 max-w-xl text-lg text-stone-500" variants={blurIn}>
				<span className="text-stone-900">I&rsquo;m a Product Designer and Framer Developer.</span> I
				care deeply about craft, interaction, and the small details that make a product feel right.
				I also enjoy working across the line between design and code, using Framer and modern web
				technologies to bring ideas to life.
			</motion.p>

			<motion.div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3" variants={blurIn}>
				<a
					href={mailto}
					className={`rounded-lg bg-stone-900 px-4 py-2.5 text-base font-medium text-bone-white shadow-sm shadow-stone-950/20 transition duration-200 ease-out hover:bg-stone-700 active:scale-[0.97] ${focusRing}`}
				>
					Email me
				</a>
				<a
					href={whatsapp}
					target="_blank"
					rel="noreferrer noopener"
					className={`group inline-flex items-center gap-2 rounded-sm text-base font-medium text-stone-700 transition-colors duration-200 hover:text-stone-950 ${focusRing}`}
				>
					<img src="/icons/social/whatsapp.svg" alt="" width={18} height={18} className="block" />
					<span className="underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:decoration-stone-400">
						Quick message
					</span>
				</a>
			</motion.div>
		</motion.header>
	);
}
