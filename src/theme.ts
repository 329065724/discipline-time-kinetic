export const W = 720;
export const H = 1280;
export const FPS = 30;
export const FRAMES = 983;

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const ramp = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);
export const easeIn = (p: number) => p * p * p;
export const easeInOut = (p: number) =>
	p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
export const smoothstep = (p: number) => {
	const t = clamp01(p);
	return t * t * (3 - 2 * t);
};

// Palette sampled from the reference: near-white lavender at the top, deep
// periwinkle at the bottom, with a soft light source above centre-left.
export const BG = {
	top: '#EDF1FB',
	mid: '#A8BEEB',
	bottom: '#6386E3',
	light: 'rgba(255,255,255,0.95)',
	ink: '#1B2A55',
	inkDeep: '#0C1330',
	pill: '#0E1733',
	white: '#FFFFFF',
	teal: '#8FE3D6',
};

export const FONT = '"Inter", system-ui, sans-serif';

// Monotone cubic (Fritsch-Carlson) over [t, value] keyframes.
export const track = (keys: Array<[number, number]>, f: number): number => {
	if (f <= keys[0][0]) return keys[0][1];
	const last = keys[keys.length - 1];
	if (f >= last[0]) return last[1];
	const n = keys.length;
	const h: number[] = [];
	const d: number[] = [];
	for (let i = 0; i < n - 1; i++) {
		h.push(keys[i + 1][0] - keys[i][0]);
		d.push((keys[i + 1][1] - keys[i][1]) / h[i]);
	}
	const m: number[] = new Array(n).fill(0);
	for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
	m[0] = d[0];
	m[n - 1] = d[n - 2];
	for (let i = 0; i < n - 1; i++) {
		if (d[i] === 0) {
			m[i] = 0;
			m[i + 1] = 0;
			continue;
		}
		const a = m[i] / d[i];
		const b = m[i + 1] / d[i];
		const s = a * a + b * b;
		if (s > 9) {
			const t = 3 / Math.sqrt(s);
			m[i] = t * a * d[i];
			m[i + 1] = t * b * d[i];
		}
	}
	for (let i = 0; i < n - 1; i++) {
		if (f >= keys[i][0] && f <= keys[i + 1][0]) {
			const p = (f - keys[i][0]) / h[i];
			const p2 = p * p;
			const p3 = p2 * p;
			return (
				(2 * p3 - 3 * p2 + 1) * keys[i][1] +
				(p3 - 2 * p2 + p) * h[i] * m[i] +
				(-2 * p3 + 3 * p2) * keys[i + 1][1] +
				(p3 - p2) * h[i] * m[i + 1]
			);
		}
	}
	return last[1];
};
