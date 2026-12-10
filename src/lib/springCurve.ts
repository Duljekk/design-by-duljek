interface SpringParams {
	stiffness: number;
	damping: number;
}

const STEP = 0.001; // s, integration step
const SAMPLE_EVERY = 10; // ms between the points handed back

/* A spring's step response: where a unit mass sits, every 10ms, as it is
 * pulled from 0 to 1. Integrated numerically (semi-implicit Euler at 1ms), so
 * under-, over- and critically damped springs all take the same path through
 * the code. For drawing a curve, not for driving motion. */
export function springCurve({ stiffness, damping }: SpringParams, durationMs: number): number[] {
	const points: number[] = [];
	let position = 0;
	let velocity = 0;

	for (let ms = 0; ms <= durationMs; ms++) {
		if (ms % SAMPLE_EVERY === 0) points.push(position);
		velocity += (stiffness * (1 - position) - damping * velocity) * STEP;
		position += velocity * STEP;
	}

	return points;
}
