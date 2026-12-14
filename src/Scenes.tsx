import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Copy} from './content';
import {LAND, Cam} from './camera';
import {BG, H, W, easeIn, easeOut, ramp, track} from './theme';

const YEAR_KEYS = [152, 158, 170, 181, 194, 206, 218];

const T = ({children}: {children: React.ReactNode}) => <AbsoluteFill style={{overflow: 'hidden'}}>{children}</AbsoluteFill>;

const txt = (o: React.CSSProperties): React.CSSProperties => ({
	position: 'absolute',
	fontFamily: '"Inter", system-ui, sans-serif',
	...o,
});

// The reference sets its display lines in a condensed heavy grotesque. Inter has
// no condensed cut, so the big lines are scaled horizontally instead; the factor
// comes from the measured cap-height / run-width ratio of each line. Pair it with
// an explicit transformOrigin, since CSS defaults to the box centre.
const cond = (k: number) => `scaleX(${k})`;

// The reference's signal lines are live: two travelling harmonics, not a fixed
// path. Sampling every 12px keeps the polyline smooth enough at 720 wide.
const wave = (f: number, base: number, amp: number, speed: number) => {
	const ph = f * speed;
	const pts: string[] = [];
	for (let x = 0; x <= W; x += 12) {
		const y = base + amp * Math.sin(x / 78 + ph) + amp * 0.42 * Math.sin(x / 29 - ph * 1.6);
		pts.push(`${x} ${y.toFixed(1)}`);
	}
	return 'M ' + pts.join(' L ');
};

/* S1 0-96: the disciplined line — label, rising stroke, marker, faint counter */
const Hero: React.FC<{f: number; c: Copy}> = ({f, c}) => {
	const draw = easeOut(ramp(f, 4, 46));
	const out = 0;
	const gone = 0;
	const creep = 0;
	const tipX = 365;
	const tipY = 465;
	const cx = 0 + (tipX - 0) * draw;
	const cy = 800 + (tipY - 800) * draw;
	const val = (parseFloat(c.heroNumber) || 0) * easeOut(ramp(f, 6, 70));
	return (
		<T>
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - gone}}>
				<path
					d={wave(f, 700, 26, 0.1)}
					fill="none"
					stroke="rgba(255,255,255,0.85)"
					strokeWidth="7"
				/>
				<line x1={0} y1={800} x2={cx} y2={cy} stroke={BG.inkDeep} strokeWidth="11" strokeLinecap="round" />
				<circle cx={cx} cy={cy} r={24} fill={BG.inkDeep} opacity={draw > 0.02 ? 1 : 0} />
			</svg>
			<div
				style={txt({
					left: 188,
					top: 318,
					fontSize: 62,
					fontWeight: 800,
					color: BG.ink,
					letterSpacing: -1,
					whiteSpace: 'nowrap',
					transform: `translate(${(-out * 520).toFixed(1)}px, ${(creep * -240 - out * 60).toFixed(1)}px) rotate(-1.5deg)`,
					filter: out > 0 ? `blur(${(8 + out * 18).toFixed(1)}px)` : undefined,
					opacity: 1 - out * 0.55,
				})}
			>
				{c.heroLabel}
			</div>
			<div
				style={txt({
					left: 18,
					top: 1140,
					fontSize: 140,
					fontWeight: 800,
					lineHeight: 1,
					color: 'rgba(255,255,255,0.17)',
					letterSpacing: -2,
					opacity: 1 - gone,
					transform: `translate(${(-gone * 540).toFixed(1)}px, ${(creep * 40).toFixed(1)}px)`,
					filter: gone > 0 ? `blur(${(gone * 16).toFixed(1)}px)` : undefined,
				})}
			>
				{val.toFixed(3)}
			</div>
		</T>
	);
};

