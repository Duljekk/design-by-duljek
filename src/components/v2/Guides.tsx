/* The V2 page's construction lines: the reading column's two edges run the full
 * height of the page, and every section break runs the full width of the
 * window, with a small cross wherever the two meet. Static, so server-rendered
 * with no client directive. Shown from md up, where the column has margins to
 * stand in; on a phone the column is the screen. */

const DASH_X =
	'bg-[repeating-linear-gradient(to_right,var(--color-stone-200)_0_4px,transparent_4px_10px)]';
const DASH_Y =
	'bg-[repeating-linear-gradient(to_bottom,var(--color-stone-200)_0_4px,transparent_4px_10px)]';

export function ColumnGuides() {
	return (
		<>
			<div
				aria-hidden
				className={`pointer-events-none absolute inset-y-0 left-0 hidden w-px md:block ${DASH_Y}`}
			/>
			<div
				aria-hidden
				className={`pointer-events-none absolute inset-y-0 right-0 hidden w-px md:block ${DASH_Y}`}
			/>
		</>
	);
}

function Joint({ side }: { side: 'left' | 'right' }) {
	return (
		<svg
			width={9}
			height={9}
			viewBox="0 0 9 9"
			aria-hidden="true"
			className={`absolute top-1/2 hidden -translate-y-1/2 text-stone-300 md:block ${
				side === 'left' ? '-left-1' : '-right-1'
			}`}
		>
			<path d="M4.5 0v9M0 4.5h9" stroke="currentColor" strokeWidth={1} />
		</svg>
	);
}

export function SectionRule() {
	return (
		<div aria-hidden className="relative h-px">
			<div className={`absolute left-1/2 h-px w-screen -translate-x-1/2 ${DASH_X}`} />
			<Joint side="left" />
			<Joint side="right" />
		</div>
	);
}
