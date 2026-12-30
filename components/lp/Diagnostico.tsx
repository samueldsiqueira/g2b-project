'use client';

import { useEffect, useRef, useState } from 'react';
import { diagnostico } from '@/lib/lp/content';
import { validateLead, type LeadErrors, type LeadForm } from '@/lib/lp/validate';
import Exemplo from './Exemplo';
import lp from './lp.module.css';
import s from './diagnostico.module.css';

// Screen order: the first field with an error takes the focus.
const ORDEM: (keyof LeadForm)[] = ['nome', 'whatsapp', 'email', 'empresaCargo', 'tamanhoEquipe', 'procura'];

function ler(form: HTMLFormElement): LeadForm {
	const d = new FormData(form);
	const v = (k: keyof LeadForm) => String(d.get(k) ?? '');
	return { nome: v('nome'), whatsapp: v('whatsapp'), email: v('email'), empresaCargo: v('empresaCargo'), tamanhoEquipe: v('tamanhoEquipe'), procura: v('procura'), mensagem: v('mensagem') };
}

const erroProps = (id: string, erro?: string) => (erro ? { 'aria-invalid': true, 'aria-describedby': `${id}-erro` } : {});

// Every text field here is required; only the message is optional, and its label says so.
function Texto({ nome, rotulo, erro, ...input }: { nome: keyof LeadForm; rotulo: string; erro?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
	const id = `d-${nome}`;
	return (
		<div className={s.campo}>
			<label htmlFor={id}>{rotulo}</label>
			<input id={id} name={nome} aria-required="true" {...input} {...erroProps(id, erro)} />
			{erro && (
				<p id={`${id}-erro`} className={s.erro}>
					{erro}
				</p>
			)}
		</div>
	);
}

// Single choice as styled native radios, so arrow keys move the choice (spec 5.7).
function Chips({ nome, legenda, opcoes, erro }: { nome: keyof LeadForm; legenda: string; opcoes: string[]; erro?: string }) {
	const id = `d-${nome}`;
	return (
		<fieldset role="radiogroup" aria-required="true" className={`${s.grupo} ${s.largo}`}>
			<legend>{legenda}</legend>
			<div className={s.chips}>
				{opcoes.map((o) => (
					<label key={o} className={s.chip}>
						<input type="radio" name={nome} value={o} {...erroProps(id, erro)} />
						<span>{o}</span>
					</label>
				))}
			</div>
			{erro && (
				<p id={`${id}-erro`} className={s.erro}>
					{erro}
				</p>
			)}
		</fieldset>
	);
}

export default function Diagnostico() {
	const [erros, setErros] = useState<LeadErrors>({});
	const [enviado, setEnviado] = useState(false);
	const sucesso = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (enviado) sucesso.current?.focus();
	}, [enviado]);

	// The prototype sends nothing (spec 6.1).
	function enviar(ev: React.FormEvent<HTMLFormElement>) {
		ev.preventDefault();
		const form = ev.currentTarget;
		const novos = validateLead(ler(form));
		setErros(novos);
		const primeiro = ORDEM.find((k) => novos[k]);
		if (!primeiro) {
			setEnviado(true);
			return;
		}
		const alvo = form.elements.namedItem(primeiro);
		const el = alvo instanceof RadioNodeList ? alvo[0] : alvo;
		if (el instanceof HTMLElement) el.focus();
	}

	// A fixed field drops its message at once; other messages keep the send's text until the next send,
	// so a phone being retyped never flashes "Falta o DDD" halfway through.
	function corrigir(ev: React.FormEvent<HTMLFormElement>) {
		const atuais = validateLead(ler(ev.currentTarget));
		setErros((antes) => {
			const r: LeadErrors = {};
			for (const k of ORDEM) if (antes[k] && atuais[k]) r[k] = antes[k];
			return r;
		});
	}

	return (
		<section id="diagnostico" className={`${lp.secEscura} ${s.secao}`}>
			<div className={`${lp.container} ${lp.secPad} ${lp.grade} ${s.grid}`}>
				<div>
					<h2 className={lp.h2}>Diagnóstico grátis</h2>
					<p className={lp.lead}>
						{diagnostico.texto}
						<Exemplo />
					</p>
					<ol className={s.passos}>
						{diagnostico.passos.map((p) => (
							<li key={p}>{p}</li>
						))}
					</ol>
				</div>
				<div className={s.cartao}>
					{enviado ? (
						<div ref={sucesso} tabIndex={-1} className={s.sucesso}>
							<p className={s.pronto}>Pronto. A G2B vai te chamar no WhatsApp para marcar o horário do seu diagnóstico.</p>
							<p className={s.aviso}>Protótipo: nada foi enviado.</p>
							<p>
								{/* unavailable until Gisele sends her number (links.whatsapp is a placeholder) */}
								<span className={lp.indisponivel}>Prefere falar agora? Chame no WhatsApp</span>
								<Exemplo />
							</p>
						</div>
					) : (
						<form noValidate onSubmit={enviar} onChange={corrigir} className={s.form}>
							<h3>Conte um pouco sobre sua equipe</h3>
							<div className={s.campos}>
								<Texto nome="nome" rotulo="Nome" erro={erros.nome} autoComplete="name" />
								<Texto nome="whatsapp" rotulo="WhatsApp" erro={erros.whatsapp} type="tel" inputMode="tel" autoComplete="tel" />
								<Texto nome="email" rotulo="E-mail corporativo" erro={erros.email} type="email" autoComplete="email" />
								<Texto nome="empresaCargo" rotulo="Empresa e cargo" erro={erros.empresaCargo} />
								<Chips nome="tamanhoEquipe" legenda="Tamanho da equipe de projetos" opcoes={diagnostico.tamanhos} erro={erros.tamanhoEquipe} />
								<Chips nome="procura" legenda="O que você procura" opcoes={diagnostico.procuras} erro={erros.procura} />
								<div className={`${s.campo} ${s.largo}`}>
									<label htmlFor="d-mensagem">Mensagem (opcional)</label>
									<textarea id="d-mensagem" name="mensagem" rows={3} />
								</div>
							</div>
							<button type="submit" className={`${lp.pill} ${s.enviar}`}>
								Agendar diagnóstico grátis
							</button>
							<p className={s.privacidade}>Seus dados ficam só com a G2B.</p>
						</form>
					)}
				</div>
			</div>
		</section>
	);
}
