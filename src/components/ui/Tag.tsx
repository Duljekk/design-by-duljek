interface Props {
	children: string;
	/* For a tag on a surface that turns stone-100 itself (a highlighted row),
	 * where the filled pill would vanish into it. */
	outlined?: boolean;
}

/* Small pill for post tags and row badges. Presentational only. */
export function Tag({ children, outlined = false }: Props) {
	const tone = outlined ? 'border border-stone-200 bg-bone-white' : 'bg-stone-100';
	return (
		<span
			className={`inline-flex shrink-0 items-center rounded-md px-2 py-0.5 text-sm text-stone-500 ${tone}`}
		>
			{children}
		</span>
	);
}
