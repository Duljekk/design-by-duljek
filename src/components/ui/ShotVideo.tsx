'use client';

import { useEffect, useRef } from 'react';

/* Where a clip was when its lightbox closed, keyed by the clip's URL. The card
 * picks it up on its next activation, so playback carries on from the same
 * frame instead of restarting. Module-level because the card can unmount while
 * its lightbox is open. */
export const videoResume = new Map<string, number>();

interface Props {
	src: string;
	poster: string;
	width: number;
	height: number;
	/* Whether this is the shot the card is showing. Only the shown video plays;
	 * the others sit on their first frame and restart when they come back. */
	active: boolean;
	/* False under reduced motion: the poster stays up and nothing plays. */
	playable: boolean;
	onEnded: () => void;
}

/* A muted, inline clip for a shot card. Muted and inline are what let a
 * browser start it without a click, so the clip plays on its own. */
export function ShotVideo({ src, poster, width, height, active, playable, onEnded }: Props) {
	const ref = useRef<HTMLVideoElement>(null);
	const started = useRef(false);

	useEffect(() => {
		const video = ref.current;
		if (!video) return;
		if (!active) {
			started.current = false;
			video.pause();
			return;
		}
		const resume = videoResume.get(src);
		videoResume.delete(src);
		if (!started.current) {
			started.current = true;
			video.currentTime = resume ?? 0;
		} else if (resume !== undefined) {
			video.currentTime = resume;
		}
		if (playable) void video.play().catch(() => {});
		else video.pause();
	}, [active, playable, src]);

	return (
		<video
			ref={ref}
			src={src}
			poster={poster}
			width={width}
			height={height}
			muted
			playsInline
			preload="metadata"
			onEnded={onEnded}
			className="block size-full object-cover"
		/>
	);
}
