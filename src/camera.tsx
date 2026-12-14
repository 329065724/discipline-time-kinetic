import React from 'react';
import {AbsoluteFill} from 'remotion';
import {track} from './theme';

// One camera over the whole timeline. The beats are not cross-faded in and out —
// the camera carries everything, so velocity never drops to zero between beats.
// That "never stops" property is what the reference has and what a per-scene
// fade in/out cannot fake: at every seam the old content keeps travelling while
// the new one is already arriving.
//
// Layout is: [frame, x, y, scale, rotate]. Each beat has a LAND frame — the
// frame its geometry was measured at — and a HOLD keyframe shortly after, so the
// path plateaus over the beat and then moves fast into the next LAND. Every
// scene renders at the screen coordinates measured at its LAND frame and is
// shifted by cam(land) - cam(now), which pins the landing exactly.
export const CAM_KEYS: Array<[number, number, number, number, number]> = [
	[0, -34, -24, 1.03, -0.4],
	[40, 0, 0, 1.0, 0],
	[80, 92, 66, 1.08, -1.0],
	[104, 520, 330, 1.02, -0.4],
	[120, 560, 370, 1.0, 0],
	[142, 600, 410, 1.03, -0.3],
	[158, 1080, 800, 1.02, -0.3],
	[200, 1130, 850, 1.0, 0],
	[228, 1190, 900, 1.07, -0.8],
	[254, 1602, 1252, 1.02, -0.4],
	[312, 1652, 1302, 1.0, 0],
	[358, 1722, 1362, 1.11, -1.3],
	[382, 2106, 1703, 1.02, -0.4],
	[470, 2156, 1753, 1.0, 0],
	[512, 2210, 1800, 1.07, -0.5],
	[550, 2718, 2258, 1.02, -0.4],
	[614, 2768, 2308, 1.0, 0],
	[622, 2798, 2336, 1.03, -0.5],
	[642, 3086, 2618, 1.02, 0.4],
	[672, 3136, 2668, 1.0, 0],
	[698, 3196, 2724, 1.09, 0.9],
	[714, 3484, 3015, 1.02, -0.3],
	[748, 3534, 3065, 1.0, 0],
	[782, 3660, 3170, 1.12, -1.2],
	[802, 3946, 3436, 1.02, -0.3],
	[850, 3996, 3486, 1.0, 0],
	[886, 4046, 3532, 1.03, -0.3],
	[894, 4406, 3790, 1.0, 0],
	[983, 4406, 3790, 1.0, 0],
];

// LAND frames, in the order the beats are measured at. Used by every scene.
export const LAND = {
	hero: 40,
	loose: 120,
	cal: 200,
	pills: 312,
	impact: 470,
	steps: 614,
	voidb: 672,
	tasks: 748,
	span: 850,
	share: 894,
};

const ch = (i: number, f: number) => track(CAM_KEYS.map((k) => [k[0], k[i]]) as Array<[number, number]>, f);

export type Pose = {x: number; y: number; s: number; r: number};
export const camAt = (f: number): Pose => ({
	x: ch(1, f),
	y: ch(2, f),
	s: ch(3, f),
	r: ch(4, f),
});

export const camSpeed = (f: number) => {
	const a = camAt(f - 0.5);
	const b = camAt(f + 0.5);
	const dx = b.x - a.x;
	const dy = b.y - a.y;
	const ds = (b.s - a.s) * 600; // a scale step reads like this much translation
	const dr = ((b.r - a.r) * Math.PI) / 180 * 600;
	return Math.sqrt(dx * dx + dy * dy) + Math.abs(ds) + Math.abs(dr);
};

// Velocity-driven shutter, in the same shape the rank-board pullback settled on:
// a touch of always-on softness so it reads like a screen recording, plus a
// shutter term that only bites while the camera is actually travelling.
const PAGE_SOFT = 0.35;
const SHUTTER = 0.32;
const MAX_BLUR = 28;
export const camBlur = (f: number) => Math.min(MAX_BLUR, PAGE_SOFT + SHUTTER * camSpeed(f));

export const Cam: React.FC<{f: number; land: number; children: React.ReactNode}> = ({f, land, children}) => {
	const now = camAt(f);
	const at = camAt(land);
	return (
		<AbsoluteFill
			style={{
				transform: `translate(${(at.x - now.x).toFixed(2)}px, ${(at.y - now.y).toFixed(2)}px) rotate(${(
					at.r - now.r
				).toFixed(3)}deg) scale(${(at.s / now.s).toFixed(4)})`,
				transformOrigin: '50% 46%',
			}}
		>
			{children}
		</AbsoluteFill>
	);
};
