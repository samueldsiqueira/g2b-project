// G2B logo redrawn over the 2010 original (spec 5.9). The tagline inherits Poppins from the page.
const cores = {
	escuro: { p: '#FFFFFF', r: '#D93A3F', y: '#F5C33B' },
	claro: { p: '#2C1358', r: '#D93A3F', y: '#F5C33B' },
};

export default function Logo({ variante, className }: { variante: 'escuro' | 'claro'; className?: string }) {
	const c = cores[variante];
	return (
		<svg viewBox="160 112 525 372" role="img" aria-label="G2B Good to Be" className={className}>
			<g fill="none" strokeWidth={28} strokeLinecap="round" strokeLinejoin="round">
				<circle cx="268" cy="297" r="84" stroke={c.p} />
				<path d="M352 297 V376 A84 84 0 0 1 195.25 418" stroke={c.p} />
				<path d="M489 136 V297" stroke={c.p} />
				<circle cx="573" cy="297" r="84" stroke={c.p} />
				<circle cx="268" cy="297" r="19" fill={c.y} stroke="none" />
				<circle cx="573" cy="297" r="19" fill={c.y} stroke="none" />
				<path d="M352 278 A68 68 0 1 1 470.84 326.15 L352 460 H489" stroke={c.r} />
				<text x="515" y="470" fontWeight={600} fontSize={27} fill={c.y} stroke="none">
					Good to Be
				</text>
			</g>
		</svg>
	);
}