/* S2 88-160: the loose counterpart */
const Loose: React.FC<{f: number; c: Copy}> = ({f, c}) => {
	const inn = 1;
	const out = 0;
	return (
		<T>
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: inn}}>
				<path
					d={wave(f, 672, 30, 0.13)}
					fill="none"
					stroke="rgba(255,255,255,0.9)"
					strokeWidth="8"
				/>
			</svg>
			<div
				style={txt({
					left: 138,
					top: 490,
					fontSize: 42,
					fontWeight: 700,
					color: 'rgba(255,255,255,0.95)',
					whiteSpace: 'nowrap',
					opacity: inn * (1 - out),
					transform: `translateX(${(1 - inn) * -70 + out * 400}px)`,
					filter: out > 0 ? `blur(${(out * 18).toFixed(1)}px)` : undefined,
				})}
			>
				{c.looseLabel}
			</div>
			<div
				style={txt({
					left: 396,
					top: 1064,
					fontSize: 54,
					fontWeight: 700,
					color: 'rgba(255,255,255,0.42)',
					opacity: easeOut(ramp(f, 112, 138)) * (1 - out),
				})}
			>
				{c.loosePercent}
			</div>
		</T>
	);
};

/* S3 146-254: the calendar leaf flips through years, then the card tips away */
const Calendar: React.FC<{f: number; c: Copy}> = ({f, c}) => {
	const yearKeys: Array<[number, number]> = c.years.map((_, i) => [YEAR_KEYS[i], i]);
	const idx = Math.min(c.years.length - 1, Math.floor(track(yearKeys, Math.max(152, f))));
	const inn = 1;
	const out = 0;
	const leaf = ((((f - 152) % 11) + 11) % 11) / 11;
	const sheet = -90 + leaf * 330;
	return (
		<T>
			<div
				style={txt({
					left: 120,
					top: 196,
					width: 340,
					height: 210,
					background: 'linear-gradient(155deg, rgba(255,255,255,0.96), rgba(206,220,246,0.7))',
					borderRadius: 8,
					transform: `translateY(${sheet.toFixed(1)}px) translateX(${(-sheet * 0.18).toFixed(1)}px) rotate(${(
						-26 +
						leaf * 44
					).toFixed(1)}deg) skewX(${(-22 + leaf * 18).toFixed(1)}deg)`,
					filter: `blur(${(3 + Math.sin(leaf * Math.PI) * 13).toFixed(1)}px)`,
					opacity: 0.88 - out * 0.5,
					boxShadow: '0 20px 44px rgba(40,60,120,0.26)',
				})}
			/>
			<div
				style={txt({
					left: 96,
					top: 488,
					width: 416,
					height: 353,
					borderRadius: 10,
					background: BG.inkDeep,
					overflow: 'hidden',
					transform: `perspective(1400px) rotateZ(${(5 + Math.sin(f / 21) * 1.8 + out * 14).toFixed(2)}deg) rotateY(${(
						5 +
						Math.sin(f / 15) * 5.5 -
						out * 16
					).toFixed(2)}deg) rotateX(${
						-out * 58
					}deg) translate(${(Math.sin(f / 19) * 15).toFixed(1)}px, ${(out * 320).toFixed(1)}px) scale(${(1 - out * 0.1).toFixed(3)})`,
					filter: out > 0.02 ? `blur(${(out * 14).toFixed(1)}px)` : undefined,
					opacity: inn * (1 - out * 0.85),
					boxShadow: '0 30px 60px rgba(20,34,80,0.4)',
				})}
			>
				<div
					style={txt({
						position: 'relative',
						left: 0,
						top: 0,
						width: '100%',
						height: 92,
						background: 'linear-gradient(180deg,#F2F5FC,#DCE4F4)',
						color: BG.ink,
						fontSize: 40,
						fontWeight: 700,
						display: 'flex',
						alignItems: 'flex-end',
						justifyContent: 'center',
						paddingBottom: 10,
					})}
				>
					{c.calendarHeader}
				</div>
				<div
					style={txt({
						position: 'relative',
						left: 0,
						top: 0,
						width: '100%',
						height: 296,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						color: BG.white,
						fontSize: 118,
						fontWeight: 800,
						letterSpacing: -1,
					})}
				>
					{c.years[idx]}
				</div>
				<div style={txt({left: 78, top: 18, width: 12, height: 52, borderRadius: 6, background: BG.inkDeep})} />
				<div style={txt({left: 316, top: 26, width: 12, height: 52, borderRadius: 6, background: BG.inkDeep})} />
			</div>
		</T>
	);
};

