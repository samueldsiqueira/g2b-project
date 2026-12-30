// Copy for the /prototipo landing page (spec section 6). Gisele's real content is marked
// "real"; everything else is example copy and must render with the <Exemplo /> tag.

export const menu = [
	{ label: 'Quem é Gisele', href: '#quem-e-gisele' },
	{ label: 'Sobre a G2B', href: '#sobre-g2b' },
	{ label: 'Oficinas', href: '#oficinas' },
	{ label: 'Soluções', href: '#solucoes' },
	{ label: 'Palestras & Mentoria', href: '#palestras-mentoria' },
	{ label: 'Conteúdos', href: '#conteudos' },
];

// Real links from app/page.tsx. The WhatsApp number is a placeholder (spec section 10, item 1).
export const links = {
	instagram: 'https://www.instagram.com/g2b_gestaodeprojetos/',
	linkedin: 'https://www.linkedin.com/in/gisele-blak-bernat/',
	youtube: 'https://www.youtube.com/@g2b425',
	telegram: 'http://t.me/g2b_gestaodeprojetos',
	email: 'contato@g2b.com.br',
	whatsapp: 'https://wa.me/5521999999999',
};

// Real.
export const topo = {
	subtitulo: 'Oficinas mão na massa e consultoria em gestão de projetos para empresas, com a Dra. Gisele Blak Bernat.',
	credenciais: 'Doutora pela UFRJ, PMP desde 2002 e Professora do Ano pelo PMI Rio.',
};

// Real (Gisele's draft, slides 2, 3 and 7).
export const bio = [
	'Engenheira civil, doutora, professora e consultora executiva em gestão de projetos, Gisele tem mais de 25 anos de experiência ajudando organizações e pessoas a transformarem ideias em projetos com resultados reais.',
	'Fundadora e CEO da G2B, atuou em empresas como Odebrecht, Bechtel, Vivo e Petrobras, e é professora convidada da FGV e da UFRJ. É autora de livros e artigos internacionais sobre riscos, sustentabilidade e sucesso em projetos.',
	'Reconhecida por unir método, sensibilidade e propósito, traduz conceitos complexos em práticas simples, aplicáveis e inspiradoras.',
];

export type Marco = { ano: number; rotulo: string; detalhe: string };
export type Periodo = { inicio: number; fim: number | 'hoje'; rotulo: string; detalhe: string; confirmado: boolean };
export type Faixa = { nome: string; exemplo?: boolean; selos?: boolean; marcos: Marco[]; periodos: Periodo[] };

export const trajetoriaSubtitulo = 'Transformando conhecimento técnico em resultados sustentáveis e humanos.';

// Education, certifications and the award are real. Unconfirmed periods only place the bars;
// their years show as "Anos a confirmar".
export const trajetoria: Faixa[] = [
	{
		nome: 'Formação',
		marcos: [
			{ ano: 1997, rotulo: 'Graduação UFRJ', detalhe: 'Engenharia Civil, UFRJ, cum laude' },
			{ ano: 2000, rotulo: 'Mestrado UFF', detalhe: 'Mestrado em Engenharia Civil de Produção, UFF' },
			{ ano: 2002, rotulo: 'Master GWU', detalhe: 'Master in Project Management, George Washington University' },
			{ ano: 2004, rotulo: 'IEDE Espanha', detalhe: 'Programa Internacional de Desarrollo Gerencial, IEDE, Espanha' },
			{ ano: 2009, rotulo: 'MBA IBMEC', detalhe: 'MBA Executivo em Gestão de Negócios, IBMEC' },
			{ ano: 2014, rotulo: 'USC, EUA', detalhe: 'Real Estate Development, University of Southern California' },
			{ ano: 2023, rotulo: 'Doutorado UFRJ', detalhe: 'Doutorado em Engenharia Ambiental, UFRJ' },
		],
		periodos: [],
	},
	{
		nome: 'Certificações',
		selos: true,
		marcos: [],
		periodos: [
			{ inicio: 2002, fim: 'hoje', rotulo: 'PMP desde 2002', detalhe: 'Project Management Professional, PMI', confirmado: true },
			{ inicio: 2020, fim: 'hoje', rotulo: 'DASSM desde 2020', detalhe: 'Disciplined Agile Senior Scrum Master, PMI', confirmado: true },
		],
	},
	{
		nome: 'Docência',
		marcos: [{ ano: 2019, rotulo: 'Professora do Ano, PMI Rio', detalhe: 'Prêmio PMI Rio Professor do Ano' }],
		periodos: [
			{ inicio: 2008, fim: 'hoje', rotulo: 'Professora convidada da FGV e da UFRJ', detalhe: 'Professora convidada da FGV e da UFRJ', confirmado: false },
		],
	},
	{
		nome: 'Carreira',
		exemplo: true,
		marcos: [],
		periodos: [
			{ inicio: 1997, fim: 2001, rotulo: 'Odebrecht', detalhe: 'Odebrecht', confirmado: false },
			{ inicio: 2001, fim: 2004, rotulo: 'Bechtel', detalhe: 'Bechtel', confirmado: false },
			{ inicio: 2004, fim: 2007, rotulo: 'Vivo', detalhe: 'Vivo', confirmado: false },
			{ inicio: 2007, fim: 2010, rotulo: 'Petrobras', detalhe: 'Petrobras', confirmado: false },
			{ inicio: 2010, fim: 'hoje', rotulo: 'G2B', detalhe: 'G2B, fundada por Gisele', confirmado: false },
		],
	},
];

