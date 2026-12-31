import type { IconType } from 'react-icons';
import { FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { conteudos } from '@/lib/lp/content';
import lp from './lp.module.css';

const icones: Record<string, IconType> = { Instagram: FaInstagram, YouTube: FaYoutube, LinkedIn: FaLinkedinIn };

export default function Conteudos() {
	return (
		<section id="conteudos" className={lp.secEscura}>
			<div className={`${lp.container} ${lp.secPad} ${lp.grade}`}>
				<h2 className={lp.h2}>Conteúdos</h2>
				<div className={lp.cards}>
					{conteudos.map((c) => {
						const Icone = icones[c.canal];
						return (
							<a key={c.canal} href={c.href} target="_blank" rel="noopener noreferrer" className={`${lp.card} ${lp.cardLink}`}>
								<span className={lp.canal}>
									<Icone aria-hidden="true" />
									{c.canal}
								</span>
								<strong className={lp.cardTit}>{c.titulo}</strong>
								<span className={lp.cardTxt}>{c.texto}</span>
							</a>
						);
					})}
				</div>
			</div>
		</section>
	);
}
