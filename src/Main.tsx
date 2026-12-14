import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {camBlur} from './camera';
import {COPY} from './content';
import {FontGate} from './fonts';
import {SceneLayer} from './Scenes';
import {Stage} from './Stage';
import {BG, ramp} from './theme';

export const DisciplineTime: React.FC = () => {
	const f = useCurrentFrame();
	// The reference dips almost to black around the seventh beat; the stage
	// carries that so the scenes themselves stay additive.
	const dim = (ramp(f, 630, 648) - ramp(f, 690, 712)) * 0.98;
	return (
		<AbsoluteFill style={{background: BG.top}}>
			<FontGate>
				<Stage f={f} dim={dim} />
				<AbsoluteFill style={{filter: `blur(${camBlur(f).toFixed(2)}px)`}}>
					<SceneLayer f={f} c={COPY} />
				</AbsoluteFill>
			</FontGate>
		</AbsoluteFill>
	);
};