// Real (draft, slide 11).
export const visao = {
	citacao:
		'Acredito em uma gestão que une técnica, propósito e ação, porque conhecimento só se transforma em resultado quando é aplicado com método e sentido.',
	assinatura: 'Gisele Blak Bernat, CEO da G2B',
	link: 'Conheça a G2B e veja como transformar conhecimento em entrega',
};

// The phrase is real (Instagram); the rest is example copy.
export const sobre = {
	frase: 'Você aprende muito. Mas aplica quanto?',
	texto:
		'Curso, certificação, palestra: a equipe sai cheia de ideias e, na segunda-feira, volta ao jeito de sempre. O PMI acompanha esse problema há anos na pesquisa Pulse of the Profession, que mede quanto do investimento em projetos se perde em entregas atrasadas, acima do orçamento ou sem o benefício esperado. A G2B existe para encurtar a distância entre aprender e aplicar.',
	passos: [
		{ titulo: 'Diagnóstico', texto: 'Entendemos onde a entrega trava: no processo, nas pessoas ou nas prioridades.' },
		{ titulo: 'Oficina', texto: 'A equipe pratica o método nos próprios projetos, não em exemplo de livro.' },
		{ titulo: 'Acompanhamento', texto: 'Seguimos junto até o novo jeito de trabalhar virar rotina.' },
	],
};

// Example copy.
export const oficinas = {
	intro: 'Encontros práticos, com os projetos reais da equipe na mesa. Cada oficina termina com um plano que a equipe já começa a usar.',
	itens: [
		{ tema: 'Gestão de projetos na prática', texto: 'Do escopo ao encerramento, com um método que a equipe inteira entende e usa.', para: 'equipes que tocam projetos sem um jeito comum de trabalhar.' },
		{ tema: 'Gestão de riscos', texto: 'Identificar, priorizar e responder aos riscos antes que eles virem problema.', para: 'projetos com prazo e orçamento apertados.' },
		{ tema: 'IA aplicada a projetos', texto: 'Usar IA para planejar, acompanhar e reportar, com critério e sem perder o controle.', para: 'gestores que querem ganhar tempo no dia a dia.' },
		{ tema: 'Ágil sem dogma', texto: 'Escolher o jeito de trabalhar que serve ao contexto, com a abordagem Disciplined Agile.', para: 'times migrando para o ágil, ou presos num ágil só de fachada.' },
		{ tema: 'Sustentabilidade em projetos', texto: 'Levar critérios ambientais e sociais para dentro do projeto, não só para o relatório.', para: 'empresas com metas de ESG.' },
		{ tema: 'PMO que ajuda', texto: 'Estruturar ou rever o escritório de projetos para apoiar as equipes, não só cobrar.', para: 'líderes que precisam enxergar o portfólio inteiro.' },
	],
};

// Example copy.
export const solucoes = {
	intro: 'Consultoria e assessoria empresarial para quando o problema não cabe numa oficina.',
	itens: [
		{ titulo: 'Estruturação de PMO', texto: 'Desenhamos com você o escritório de projetos do tamanho da sua empresa: papéis, ritos, indicadores e ferramentas.' },
		{ titulo: 'Diagnóstico de portfólio', texto: 'Olhamos todos os projetos juntos para decidir o que acelerar, o que pausar e o que encerrar.' },
		{ titulo: 'Gestão de riscos', texto: 'Montamos o processo de riscos com a sua equipe e acompanhamos os primeiros ciclos até ele andar sozinho.' },
	],
};

