import { depoimentos } from '@/lib/lp/content';
import Exemplo from './Exemplo';
import lp from './lp.module.css';

// Testimonials are examples; "Experiência em" names companies where Gisele worked, not clients.
export default function Depoimentos() {
	return (
		<section id="depoimentos" className={lp.secClara}>
			<div className={`${lp.container} ${lp.secPad}`}>
				<h2 className={lp.h2}>Depoimentos</h2>
				<div className={lp.depos}>
					{depoimentos.itens.map((d) => (
						<figure key={d.autor}>
							<blockquote>
								<p>{d.texto}</p>
							</blockquote>
							<figcaption>
								{d.autor}
								<Exemplo />
							</figcaption>
						</figure>
					))}
				</div>
				<div className={lp.experiencia}>
					<p>Experiência em</p>
					<ul>
						{depoimentos.experiencia.map((e) => (
							<li key={e}>{e}</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
