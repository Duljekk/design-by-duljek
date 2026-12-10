/* The V2 playground's canvas: a grid of crosses, each holding one of five
 * shades. Kept as plain numbers so the starting picture renders identically on
 * the server and the client. */

export const COLS = 23;
export const ROWS = 11;
export const LEVELS = 5; // 0 = barely there, 4 = ink

export type Cells = number[];

/* 3×5 bitmap glyphs, one string per row. */
const GLYPHS: Record<string, string[]> = {
	H: ['101', '101', '111', '101', '101'],
	E: ['111', '100', '110', '100', '111'],
	L: ['100', '100', '100', '100', '111'],
	O: ['111', '101', '101', '101', '111'],
};

const WORD = 'HELLO';
const GLYPH_WIDTH = 3;
const GLYPH_HEIGHT = 5;
const GLYPH_GAP = 1;

/* Small seeded PRNG (mulberry32), so the starting noise is the same on every
 * render rather than a hydration mismatch. */
export function seeded(seed: number) {
	let state = seed;
	return () => {
		state = (state + 0x6d2b79f5) | 0;
		let t = Math.imul(state ^ (state >>> 15), 1 | state);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/* Mostly faint, some mid-grey: a quiet field for darker marks to sit on. */
function noiseLevel(random: () => number) {
	const roll = random();
	if (roll < 0.55) return 0;
	if (roll < 0.85) return 1;
	return 2;
}

export function noise(random: () => number = Math.random): Cells {
	return Array.from({ length: COLS * ROWS }, () => noiseLevel(random));
}

export const blank = (): Cells => Array(COLS * ROWS).fill(0);

export function greeting(): Cells {
	const cells = noise(seeded(24));
	const wordWidth = WORD.length * (GLYPH_WIDTH + GLYPH_GAP) - GLYPH_GAP;
	const left = Math.floor((COLS - wordWidth) / 2);
	const top = Math.floor((ROWS - GLYPH_HEIGHT) / 2);

	[...WORD].forEach((letter, i) => {
		GLYPHS[letter].forEach((row, y) => {
			[...row].forEach((bit, x) => {
				if (bit === '1') cells[(top + y) * COLS + left + i * (GLYPH_WIDTH + GLYPH_GAP) + x] = 4;
			});
		});
	});

	return cells;
}

/* Every cell on the straight line between two cells, so a fast drag that
 * skips cells between pointer events still leaves an unbroken stroke. */
export function lineBetween(from: [number, number], to: [number, number]): [number, number][] {
	const [x0, y0] = from;
	const [x1, y1] = to;
	const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
	if (steps === 0) return [to];
	return Array.from({ length: steps + 1 }, (_, i) => [
		Math.round(x0 + ((x1 - x0) * i) / steps),
		Math.round(y0 + ((y1 - y0) * i) / steps),
	]);
}
