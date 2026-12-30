import Header from '@/components/lp/Header';
import Hero from '@/components/lp/Hero';
import QuemE from '@/components/lp/QuemE';
import Trajetoria from '@/components/lp/Trajetoria';
import Visao from '@/components/lp/Visao';
import SobreG2B from '@/components/lp/SobreG2B';
import { Oficinas, Solucoes, Palestras } from '@/components/lp/Oferta';
import Bastidores from '@/components/lp/Bastidores';
import Depoimentos from '@/components/lp/Depoimentos';
import Conteudos from '@/components/lp/Conteudos';
import Diagnostico from '@/components/lp/Diagnostico';
import Faq from '@/components/lp/Faq';
import Footer from '@/components/lp/Footer';
import lp from '@/components/lp/lp.module.css';

// Sections follow spec section 6, in Gisele's order.
export default function PrototipoPage() {
	return (
		<>
			<Header />
			<main className={lp.trilho}>
				<Hero />
				<QuemE />
				<Trajetoria />
				<Visao />
				<SobreG2B />
				<Oficinas />
				<Solucoes />
				<Palestras />
				<Bastidores />
				<Depoimentos />
				<Conteudos />
				<Diagnostico />
				<Faq />
			</main>
			<Footer />
		</>
	);
}