/* S4 248-376: three dark cards on one tilted plane, pushed in by the camera */
const Pills: React.FC<{f: number; c: Copy}> = ({f, c}) => {
	const spec = [
		{t: 248, x: 127, y: 426, w: 455, h: 187, fs: 54, lines: 1},
		{t: 266, x: 94, y: 629, w: 528, h: 207, fs: 56, lines: 1},
		{t: 284, x: 47, y: 917, w: 632, h: 241, fs: 58, lines: 2},
	];
	const group = 1;
	const lift = 0;
	const out = 0;
	return (
		<T>
			<div
				style={txt({
					left: 0,
					top: 0,
					width: W,
					height: H,
					transform: `perspective(1500px) scale(${group.toFixed(3)}) translateY(${lift.toFixed(1)}px) rotateZ(5deg) rotateY(11deg) rotateX(4deg)`,
					transformOrigin: '50% 58%',
					opacity: 1 - out,
					filter: out > 0.02 ? `blur(${(out * 16).toFixed(1)}px)` : undefined,
				})}
			>
				{c.pills.map((p, i) => {
					const s = spec[i];
					const inn = easeOut(ramp(f, s.t, s.t + 30));
					if (inn <= 0) return null;
					return (
						<div
							key={p}
							style={txt({
								left: s.x,
								top: s.y,
								width: s.w,
								height: s.h,
								borderRadius: 26,
								background: `linear-gradient(140deg, #04091F 0%, #010514 62%, #0A1636 100%)`,
								color: BG.white,
								fontSize: s.fs,
								fontWeight: 800,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								textAlign: 'center',
								padding: '0 26px',
								lineHeight: 1.12,
								transform: `translateX(${((1 - inn) * (i === 0 ? -34 : 118)).toFixed(1)}px)`,
								filter: `blur(${((1 - inn) * 14).toFixed(1)}px)`,
								opacity: inn,
								boxShadow: '0 22px 44px rgba(8,14,40,0.36)',
							})}
						>
							{p}
						</div>
					);
				})}
			</div>
		</T>
	);
};

/* S5 324-536: the nib drops onto a dark sphere, the impact lights up */
const NIB = 'M 206 0 L 514 0 L 506 200 L 487 400 L 468 600 L 455 640 L 415 672 L 360 700 L 305 672 L 265 640 L 253 600 L 233 400 L 214 200 Z';
const Impact: React.FC<{f: number; c: Copy}> = ({f, c}) => {
	const drop = track(
		[
			[366, -150],
			[412, -70],
			[470, 0],
			[540, 0],
		],
		f,
	);
	const dome = track(
		[
			[362, 170],
			[404, 26],
			[446, 0],
			[540, 0],
		],
		f,
	);
	const inn = 1;
	const hit = easeOut(ramp(f, 400, 434));
	const ball = easeOut(ramp(f, 416, 476));
	const textIn = easeOut(ramp(f, 494, 520));
	const out = 0;
	return (
		<T>
			<div
				style={txt({
					left: -445,
					top: 672 + dome,
					width: 1610,
					height: 1610,
					borderRadius: '50%',
					background: 'radial-gradient(52% 40% at 50% 14%, #0E1836 0%, #050A1C 58%, #020514 100%)',
					opacity: inn * (1 - out),
				})}
			/>
			<svg
				width={W}
				height={H}
				style={{
					position: 'absolute',
					left: 0,
					top: drop,
					opacity: inn * (1 - out),
					filter: out > 0.02 ? `blur(${(out * 18).toFixed(1)}px)` : undefined,
				}}
			>
				<defs>
					<linearGradient id="nib" x1="0" y1="0" x2="1" y2="0">
						<stop offset="0" stopColor="#050A20" />
						<stop offset="0.24" stopColor="#122768" />
						<stop offset="0.34" stopColor="#3562C8" />
						<stop offset="0.5" stopColor="#4A7BE0" />
						<stop offset="0.62" stopColor="#2C4FA8" />
						<stop offset="0.78" stopColor="#0A1230" />
						<stop offset="1" stopColor="#04081C" />
					</linearGradient>
				</defs>
				<path d={NIB} fill="url(#nib)" />
				<path
					d="M 280 640 L 360 812 L 440 640"
					fill="none"
					stroke="rgba(255,255,255,0.9)"
					strokeWidth="4"
					opacity={hit}
				/>
			</svg>
			<div
				style={txt({
					left: 330,
					top: 780,
					width: 60,
					height: 60,
					borderRadius: '50%',
					background: 'radial-gradient(circle at 42% 32%, #F2FBFF, #A9D6F2 46%, #2C5188 100%)',
					boxShadow: `0 0 ${(12 + ball * 24).toFixed(0)}px rgba(160,220,255,${(0.2 + ball * 0.4).toFixed(2)})`,
					opacity: ball * (1 - out),
					transform: `scale(${(0.8 + ball * 0.2).toFixed(3)})`,
				})}
			/>
			<div
				style={txt({
					left: 0,
					top: 924,
					width: '100%',
					textAlign: 'center',
					fontSize: 32,
					fontWeight: 600,
					color: 'rgba(255,255,255,0.92)',
					opacity: textIn * (1 - out),
				})}
			>
				{c.impactSmall}
			</div>
			<div
				style={txt({
					left: 0,
					top: 986,
					width: '100%',
					textAlign: 'center',
					fontSize: 158,
					fontWeight: 800,
					lineHeight: 1,
					color: BG.white,
					letterSpacing: -3,
					opacity: textIn * (1 - out),
					transformOrigin: '50% 0',
					transform: `${cond(0.66)} translateY(${((1 - textIn) * 30).toFixed(1)}px)`,
					filter: textIn < 1 ? `blur(${((1 - textIn) * 12).toFixed(1)}px)` : undefined,
				})}
			>
				{c.impactBig}
			</div>
		</T>
	);
};