// Example copy.
export const palestras = {
	intro: 'Para eventos, convenções e lideranças que querem levar o tema para dentro da empresa.',
	itens: [
		{ formato: 'Palestra', duracao: '60 a 90 minutos', texto: 'Gestão de projetos, riscos, IA e sustentabilidade, com casos reais e a linguagem de quem está no dia a dia.' },
		{ formato: 'Workshop in-company', duracao: '4 a 8 horas', texto: 'Uma imersão prática com a sua equipe, montada a partir dos desafios da empresa.' },
		{ formato: 'Mentoria executiva individual', duracao: 'Encontros mensais de 1 hora', texto: 'Para líderes e gerentes de projeto que querem evoluir com acompanhamento próximo.' },
	],
};

// Placeholders until the real photos arrive (spec section 7).
export const bastidores = {
	intro: 'Fotos reais de oficinas, aulas e palestras entram aqui.',
	vagas: ['Oficina com equipe', 'Palestra', 'Sala de aula', 'Mentoria'],
};

// Example testimonials; "Experiência em" lists companies where Gisele worked, not clients.
export const depoimentos = {
	itens: [
		{ texto: 'Saímos da oficina com o plano do nosso projeto pronto e, pela primeira vez, todo mundo falando a mesma língua.', autor: 'Gerente de projetos, setor de energia' },
		{ texto: 'A Gisele traduz o método para a nossa realidade. A equipe aplicou na semana seguinte.', autor: 'Diretora de operações, construção civil' },
		{ texto: 'O diagnóstico mostrou onde a gente travava. Parecia óbvio depois, mas ninguém tinha visto.', autor: 'Coordenador de PMO, telecomunicações' },
	],
	// Official logos from Wikimedia Commons (public domain), unaltered; altura balances them optically, proporcao = width / height.
	experiencia: [
		{ nome: 'Odebrecht', logo: '/prototipo/marcas/odebrecht.svg', altura: 34, proporcao: 136.437 / 29.944 },
		{ nome: 'Bechtel', logo: '/prototipo/marcas/bechtel.svg', altura: 56, proporcao: 106.135 / 80 },
		{ nome: 'Vivo', logo: '/prototipo/marcas/vivo.svg', altura: 40, proporcao: 620.1 / 193.38 },
		{ nome: 'Petrobras', logo: '/prototipo/marcas/petrobras.svg', altura: 34, proporcao: 500 / 98 },
	],
};

// Real channels.
export const conteudos = [
	{ canal: 'Instagram', titulo: 'Pocket Pills', texto: 'A série de dicas curtas de gestão de projetos.', href: links.instagram },
	{ canal: 'YouTube', titulo: '@g2b425', texto: 'Os vídeos da G2B sobre gestão de projetos.', href: links.youtube },
	{ canal: 'LinkedIn', titulo: 'Gisele Blak Bernat', texto: 'O perfil da Gisele, com artigos e novidades.', href: links.linkedin },
];

// The pitch is example copy; the fields and choices come from spec 6.1.
export const diagnostico = {
	texto: 'Uma conversa de 45 minutos com a Gisele sobre os projetos da sua equipe: onde a entrega trava e o que fazer primeiro.',
	passos: [
		'Você conta sobre sua equipe no formulário.',
		'A G2B te chama no WhatsApp para marcar o horário.',
		'Na conversa, você sai com o diagnóstico e um caminho sugerido, sem compromisso.',
	],
	tamanhos: ['até 10', '11 a 50', '51 a 200', 'mais de 200'],
	procuras: ['Oficina para a equipe', 'Consultoria em projetos', 'Palestra', 'Mentoria', 'Ainda não sei'],
};

// Example copy.
export const faq = [
	{ pergunta: 'Como funciona o diagnóstico grátis?', resposta: 'Você preenche o formulário, a G2B te chama no WhatsApp e vocês marcam uma conversa de 45 minutos por vídeo. Você sai com o diagnóstico e um caminho sugerido.' },
	{ pergunta: 'O diagnóstico é grátis mesmo?', resposta: 'É. Sem custo e sem compromisso de contratar nada depois.' },
	{ pergunta: 'As oficinas são presenciais ou online?', resposta: 'Os dois. Presenciais na sua empresa ou online ao vivo, para equipes em qualquer cidade.' },
	{ pergunta: 'Vocês montam oficinas in-company?', resposta: 'Sim. A oficina é montada a partir dos projetos e dos desafios da sua equipe.' },
	{ pergunta: 'Em quanto tempo a equipe começa a aplicar?', resposta: 'Na semana seguinte. Cada oficina termina com um plano de ação para os projetos reais da equipe.' },
	{ pergunta: 'Atendem empresas de que tamanho?', resposta: 'De equipes pequenas a grandes empresas. O formato muda conforme o tamanho e o momento da equipe.' },
];

export const rodape = 'G2B®, uma empresa nacional.';
