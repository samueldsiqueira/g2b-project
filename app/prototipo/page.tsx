import Header from '@/components/lp/Header';
import Hero from '@/components/lp/Hero';
import QuemE from '@/components/lp/QuemE';
import Trajetoria from '@/components/lp/Trajetoria';
import Visao from '@/components/lp/Visao';

// Sections follow spec section 6, in Gisele's order.
export default function PrototipoPage() {
	return (
		<>
			<Header />
			<main>
				<Hero />
				<QuemE />
				<Trajetoria />
				<Visao />
			</main>
		</>
	);
}
