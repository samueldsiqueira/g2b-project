import { visao } from '@/lib/lp/content';
import lp from './lp.module.css';

export default function Visao() {
	return (
		<section className={`${lp.secClara} ${lp.visao}`} aria-label="Visão e propósito">
			<div className={`${lp.container} ${lp.visaoIn}`}>
				<figure>
					<blockquote className={lp.citacao}>
						<p>{visao.citacao}</p>
					</blockquote>
					<figcaption className={lp.assinatura}>{visao.assinatura}</figcaption>
				</figure>
				<a className={`${lp.link} ${lp.visaoLink}`} href="#sobre-g2b">
					{visao.link}
				</a>
			</div>
		</section>
	);
}
