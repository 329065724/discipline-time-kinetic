export type Copy = {
	heroLabel: string;
	heroNumber: string;
	looseLabel: string;
	loosePercent: string;
	calendarHeader: string;
	years: string[];
	pills: string[];
	impactSmall: string;
	impactBig: string;
	stepLeft: string;
	stepRight: string;
	tasks: string[];
	spanBig: string;
	spanPhrases: string[];
	shareBig: string;
	shareSmall: string;
};

// Our own copy on the reference's beat structure (a device-review arc rather
// than the original self-improvement text). Swap freely; the motion does not
// depend on any of it.
export const COPY: Copy = {
	heroLabel: 'Sustained load',
	heroNumber: '40.256',
	looseLabel: 'Casual benchmark',
	loosePercent: '35%',
	calendarHeader: 'Timeline',
	years: ['2018', '2019', '2020', '2021', '2022', '2023', '2024'],
	pills: ['Same panel', 'Same modem', 'same lack of tuning'],
	impactSmall: 'Everything',
	impactBig: 'Drops',
	stepLeft: 'Advertised',
	stepRight: 'Measured',
	tasks: ['Test 1', 'Test 2', 'Test 3', 'Test 4', 'Test 5'],
	spanBig: 'ONE YEAR',
	spanPhrases: ['can change', 'an entire', 'verdict', 'in this review'],
	shareBig: 'Share',
	shareSmall: 'this video',
};
