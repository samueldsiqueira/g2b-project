import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateLead } from './validate.ts';

const valido = {
	nome: 'Mariana Costa',
	whatsapp: '(21) 98765-4321',
	email: 'mariana@empresa.com.br',
	empresaCargo: 'Empresa X, gerente de projetos',
	tamanhoEquipe: '11 a 50',
	procura: 'Oficina para a equipe',
};

test('form vazio', () => {
	assert.deepEqual(
		validateLead({ nome: '', whatsapp: '', email: '', empresaCargo: '', tamanhoEquipe: '', procura: '' }),
		{
			nome: 'Escreva seu nome.',
			whatsapp: 'Escreva seu WhatsApp com DDD.',
			email: 'Escreva seu e-mail.',
			empresaCargo: 'Escreva a empresa e o seu cargo.',
			tamanhoEquipe: 'Escolha o tamanho da equipe.',
			procura: 'Escolha o que você procura.',
		},
	);
});

test('form válido não tem erros', () => {
	assert.deepEqual(validateLead(valido), {});
});

test('telefones aceitos', () => {
	for (const whatsapp of ['(21) 98765-4321', '21987654321', '+55 21 98765-4321', '(21) 3333-4444']) {
		assert.equal(validateLead({ ...valido, whatsapp }).whatsapp, undefined, whatsapp);
	}
});

test('telefone sem DDD', () => {
	assert.equal(validateLead({ ...valido, whatsapp: '98765-4321' }).whatsapp, 'Falta o DDD. Exemplo: (21) 98765-4321');
});

test('telefone inválido', () => {
	assert.equal(validateLead({ ...valido, whatsapp: '123' }).whatsapp, 'Confira o número. Exemplo: (21) 98765-4321');
});

test('e-mails', () => {
	assert.equal(validateLead({ ...valido, email: 'ana@gmail.com' }).email, undefined);
	assert.equal(validateLead({ ...valido, email: 'voce@empresa.com.br' }).email, undefined);
	assert.equal(validateLead({ ...valido, email: 'ana@empresa' }).email, 'Confira o e-mail. Exemplo: voce@empresa.com.br');
});

test('espaços', () => {
	assert.equal(validateLead({ ...valido, nome: '   ' }).nome, 'Escreva seu nome.');
});
