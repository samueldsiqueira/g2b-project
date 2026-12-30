import { oficinas, solucoes, palestras } from '@/lib/lp/content';
import Exemplo from './Exemplo';
import lp from './lp.module.css';

// Oficinas, Soluções and Palestras share one card grid; all three are example copy (spec section 6).
function Secao({ id, escura, titulo, intro, children, fim }: { id: string; escura?: boolean; titulo: string; intro: string; children: React.ReactNode; fim?: React.ReactNode }) {
	return (
		<section id={id} className={escura ? lp.secEscura : lp.secClara}>
			<div className={`${lp.container} ${lp.secPad} ${escura ? lp.grade : ''}`}>
				<h2 className={lp.h2}>
					{titulo}
					<Exemplo />
				</h2>
				<p className={lp.lead}>{intro}</p>
				<div className={lp.cards}>{children}</div>
				{fim}
			</div>
		</section>
	);
}

export function Oficinas() {
	return (
		<Secao id="oficinas" titulo="Oficinas" intro={oficinas.intro}>
			{oficinas.itens.map((o) => (
				<article key={o.tema} className={lp.card}>
					<h3>{o.tema}</h3>
					<p>{o.texto}</p>
					<p className={lp.cardPara}>
						<b>Indicada para:</b> {o.para}
					</p>
				</article>
			))}
		</Secao>
	);
}

export function Solucoes() {
	return (
		<Secao id="solucoes" escura titulo="Soluções" intro={solucoes.intro}>
			{solucoes.itens.map((s) => (
				<article key={s.titulo} className={lp.card}>
					<h3>{s.titulo}</h3>
					<p>{s.texto}</p>
				</article>
			))}
		</Secao>
	);
}

export function Palestras() {
	return (
		<Secao
			id="palestras-mentoria"
			titulo="Palestras & Mentoria"
			intro={palestras.intro}
			// mid-page CTA, after the last of the three offers
			fim={
				<div className={lp.fimOferta}>
					<p>Não sabe qual formato serve para a sua equipe? O diagnóstico grátis ajuda a escolher.</p>
					<a className={lp.pill} href="#diagnostico">
						Agendar diagnóstico grátis
					</a>
				</div>
			}
		>
			{palestras.itens.map((p) => (
				<article key={p.formato} className={lp.card}>
					<h3>{p.formato}</h3>
					<p className={lp.cardMeta}>{p.duracao}</p>
					<p>{p.texto}</p>
				</article>
			))}
		</Secao>
	);
}
