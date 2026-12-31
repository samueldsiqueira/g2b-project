import Image from 'next/image';
import { topo } from '@/lib/lp/content';
import lp from './lp.module.css';
import s from './hero.module.css';

// The headline is a schedule: each key phrase is a task bar on the week grid (spec 5.5).
// The spaces between spans keep the sentence whole for screen readers; the flex rows ignore them.
export default function Hero() {
	return (
		<section id="inicio" className={lp.secEscura}>
			<div className={`${lp.container} ${lp.grade} ${s.hero}`}>
				<div className={s.texto}>
					<h1 className={s.h1}>
						<span className={s.row}>Soluções que transformam</span>{' '}
						<span className={s.row}>
							<span className={`${s.bar} ${s.plan}`}>
								<span>ideias</span>
							</span>
						</span>{' '}
						<span className={s.row}>
							<span className={`${s.gut} ${s.g2}`}>em</span>{' '}
							<span className={`${s.bar} ${s.prog}`}>
								<span>projetos</span>
							</span>
						</span>{' '}
						<span className={s.row}>
							<span className={`${s.gut} ${s.g4}`}>com</span>{' '}
							<span className={`${s.bar} ${s.done}`}>
								<span>resultados reais.</span>
							</span>
							<span className={s.mile} aria-hidden="true" />
						</span>
					</h1>
					<p className={s.sub}>{topo.subtitulo}</p>
					<div className={s.ctas}>
						<a className={lp.pill} href="#diagnostico">
							Agendar diagnóstico grátis
						</a>
						<a className={lp.link} href="#quem-e-gisele">
							Quem é Gisele
						</a>
					</div>
					<p className={s.cred}>{topo.credenciais}</p>
				</div>
				<Image
					className={s.foto}
					src="/prototipo/gisele-topo.png"
					alt="Gisele Blak Bernat, de braços cruzados"
					width={1060}
					height={1600}
					sizes="(min-width: 900px) 36vw, 80vw"
					priority
				/>
			</div>
		</section>
	);
}
