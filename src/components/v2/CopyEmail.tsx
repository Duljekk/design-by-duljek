'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

const EMAIL = 'abdulzakisr@gmail.com';
const RESET_MS = 1600;

const SWAP = {
	initial: { opacity: 0, y: 4, filter: 'blur(2px)' },
	animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
	exit: { opacity: 0, y: -4, filter: 'blur(2px)' },
	transition: { duration: 0.16, ease: 'easeOut' },
} as const;

/* The address as a mail link, with a button beside it that copies it instead,
 * for visitors whose mail client is not the one the link would open. */
export function CopyEmail() {
	const reduceMotion = useReducedMotion();
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!copied) return;
		const id = window.setTimeout(() => setCopied(false), RESET_MS);
		return () => window.clearTimeout(id);
	}, [copied]);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setCopied(true);
		} catch {
			window.location.href = `mailto:${EMAIL}`;
		}
	};

	const swap = reduceMotion ? { ...SWAP, initial: { opacity: 0 }, exit: { opacity: 0 } } : SWAP;

	return (
		<div className="flex flex-wrap items-center gap-2">
			<a
				href={`mailto:${EMAIL}`}
				className="text-xl font-medium tracking-tight text-stone-900 underline decoration-stone-300 underline-offset-4 transition-colors hover:decoration-stone-600 sm:text-2xl"
			>
				{EMAIL}
			</a>
			<button
				type="button"
				onClick={copy}
				className="relative inline-flex h-8 min-w-16 items-center justify-center overflow-hidden rounded-lg border border-stone-200 bg-white px-2.5 text-sm text-stone-600 transition hover:border-stone-300 hover:text-stone-900 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400"
			>
				<AnimatePresence mode="popLayout" initial={false}>
					<motion.span key={copied ? 'copied' : 'copy'} {...swap}>
						{copied ? 'Copied' : 'Copy'}
					</motion.span>
				</AnimatePresence>
				<span aria-live="polite" className="sr-only">
					{copied ? 'Email address copied' : ''}
				</span>
			</button>
		</div>
	);
}