/* S6 530-640: the measured curve, traced back from its end */
const CURVE: Array<[number, number]> = [
	[56, 930],
	[112, 882],
	[176, 878],
	[214, 860],
	[232, 848],
	[276, 772],
	[300, 776],
	[336, 779],
	[360, 758],
	[392, 726],
	[432, 676],
	[456, 684],
	[480, 686],
	[504, 656],
	[540, 614],
	[568, 588],
	[590, 601],
	[612, 597],
	[636, 545],
	[676, 492],
];
const Steps: React.FC<{f: number; c: Copy}> = ({f, c}) => {
	const draw = easeOut(ramp(f, 556, 620));
	const inn = 1;
	const out = 0;
	const d = 'M ' + CURVE.map((p) => `${p[0]} ${p[1]}`).join(' L ');
	return (
		<T>
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: inn * (1 - out)}}>
				<path
					d={d}
					fill="none"
					stroke="rgba(255,255,255,0.95)"
					strokeWidth="8"
					strokeLinejoin="round"
					strokeLinecap="round"
					pathLength={1}
					strokeDasharray="1"
					strokeDashoffset={1 - draw}
				/>
			</svg>
			<div
				style={txt({
					left: 26,
					top: 884,
					fontSize: 30,
					fontWeight: 700,
					color: BG.ink,
					opacity: easeOut(ramp(f, 600, 624)) * (1 - out),
				})}
			>
				{c.stepLeft}
			</div>
			<div
				style={txt({
					left: 528,
					top: 430,
					fontSize: 30,
					fontWeight: 700,
					color: BG.ink,
					opacity: easeOut(ramp(f, 556, 580)) * (1 - out),
				})}
			>
				{c.stepRight}
			</div>
		</T>
	);
};

/* S7 630-712: the near-black beat — one lit ring above an arch */
const Void: React.FC<{f: number}> = ({f}) => {
	const inn = 1;
	const out = 0;
	const creep = 1 + 0.12 * ramp(f, 632, 712);
	return (
		<T>
			<div
				style={txt({
					left: 212,
					top: 690,
					width: 196,
					height: 400,
					borderRadius: '98px 98px 0 0',
					background: 'linear-gradient(180deg, #0B1330, #04071A)',
					opacity: inn * (1 - out),
					transform: `scale(${creep.toFixed(3)})`,
					transformOrigin: '50% 100%',
				})}
			/>
			<div
				style={txt({
					left: 278,
					top: 597,
					width: 128,
					height: 128,
					borderRadius: '50%',
					border: '2px solid rgba(150,190,255,0.5)',
					background: 'radial-gradient(circle at 46% 38%, rgba(90,140,230,0.5), rgba(6,10,26,0.92) 70%)',
					boxShadow: '0 0 30px rgba(90,140,230,0.3)',
					opacity: inn * (1 - out),
					transform: `translateY(${(-14 * ramp(f, 632, 712)).toFixed(1)}px) scale(${(0.88 + inn * 0.12 + 0.1 * ramp(f, 632, 712)).toFixed(3)})`,
				})}
			/>
		</T>
	);
};

