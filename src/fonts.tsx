import React, {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';

type Face = {family: string; file: string; weight: string};

const FACES: Face[] = [
	{family: 'Inter', file: 'fonts/inter-latin-400-normal.woff2', weight: '400'},
	{family: 'Inter', file: 'fonts/inter-latin-500-normal.woff2', weight: '500'},
	{family: 'Inter', file: 'fonts/inter-latin-600-normal.woff2', weight: '600'},
	{family: 'Inter', file: 'fonts/inter-latin-700-normal.woff2', weight: '700'},
	{family: 'Inter', file: 'fonts/inter-latin-800-normal.woff2', weight: '800'},
];

export const FontGate: React.FC<{children: React.ReactNode}> = ({children}) => {
	const [handle] = useState(() => delayRender('Loading fonts'));
	const [ready, setReady] = useState(false);

	useEffect(() => {
		let settled = false;
		const finish = () => {
			if (settled) return;
			settled = true;
			continueRender(handle);
			setReady(true);
		};
		const timeout = setTimeout(() => {
			console.warn('Font load timed out; continuing with fallback stack');
			finish();
		}, 9000);

		try {
			Promise.all(
				FACES.map((face) =>
					new FontFace(face.family, `url("${staticFile(face.file)}") format("woff2")`, {
						weight: face.weight,
						display: 'block',
					}).load(),
				),
			)
				.then((loaded) => {
					loaded.forEach((f) => document.fonts.add(f));
					clearTimeout(timeout);
					finish();
				})
				.catch((err) => {
					console.warn('Font load failed', String(err));
					clearTimeout(timeout);
					finish();
				});
		} catch (err) {
			console.warn('Font setup threw', String(err));
			clearTimeout(timeout);
			finish();
		}

		return () => clearTimeout(timeout);
	}, [handle]);

	return ready ? <>{children}</> : null;
};
