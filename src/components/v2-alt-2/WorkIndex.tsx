'use client';

import { useState } from 'react';
import { works } from '../../lib/projects';
import { SectionHeading } from '../ui/SectionHeading';
import { type LightboxRequest, ShotLightbox } from '../ui/ShotLightbox';
import { ScrubCard } from './ScrubCard';

/* Every fifth card runs the full width of the column and the four between sit
 * two-up: with six works that opens and closes the section on a wide frame. */
const WIDE_EVERY = 5;

const LIGHTBOX_TRAVEL = { type: 'spring', visualDuration: 0.5, bounce: 0 } as const;

export function WorkIndex() {
	const [request, setRequest] = useState<LightboxRequest | null>(null);

	return (
		<div className="flex flex-col gap-6">
			<SectionHeading title="Recent Works">
				Things I&rsquo;ve designed and built at Morva Labs
			</SectionHeading>

			<ul className="grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2">
				{works.map((project, index) => (
					<li key={project.title} className={index % WIDE_EVERY === 0 ? 'sm:col-span-2' : ''}>
						<ScrubCard project={project} onExpand={setRequest} />
					</li>
				))}
			</ul>

			<ShotLightbox request={request} travel={LIGHTBOX_TRAVEL} onClosed={() => setRequest(null)} />
		</div>
	);
}
