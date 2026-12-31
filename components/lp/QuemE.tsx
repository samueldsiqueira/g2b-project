import Image from 'next/image';
import { bio } from '@/lib/lp/content';
import lp from './lp.module.css';

export default function QuemE() {
	return (
		<section id="quem-e-gisele" className={lp.secClara}>
			<div className={`${lp.container} ${lp.quem}`}>
				<Image
					className={lp.quemFoto}
					src="/prototipo/gisele-quem.png"
					alt="Retrato de Gisele Blak Bernat em preto e branco"
					width={1060}
					height={1600}
					sizes="(min-width: 900px) 40vw, 80vw"
				/>
				<div className={lp.quemTexto}>
					<h2 className={lp.h2}>Gisele Blak Bernat</h2>
					{bio.map((p) => (
						<p key={p}>{p}</p>
					))}
				</div>
			</div>
		</section>
	);
}
