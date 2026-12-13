import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BG, H, W, clamp01, easeInOut, ramp} from './theme';

// Shared stage: lavender-to-periwinkle vertical gradient with a soft light
// above centre-left, plus a light band that sweeps across (visible in the
// reference as a travelling highlight, strongest around the scene joins).
export const Stage: React.FC<{f: number; dim?: number}> = ({f, dim = 0}) => {
	const sweep = easeInOut(clamp01((f % 300) / 300));
	const sweepX = -30 + sweep * 130;
	const glow = 0.55 + 0.45 * Math.sin(f / 47);
	return (
		<AbsoluteFill style={{background: `linear-gradient(180deg, ${BG.top} 0%, ${BG.mid} 55%, ${BG.bottom} 100%)`}}>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background: `radial-gradient(58% 34% at 38% 4%, rgba(255,255,255,${(
						0.72 + 0.2 * glow
					).toFixed(3)}) 0%, rgba(255,255,255,0) 70%)`,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: `${sweepX}%`,
					top: '-20%',
					width: '46%',
					height: '150%',
					transform: 'rotate(14deg)',
					background:
						'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 45%, rgba(255,255,255,0) 100%)',
					filter: 'blur(46px)',
					opacity: 0.55 + 0.35 * Math.sin(f / 33),
				}}
			/>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background:
						'radial-gradient(80% 60% at 50% 108%, rgba(38,64,150,0.35) 0%, rgba(0,0,0,0) 70%)',
				}}
			/>
			{dim > 0.001 ? (
				<AbsoluteFill style={{background: `rgba(2,4,12,${ramp(dim, 0, 1).toFixed(3)})`}} />
			) : null}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					boxShadow: 'inset 0 0 220px rgba(60,86,160,0.30)',
					width: W,
					height: H,
				}}
			/>
		</AbsoluteFill>
	);
};
