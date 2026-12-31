export type LeadForm = {
	nome: string;
	whatsapp: string;
	email: string;
	empresaCargo: string;
	tamanhoEquipe: string;
	procura: string;
	mensagem?: string;
};

export type LeadErrors = Partial<Record<keyof LeadForm, string>>;

const EXEMPLO_TEL = 'Exemplo: (21) 98765-4321';

function erroTelefone(valor: string): string | undefined {
	let d = valor.replace(/\D/g, '');
	if ((d.length === 12 || d.length === 13) && d.startsWith('55')) d = d.slice(2);
	if (d.length === 10 || d.length === 11) return undefined;
	if (d.length === 8 || d.length === 9) return `Falta o DDD. ${EXEMPLO_TEL}`;
	return `Confira o número. ${EXEMPLO_TEL}`;
}

export function validateLead(v: LeadForm): LeadErrors {
	const e: LeadErrors = {};
	if (!v.nome.trim()) e.nome = 'Escreva seu nome.';
	if (!v.whatsapp.trim()) e.whatsapp = 'Escreva seu WhatsApp com DDD.';
	else {
		const tel = erroTelefone(v.whatsapp);
		if (tel) e.whatsapp = tel;
	}
	if (!v.email.trim()) e.email = 'Escreva seu e-mail.';
	else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Confira o e-mail. Exemplo: voce@empresa.com.br';
	if (!v.empresaCargo.trim()) e.empresaCargo = 'Escreva a empresa e o seu cargo.';
	if (!v.tamanhoEquipe) e.tamanhoEquipe = 'Escolha o tamanho da equipe.';
	if (!v.procura) e.procura = 'Escolha o que você procura.';
	return e;
}
