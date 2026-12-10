'use client';

import { motion, useReducedMotion } from 'motion/react';

export interface SpringOption {
	id: string;
	label: string;
	stiffness: number;
	damping: number;
}

interface Props {
	options: readonly SpringOption[];
	value: string;
	onChange: (id: string) => void;
}

/* A segmented control over real radio inputs, so arrow keys and screen readers
 * get a radio group for free. The thumb travels between options on the spring
 * being picked: choosing one is already a demonstration of it. */
export function SpringPicker({ options, value, onChange }: Props) {
	const reduceMotion = useReducedMotion();

	return (
		<fieldset className="flex rounded-lg bg-stone-200 p-0.5">
			<legend className="sr-only">Spring</legend>
			{options.map((option) => {
				const checked = option.id === value;
				return (
					<label
						key={option.id}
						className={`relative cursor-pointer rounded-md px-3 py-1 text-sm font-medium transition-colors duration-200 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-stone-400 ${
							checked ? 'text-stone-950' : 'text-stone-600 hover:text-stone-950'
						}`}
					>
						<input
							type="radio"
							name="feel-spring"
							value={option.id}
							checked={checked}
							onChange={() => onChange(option.id)}
							className="sr-only"
						/>
						{checked && (
							<motion.span
								aria-hidden="true"
								layoutId="feel-spring-thumb"
								className="absolute inset-0 rounded-md bg-bone-white shadow-sm shadow-stone-950/15"
								transition={
									reduceMotion
										? { duration: 0 }
										: { type: 'spring', stiffness: option.stiffness, damping: option.damping }
								}
							/>
						)}
						<span className="relative">{option.label}</span>
					</label>
				);
			})}
		</fieldset>
	);
}
