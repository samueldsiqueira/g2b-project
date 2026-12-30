import { FaEnvelope, FaInstagram, FaLinkedinIn, FaTelegramPlane, FaWhatsapp, FaYoutube } from 'react-icons/fa';
import { links, rodape } from '@/lib/lp/content';
import Exemplo from './Exemplo';
import Logo from './Logo';
import lp from './lp.module.css';

export const redes = [
	{ nome: 'Instagram', href: links.instagram, Icone: FaInstagram },
	{ nome: 'LinkedIn', href: links.linkedin, Icone: FaLinkedinIn },
	{ nome: 'YouTube', href: links.youtube, Icone: FaYoutube },
	{ nome: 'Telegram', href: links.telegram, Icone: FaTelegramPlane },
];

export default function Footer() {
	return (
		<footer className={lp.secEscura}>
			<div className={`${lp.container} ${lp.rodape}`}>
				<div className={lp.rodapeTopo}>
					<Logo variante="escuro" className={lp.rodapeLogo} />
					<ul className={lp.rodapeLinks}>
						<li>
							<a href={`mailto:${links.email}`}>
								<FaEnvelope aria-hidden="true" />
								{links.email}
							</a>
						</li>
						<li>
							{/* unavailable until Gisele sends her number (links.whatsapp is a placeholder) */}
							<span className={lp.indisponivel}>
								<FaWhatsapp aria-hidden="true" />
								WhatsApp
							</span>
							<Exemplo />
						</li>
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
				<p className={lp.rodapeNota}>{rodape}</p>
			</div>
		</footer>
	);
}
