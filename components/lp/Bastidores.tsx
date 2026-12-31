import { bastidores } from '@/lib/lp/content';
import Exemplo from './Exemplo';
import lp from './lp.module.css';

// Placeholders until real photos arrive (spec section 7).
export default function Bastidores() {
	return (
		<section id="bastidores" className={lp.secEscura}>
			<div className={`${lp.container} ${lp.secPad} ${lp.grade}`}>
				<h2 className={lp.h2}>Bastidores</h2>
				<p className={lp.lead}>{bastidores.intro}</p>
				<ul className={lp.vagas}>
					{bastidores.vagas.map((v) => (
						<li key={v} className={lp.vaga}>
							<strong>{v}</strong>
							<span>foto em breve</span>
							<Exemplo />
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
