'use client';

import { useEffect, useState } from 'react';
import { email, mailto } from '../../lib/contact';
import { socialLinks } from '../../lib/social';
import { SectionHeading } from '../ui/SectionHeading';
import { SocialIcon } from '../ui/SocialIcon';

type CopyState = 'idle' | 'copied' | 'failed';

const COPY_LABEL: Record<CopyState, string> = {
	idle: 'Copy',
	copied: 'Copied',
	failed: 'Copy failed',
};

const RESET_AFTER = 1800; // ms the button holds its answer before offering Copy again

const focusRing =
	'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400';

interface Props {
	year: number;
}

export function SignOff({ year }: Props) {
	const [copy, setCopy] = useState<CopyState>('idle');

	useEffect(() => {
		if (copy === 'idle') return;
		const timer = window.setTimeout(() => setCopy('idle'), RESET_AFTER);
		return () => window.clearTimeout(timer);
	}, [copy]);

	const copyEmail = () => {
		navigator.clipboard
			.writeText(email)
			.then(() => setCopy('copied'))
			.catch(() => setCopy('failed'));
	};

	return (
		<div className="flex flex-col gap-6">
			<SectionHeading title="Contact">
				Email is the fastest way to reach me. Everything else is linked underneath.
			</SectionHeading>

			<div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
				<a
					href={mailto}
					className={`rounded-sm text-4xl leading-display font-medium tracking-display text-stone-950 underline decoration-stone-300 decoration-1 underline-offset-8 transition-colors duration-200 hover:decoration-stone-950 ${focusRing}`}
				>
					{email}
				</a>
				<button
					type="button"
					onClick={copyEmail}
					className={`rounded-lg bg-stone-100 px-3 py-1.5 text-sm font-medium text-stone-800 ring-1 ring-stone-200 transition duration-200 ease-out ring-inset hover:bg-stone-200 active:scale-[0.97] ${focusRing}`}
				>
					<span aria-live="polite">{COPY_LABEL[copy]}</span>
				</button>
			</div>

			<nav aria-label="Social links" className="-ml-1.5 flex items-center gap-1">
				{socialLinks.map((link) => (
					<SocialIcon
						key={link.name}
						name={link.name}
						href={link.href}
						icon={link.icon}
						iconWidth={link.iconWidth}
						iconHeight={link.iconHeight}
					/>
				))}
			</nav>

			<footer className="mt-12 flex items-center justify-between gap-6 border-t border-stone-200 pt-5 text-sm text-stone-500">
				<p>&copy; {year} Abdul Zaki Syahrul Rahmat</p>
				<a
					href="#top"
					className={`rounded-sm transition-colors duration-200 hover:text-stone-950 ${focusRing}`}
				>
					Back to top
				</a>
			</footer>
		</div>
	);
}
