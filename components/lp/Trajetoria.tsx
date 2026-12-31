import Image from 'next/image';
import { trajetoria, trajetoriaSubtitulo, type Faixa, type Periodo } from '@/lib/lp/content';
import { DOMAIN, yearToPct, tipAlign } from '@/lib/lp/timeline';
import Exemplo from './Exemplo';
import lp from './lp.module.css';
import t from './trajetoria.module.css';

// shortcut: "today" is fixed at the prototype's year; derive it from the date at launch.
const HOJE = 2026;
const fimAno = (p: Periodo) => (p.fim === 'hoje' ? HOJE : p.fim);
const anos = (p: Periodo) => (p.confirmado ? `${p.inicio} a ${p.fim}` : 'Anos a confirmar');
const ticks = Array.from({ length: 7 }, (_, i) => DOMAIN.start + i * 5);

// Row height and bar placement per lane, in the order of `trajetoria`.
const LANES = [
	{ h: t.hForm, barTop: () => 0, dotTop: undefined },
	{ h: t.hCert, barTop: (i: number) => 14 + i * 26, dotTop: undefined },
	{ h: t.hDoc, barTop: () => 46, dotTop: 55 },
	{ h: t.hCar, barTop: () => 15, dotTop: undefined },
];

function NomeFaixa({ faixa }: { faixa: Faixa }) {
	return (
		<>
			<span>
				{faixa.nome}
				{faixa.exemplo && <Exemplo />}
			</span>
			{faixa.selos && (
				<span className={t.selos}>
					<Image src="/prototipo/selo-pmp.png" alt="Selo PMP" width={32} height={32} />
					<Image src="/prototipo/selo-dassm.png" alt="Selo Disciplined Agile Senior Scrum Master" width={32} height={32} />
				</span>
			)}
		</>
	);
}

function Lista() {
	return (
		<div className={t.grupos}>
			{trajetoria.map((f) => (
				<div key={f.nome}>
					<h3>
						{f.nome}
						{f.exemplo && <Exemplo />}
					</h3>
					<ul>
						{f.periodos.map((p) => (
							<li key={p.rotulo}>
								<b>{anos(p)}:</b> {p.detalhe}
							</li>
						))}
						{f.marcos.map((m) => (
							<li key={m.ano}>
								<b>{m.ano}:</b> {m.detalhe}
							</li>
						))}
					</ul>
				</div>
			))}
		</div>
	);
}

export default function Trajetoria() {
	return (
		<section id="trajetoria" className={`${lp.secClara} ${t.secao}`}>
			<div className={`${lp.container} ${t.traj}`}>
				<h2 className={t.titulo}>Trajetória</h2>
				<p className={t.sub}>{trajetoriaSubtitulo}</p>

				<div className={t.grafico}>
					<div className={t.legenda}>
						<span>
							<i className={t.kDot} />
							Marco
						</span>
						<span>
							<i className={t.kBar} />
							Período
						</span>
						<span>
							<i className={`${t.kBar} ${t.kBarEx}`} />
							Período com anos a confirmar
							<Exemplo />
						</span>
					</div>

					<div className={t.plot} role="group" aria-label="Trajetória de Gisele Blak Bernat, de 1995 até hoje">
						<div className={t.nomes}>
							{trajetoria.map((f, i) => (
								<div key={f.nome} className={`${t.nome} ${LANES[i].h}`}>
									<NomeFaixa faixa={f} />
								</div>
							))}
						</div>

						<div className={t.area}>
							{ticks.map((ano) => (
								<i key={ano} className={t.gl} style={{ left: `${yearToPct(ano)}%` }} />
							))}
							<div className={t.hoje} style={{ left: `${yearToPct(HOJE)}%` }}>
								<span>hoje</span>
							</div>

							{trajetoria.map((f, i) => (
								<div key={f.nome} className={`${t.faixa} ${LANES[i].h}`}>
									{f.periodos.map((p, j) => {
										const left = yearToPct(p.inicio);
										const right = yearToPct(fimAno(p));
										// 2px surface gap where the next bar starts on this bar's last year
										const encosta = f.periodos.some((q) => q.inicio === fimAno(p));
										return (
											<span
												key={p.rotulo}
												role="img"
												tabIndex={0}
												aria-label={p.confirmado ? `${p.detalhe}, de ${p.inicio} a ${p.fim}` : `${p.detalhe}, anos a confirmar`}
												className={`${t.mk} ${t.bar} ${p.confirmado ? '' : t.barEx}`}
												style={{
													left: `${left}%`,
													width: encosta ? `calc(${right - left}% - 2px)` : `${right - left}%`,
													top: LANES[i].barTop(j),
														['--x' as string]: left,
												}}
											>
												<span className={t.barTxt}>{p.rotulo}</span>
												<span className={`${t.dica} ${t[tipAlign((left + right) / 2)]}`} aria-hidden="true">
													<b>{anos(p)}</b>
													{p.detalhe}
												</span>
											</span>
										);
									})}
									{f.marcos.map((m, j) => (
										<span
											key={m.ano}
											role="img"
											tabIndex={0}
											aria-label={`${m.ano}, ${m.detalhe}`}
											className={`${t.mk} ${t.dot}`}
											style={{ left: `${yearToPct(m.ano)}%`, top: LANES[i].dotTop, '--x': yearToPct(m.ano) } as React.CSSProperties}
										>
											<span className={`${t.rot} ${j % 2 ? t.baixo : t.cima}`}>{m.rotulo}</span>
											<span className={`${t.dica} ${t[tipAlign(yearToPct(m.ano))]}`} aria-hidden="true">
												<b>{m.ano}</b>
												{m.detalhe}
											</span>
										</span>
									))}
								</div>
							))}

							<div className={t.eixo} aria-hidden="true">
								{ticks.map((ano) => (
									<span key={ano} style={{ left: `${yearToPct(ano)}%` }}>
										{ano}
									</span>
								))}
							</div>
						</div>
					</div>

					<details className={t.detalhes}>
						<summary>Ver a trajetória em lista</summary>
						<Lista />
					</details>
				</div>

				<div className={t.listaCelular}>
					<Lista />
				</div>
			</div>
		</section>
	);
}
