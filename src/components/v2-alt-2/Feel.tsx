'use client';

import { useDialKit } from 'dialkit';
import { useRef, useState } from 'react';
import { glyphs, WORDMARK } from '../../lib/wordmark';
import { SPRING } from '../motion/variants';
import { SectionHeading } from '../ui/SectionHeading';
import { FeelLetter } from './FeelLetter';
import { SpringCurve } from './SpringCurve';
import { SpringPicker } from './SpringPicker';

/* ─────────────────────────────────────────────────────────
 * FEEL: THE SITE'S SPRINGS, HANDS ON
 *
 * A stage holding the wordmark, taken apart into six letters, and a strip of
 * controls. The three options are not demo values: they are the springs in
 * components/motion/variants.ts that the rest of the site runs on.
 *
 *   stage     each letter can be dragged off its slot (a pale ghost of the
 *             mark stays behind) and springs home on release
 *   picker    swaps the spring every letter returns on; its own thumb moves
 *             on the spring being picked
 *   readout   the spring's response curve redraws, with its two numbers
 *   hint      "Drag a letter" sits under the mark until one has been moved
 *
 * The DialKit folder tunes how a letter handles, not the springs themselves.
 * ───────────────────────────────────────────────────────── */

const PRESETS = [
	{
		id: 'gentle',
		label: 'Gentle',
		note: 'Sections and text arrive on this one. It settles without drawing attention to itself.',
		...SPRING.gentle,
	},
	{
		id: 'snappy',
		label: 'Snappy',
		note: 'Badges and small pop-ins. Quick, with a little overshoot you can see in the curve.',
		...SPRING.snappy,
	},
	{
		id: 'brisk',
		label: 'Brisk',
		note: 'Critically damped, for travel of a few pixels, where any wobble at all would show.',
		...SPRING.brisk,
	},
] as const;

export function Feel() {
	const stageRef = useRef<HTMLDivElement>(null);
	const [presetId, setPresetId] = useState<string>(PRESETS[0].id);
	const [moved, setMoved] = useState(false);

	const tuning = useDialKit('Feel', {
		lean: [12, 0, 30],
		leanAt: [1200, 200, 3000],
		lift: [1.06, 1, 1.3],
		elastic: [0.35, 0, 1],
		kick: [900, 200, 2400],
	});

	const preset = PRESETS.find((candidate) => candidate.id === presetId) ?? PRESETS[0];

	return (
		<div className="flex flex-col gap-6">
			<SectionHeading title="Feel">
				The three springs this site moves on. Drag a letter, let go, then try another.
			</SectionHeading>

			<div className="overflow-hidden rounded-2xl bg-stone-100 ring-1 ring-stone-200 ring-inset">
				<div
					ref={stageRef}
					className="relative flex h-64 items-center justify-center overflow-hidden px-10"
				>
					<div
						className="relative w-full max-w-md"
						style={{ aspectRatio: `${WORDMARK.width} / ${WORDMARK.height}` }}
					>
						<svg
							aria-hidden="true"
							viewBox={`0 0 ${WORDMARK.width} ${WORDMARK.height}`}
							className="absolute inset-0 size-full fill-stone-200"
						>
							{glyphs.map((glyph) => (
								<path key={glyph.letter} d={glyph.d} />
							))}
						</svg>
						{glyphs.map((glyph) => (
							<FeelLetter
								key={glyph.letter}
								glyph={glyph}
								spring={preset}
								tuning={tuning}
								bounds={stageRef}
								onGrab={() => setMoved(true)}
							/>
						))}
					</div>

					<p
						aria-hidden={moved}
						className={`pointer-events-none absolute inset-x-0 bottom-5 text-center text-sm text-stone-500 transition-opacity duration-300 ${
							moved ? 'opacity-0' : 'opacity-100'
						}`}
					>
						Drag a letter
					</p>
				</div>

				<div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-stone-200 px-4 py-3">
					<SpringPicker options={PRESETS} value={preset.id} onChange={setPresetId} />

					<div className="flex items-center gap-5">
						<SpringCurve id={preset.id} stiffness={preset.stiffness} damping={preset.damping} />
						<dl className="flex gap-5 text-sm tabular-nums">
							<div className="flex gap-1.5">
								<dt className="text-stone-500">Stiffness</dt>
								<dd className="font-medium text-stone-900">{preset.stiffness}</dd>
							</div>
							<div className="flex gap-1.5">
								<dt className="text-stone-500">Damping</dt>
								<dd className="font-medium text-stone-900">{preset.damping}</dd>
							</div>
						</dl>
					</div>
				</div>
			</div>

			<p aria-live="polite" className="-mt-2 text-sm text-stone-500">
				{preset.note}
			</p>
		</div>
	);
}
