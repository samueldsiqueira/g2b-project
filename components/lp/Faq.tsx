import { faq } from '@/lib/lp/content';
import Exemplo from './Exemplo';
import lp from './lp.module.css';

export default function Faq() {
	return (
		<section id="faq" className={lp.secClara}>
			<div className={`${lp.container} ${lp.secPad} ${lp.faq}`}>
				<h2 className={lp.h2}>
					Perguntas frequentes
					<Exemplo />
				</h2>
				<div className={lp.perguntas}>
					{faq.map((f) => (
						<details key={f.pergunta}>
							<summary>{f.pergunta}</summary>
							<p>{f.resposta}</p>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}
