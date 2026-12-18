'use client';

import { useEffect, useState } from 'react';
import { type LightboxRequest, ShotLightbox } from '../ui/ShotLightbox';

function largestCandidate(srcset: string): string | undefined {
	let best: { url: string; width: number } | undefined;
	for (const entry of srcset.split(',')) {
		const [url, descriptor] = entry.trim().split(/\s+/);
		const width = Number.parseInt(descriptor ?? '', 10);
		if (url && width && (!best || width > best.width)) best = { url, width };
	}
	return best?.url;
}

/* Same spring as the homepage shots, so a blog image opens the same way. */
const TRAVEL = { type: 'spring', visualDuration: 0.5, bounce: 0 } as const;

/* Opens blog figures in the shot lightbox. The figures are static Markdown
 * output (see lib/prose-plugin.ts), so this island only listens for presses on
 * their `[data-zoom]` buttons and renders nothing until one is pressed. */
export function ProseZoom() {
	const [request, setRequest] = useState<LightboxRequest | null>(null);

	useEffect(() => {
		const onClick = (event: MouseEvent) => {
			const button = (event.target as Element | null)?.closest<HTMLButtonElement>(
				'.prose [data-zoom]',
			);
			const image = button?.querySelector('img');
			if (!button || !image?.naturalWidth) return;

			const src = image.currentSrc || image.src;
			/* The widest srcset entry is the full-size file; the lightbox fades it
			 * in over the copy already on the page. */
			const full = largestCandidate(image.srcset);
			setRequest({
				source: image,
				shot: {
					src,
					alt: image.alt,
					width: image.naturalWidth,
					height: image.naturalHeight,
					expandable: true,
					full: full && full !== src ? full : undefined,
				},
			});
			/* The lightbox lifts this image off the page; hide the original so it
			 * is not seen twice, and hand it back once the lightbox has landed. */
			image.classList.add('invisible');
		};
		document.addEventListener('click', onClick);
		return () => document.removeEventListener('click', onClick);
	}, []);

	const closed = () => {
		request?.source.classList.remove('invisible');
		const button = request?.source.closest<HTMLButtonElement>('[data-zoom]');
		setRequest(null);
		button?.focus({ preventScroll: true });
	};

	return <ShotLightbox request={request} travel={TRAVEL} onClosed={closed} zoomable />;
}
