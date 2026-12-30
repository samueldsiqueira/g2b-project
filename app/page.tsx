import Image from 'next/image';
import { Poppins } from 'next/font/google';
import { FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import Exemplo from '@/components/lp/Exemplo';
import { redes } from '@/components/lp/Footer';
import Logo from '@/components/lp/Logo';
import lp from '@/components/lp/lp.module.css';
import { links, rodape } from '@/lib/lp/content';
import s from './inicio.module.css';

const poppins = Poppins({ weight: ['300', '400', '500', '600'], subsets: ['latin'], display: 'swap' });

// Holding page until the new site ships, in the landing page's look. Behind the headline runs the
// new site's own schedule: three done tasks whose arrows lead into the "em andamento" bar, a "hoje"
// line that marks how far that bar has got, and the launch milestone at its end.
export default function Inicio() {
	return (
		<div className={`${poppins.className} ${lp.root} ${lp.secEscura}`}>
			<main className={`${lp.container} ${lp.grade} ${s.palco}`}>
				<Logo variante="escuro" className={s.logo} />
				<div className={s.texto}>
					<div className={s.titulo}>
						<div className={s.plano} aria-hidden="true">
							<span className={`${s.tarefa} ${s.t1}`} />
							<span className={`${s.seta} ${s.s1}`} />
							<span className={`${s.tarefa} ${s.t2}`} />
							<span className={`${s.seta} ${s.s2}`} />
							<span className={`${s.tarefa} ${s.t3}`} />
							<span className={`${s.seta} ${s.s3}`} />
							<span className={s.hoje} />
						</div>
						<h1 className={s.h1}>
							<span className={s.gut}>Novo site</span>{' '}
							<span className={s.barra}>
								<span>em andamento</span>
							</span>
							<span className={s.marco} aria-hidden="true" />
						</h1>
					</div>
					<p className={s.sub}>
						Treinamento executivo e consultoria em gestão de projetos, com a Dra. Gisele Blak Bernat. Enquanto o
						site novo não fica pronto, fale com a G2B por e-mail ou acompanhe nas redes.
					</p>
					<div className={s.contato}>
						<div className={s.canais}>
							<a className={`${lp.pill} ${s.email}`} href={`mailto:${links.email}`}>
								<FaEnvelope aria-hidden="true" />
								{links.email}
							</a>
							{/* unavailable until Gisele sends her number (links.whatsapp is a placeholder) */}
							<span className={s.whats}>
								<span className={lp.indisponivel}>
									<FaWhatsapp aria-hidden="true" />
									WhatsApp
								</span>
								<Exemplo />
							</span>
						</div>
						<ul className={lp.rodapeLinks}>
							{redes.map(({ nome, href, Icone }) => (
								<li key={nome}>
									<a href={href} target="_blank" rel="noopener noreferrer">
										<Icone aria-hidden="true" />
										{nome}
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>
				<p className={s.nota}>{rodape}</p>
				<Image
					className={s.foto}
					src="/prototipo/gisele-topo.png"
					alt="Gisele Blak Bernat, de braços cruzados"
					width={1060}
					height={1600}
					sizes="(min-width: 900px) 36vw, 70vw"
					priority
				/>
			</main>
		</div>
	);
}
