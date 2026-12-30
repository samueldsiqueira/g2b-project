export const DOMAIN = { start: 1995, end: 2027 };

export function yearToPct(year: number): number {
	const pct = ((year - DOMAIN.start) / (DOMAIN.end - DOMAIN.start)) * 100;
	return Math.min(100, Math.max(0, pct));
}

// Which edge of a mark its tooltip hangs from, so the tooltip stays inside the chart.
export function tipAlign(centerPct: number): 'start' | 'center' | 'end' {
	if (centerPct < 15) return 'start';
	if (centerPct > 70) return 'end';
	return 'center';
}
