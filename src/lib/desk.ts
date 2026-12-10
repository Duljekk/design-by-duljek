import type { Project, Shot } from './projects';

/* The V2-alt desk: loose prints of project shots that can be dragged about and
 * dealt into a few arrangements. Pure data and maths, no DOM. */

export interface DeskPrint {
	shot: Shot;
	/* The project the shot belongs to, so a print can open its gallery. */
	title: string;
	shots: Shot[];
	index: number;
}

/* A print's resting place. x and y are fractions of the desk's width and
 * height measured from its centre, so one arrangement fits any desk size. */
export interface Placement {
	x: number;
	y: number;
	rotate: number;
}

export type DeskLayout = 'stack' | 'scatter' | 'tidy';

/* Deals shots round-robin, one per project per pass, so every project is on
 * the desk before any of them gets a second print. */
export function pickPrints(projects: Project[], count: number): DeskPrint[] {
	const withShots = projects.filter((project) => project.shots?.length);
	const deepest = Math.max(0, ...withShots.map((project) => project.shots?.length ?? 0));
	const prints: DeskPrint[] = [];

	for (let pass = 0; pass < deepest && prints.length < count; pass++) {
		for (const project of withShots) {
			const shots = project.shots ?? [];
			if (pass < shots.length && prints.length < count) {
				prints.push({ shot: shots[pass], title: project.title, shots, index: pass });
			}
		}
	}

	return prints;
}

const COLS = 3;
const REACH = { x: 0.84, y: 0.8 }; // share of the desk the grid spans, keeping prints off its edges
const JITTER = { x: 0.035, y: 0.045 }; // how far a scattered print strays from its cell
const PILE = 0.015; // how loosely the stack sits

const spread = (random: () => number, amount: number) => (random() * 2 - 1) * amount;

function cell(slot: number, count: number): Pick<Placement, 'x' | 'y'> {
	const rows = Math.ceil(count / COLS);
	return {
		x: (((slot % COLS) + 0.5) / COLS - 0.5) * REACH.x,
		y: ((Math.floor(slot / COLS) + 0.5) / rows - 0.5) * REACH.y,
	};
}

function shuffled(count: number, random: () => number) {
	const slots = Array.from({ length: count }, (_, i) => i);
	for (let i = count - 1; i > 0; i--) {
		const j = Math.floor(random() * (i + 1));
		[slots[i], slots[j]] = [slots[j], slots[i]];
	}
	return slots;
}

/* Where each print goes for a layout. `tilt` is the most a print may lean, in
 * degrees; `random` is seeded by the caller so a layout is repeatable. */
export function arrange(
	layout: DeskLayout,
	count: number,
	random: () => number,
	tilt: number,
): Placement[] {
	if (layout === 'tidy') {
		return Array.from({ length: count }, (_, i) => ({ ...cell(i, count), rotate: 0 }));
	}

	if (layout === 'stack') {
		return Array.from({ length: count }, () => ({
			x: spread(random, PILE),
			y: spread(random, PILE),
			rotate: spread(random, tilt),
		}));
	}

	return shuffled(count, random).map((slot) => {
		const { x, y } = cell(slot, count);
		return {
			x: x + spread(random, JITTER.x),
			y: y + spread(random, JITTER.y),
			rotate: spread(random, tilt),
		};
	});
}
