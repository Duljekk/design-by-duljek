interface Props {
	className?: string;
}

/* Marks a link that leaves the site. Drawn in the current text colour. */
export function OutArrow({ className = '' }: Props) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 12 12"
			className={`size-3 shrink-0 ${className}`.trim()}
			fill="none"
			stroke="currentColor"
			strokeWidth="1.2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M3.5 8.5l5-5M4.5 3.5h4v4" />
		</svg>
	);
}
