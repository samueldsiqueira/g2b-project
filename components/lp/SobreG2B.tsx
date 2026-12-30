import { sobre } from '@/lib/lp/content';
import Exemplo from './Exemplo';
import lp from './lp.module.css';

export default function SobreG2B() {
	return (
		<section id="sobre-g2b" className={lp.secEscura}>
			<div className={`${lp.container} ${lp.secPad} ${lp.grade}`}>
				<h2 className={lp.h2}>Sobre a G2B</h2>
				<p className={lp.sobreFrase}>{sobre.frase}</p>
				<p className={lp.sobreTexto}>
					{sobre.texto}
					<Exemplo />
				</p>
				<h3 className={lp.metodoTit}>
					O método
					<Exemplo />
				</h3>
				<ol className={lp.passos}>
					{sobre.passos.map((p) => (
						<li key={p.titulo}>
							<h4>{p.titulo}</h4>
							<p>{p.texto}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
