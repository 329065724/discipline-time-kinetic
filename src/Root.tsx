import React from 'react';
import {Composition} from 'remotion';
import {DisciplineTime} from './Main';
import {FPS, FRAMES, H, W} from './theme';

export const RemotionRoot: React.FC = () => {
	return (
		<Composition
			id="DisciplineTime"
			component={DisciplineTime}
			durationInFrames={FRAMES}
			fps={FPS}
			width={W}
			height={H}
			defaultProps={{}}
		/>
	);
};