/* S8 702-800: the checklist on a receding plane */
const Tasks: React.FC<{f: number; c: Copy}> = ({f, c}) => {
	const inn = 1;
	const out = 0;
	// The list keeps travelling up the plane for the whole beat; without it the
	// rows finish fading in around f740 and the beat reads as a still.
	const scroll = track(
		[
			[700, 0],
			[802, 260],
		],
		f,
	);
	return (
		<T>
			<div
				style={txt({
					left: -120,
					top: 300,
					width: 900,
					height: 1140,
					paddingLeft: 130,
					paddingTop: 70,
					boxSizing: 'border-box',
					background: 'linear-gradient(165deg, rgba(255,255,255,0.2), rgba(190,212,250,0.1) 55%, rgba(120,160,235,0.07))',
					borderTop: '7px solid rgba(255,255,255,0.45)',
					borderRadius: 26,
					transform: `perspective(1100px) rotateX(${(44 - inn * 14).toFixed(1)}deg) rotateZ(${(-11 + inn * 4).toFixed(
						1,
					)}deg) rotateY(${(16 - inn * 5).toFixed(1)}deg) translateY(${(1 - inn) * 300 - out * 340}px)`,
					transformOrigin: '50% 100%',
					opacity: inn * (1 - out),
					filter: out > 0.02 ? `blur(${(out * 16).toFixed(1)}px)` : undefined,
					boxShadow: '0 40px 90px rgba(40,70,150,0.28)',
				})}
			>
				<div style={{transform: `translateY(${(-scroll).toFixed(1)}px)`}}>
					{c.tasks.map((t, i) => {
						const a = easeOut(ramp(f, 704 + i * 5, 722 + i * 5));
						return (
							<div
								key={t}
								style={{
									display: 'flex',
									alignItems: 'center',
									gap: 34,
									height: 210,
									opacity: a,
									fontFamily: '"Inter", system-ui, sans-serif',
								}}
							>
								<div
									style={{
										width: 60,
										height: 60,
										borderRadius: 13,
										border: '5px solid rgba(255,255,255,0.9)',
										flex: '0 0 auto',
									}}
								/>
								<div style={{fontSize: 96, fontWeight: 800, color: 'rgba(255,255,255,0.96)', letterSpacing: -2}}>
									{t}
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</T>
	);
};

/* S9 752-934: the big line whips out left, then short phrases swap in place */
const Span: React.FC<{f: number; c: Copy}> = ({f, c}) => {
	const bigIn = 1;
	const bigOut = 0;
	const bigShow = f < 792 ? 1 : 0;
	const slots = [
		[796, 820],
		[822, 846],
		[848, 874],
		[876, 932],
	];
	return (
		<T>
			<div
				style={txt({
					left: 0,
					top: 596,
					width: '100%',
					textAlign: 'center',
					fontSize: 122,
					fontWeight: 800,
					lineHeight: 1,
					color: BG.ink,
					letterSpacing: -3,
					whiteSpace: 'nowrap',
					opacity: bigIn * bigShow,
					transformOrigin: '50% 0',
					transform: `${cond(0.72)} translate(${-bigOut * 620}px, ${(-1 + bigIn) * 24}px)`,
					filter: bigIn < 1 || bigOut > 0 ? `blur(${((1 - bigIn) * 16 + bigOut * 20).toFixed(1)}px)` : undefined,
				})}
			>
				{c.spanBig}
			</div>
			{c.spanPhrases.map((p, i) => {
				const [a, b] = slots[i];
				const o = easeOut(ramp(f, a, a + 3)) * (1 - easeIn(ramp(f, b - 2, b + 2)));
				if (o <= 0) return null;
				return (
					<div
						key={p}
						style={txt({
							left: 0,
							top: 630,
							width: '100%',
							textAlign: 'center',
							fontSize: 44,
							fontWeight: 700,
							color: BG.ink,
							letterSpacing: -0.5,
							opacity: o,
							filter: o < 0.98 ? `blur(${((1 - o) * 9).toFixed(1)}px)` : undefined,
							transform: `translateY(${((1 - o) * 14).toFixed(1)}px)`,
						})}
					>
						{p}
					</div>
				);
			})}
		</T>
	);
};

/* S10 888-983: the closing call */
const Share: React.FC<{f: number; c: Copy}> = ({f, c}) => {
	const inn = easeOut(ramp(f, 890, 896));
	const sub = easeOut(ramp(f, 891, 898));
	const art = easeOut(ramp(f, 892, 900));
	return (
		<T>
			<div
				style={txt({
					left: 34,
					top: 428,
					fontSize: 248,
					fontWeight: 800,
					lineHeight: 1,
					color: BG.ink,
					letterSpacing: -6,
					whiteSpace: 'nowrap',
					opacity: inn,
					transformOrigin: '0 0',
					transform: `${cond(0.78)} translateY(${((1 - inn) * 60).toFixed(1)}px)`,
					filter: inn < 1 ? `blur(${((1 - inn) * 16).toFixed(1)}px)` : undefined,
				})}
			>
				{c.shareBig}
			</div>
			<div
				style={txt({
					left: 45,
					top: 660,
					fontSize: 58,
					fontWeight: 600,
					fontStyle: 'italic',
					color: BG.ink,
					whiteSpace: 'nowrap',
					opacity: sub,
					transform: `translateX(${((1 - sub) * -40).toFixed(1)}px)`,
				})}
			>
				{c.shareSmall}
			</div>
			<div
				style={txt({
					left: 575,
					top: 656,
					width: 132,
					height: 200,
					borderRadius: '66px 66px 18px 18px',
					background: 'linear-gradient(180deg, rgba(238,246,255,0.62), rgba(168,200,246,0.24))',
					border: '2px solid rgba(255,255,255,0.42)',
					opacity: art,
					transform: `translateY(${((1 - art) * 60).toFixed(1)}px)`,
				})}
			/>
			<div
				style={txt({
					left: 596,
					top: 570,
					width: 90,
					height: 90,
					borderRadius: '50%',
					background: 'radial-gradient(circle at 40% 32%, rgba(255,255,255,0.85), rgba(150,190,245,0.45) 62%, rgba(90,130,210,0.3))',
					border: '2px solid rgba(255,255,255,0.5)',
					opacity: art,
					transform: `translateY(${((1 - art) * 44).toFixed(1)}px)`,
				})}
			/>
			<div style={txt({left: 622, top: 606, width: 8, height: 8, borderRadius: '50%', background: 'rgba(20,40,90,0.55)', opacity: art})} />
			<div style={txt({left: 654, top: 606, width: 8, height: 8, borderRadius: '50%', background: 'rgba(20,40,90,0.55)', opacity: art})} />
			<div
				style={txt({
					left: 686,
					top: 792,
					width: 30,
					height: 30,
					borderRadius: '50%',
					background: 'radial-gradient(circle at 38% 32%, rgba(255,255,255,0.9), rgba(140,180,240,0.4) 70%)',
					border: '2px solid rgba(255,255,255,0.5)',
					opacity: art,
				})}
			/>
		</T>
	);
};

export const SceneLayer: React.FC<{f: number; c: Copy}> = ({f, c}) => (
	<>
		{f < 136 ? <Cam f={f} land={LAND.hero}><Hero f={f} c={c} /></Cam> : null}
		{f >= 88 && f < 164 ? <Cam f={f} land={LAND.loose}><Loose f={f} c={c} /></Cam> : null}
		{f >= 144 && f < 256 ? <Cam f={f} land={LAND.cal}><Calendar f={f} c={c} /></Cam> : null}
		{f >= 246 && f < 380 ? <Cam f={f} land={LAND.pills}><Pills f={f} c={c} /></Cam> : null}
		{f >= 360 && f < 540 ? <Cam f={f} land={LAND.impact}><Impact f={f} c={c} /></Cam> : null}
		{f >= 532 && f < 642 ? <Cam f={f} land={LAND.steps}><Steps f={f} c={c} /></Cam> : null}
		{f >= 630 && f < 714 ? <Cam f={f} land={LAND.voidb}><Void f={f} /></Cam> : null}
		{f >= 700 && f < 802 ? <Cam f={f} land={LAND.tasks}><Tasks f={f} c={c} /></Cam> : null}
		{f >= 750 && f < 936 ? <Cam f={f} land={LAND.span}><Span f={f} c={c} /></Cam> : null}
		{f >= 888 ? <Cam f={f} land={LAND.share}><Share f={f} c={c} /></Cam> : null}
	</>
);
