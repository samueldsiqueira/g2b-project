# G2B — Landing page de funil (protótipo) · Design

Data: 2026-12-30 · Cliente: Gisele Blak Bernat (G2B · Good to Be) · Domínio: g2b.com.br

## 1. Intenção e porquê

A Gisele quer uma landing page que funcione como **funil de captação de leads**, não um site institucional. O trabalho anterior (página recuperada do Wayback Machine e a rota `/feat/prototipo`, feita por agentes há mais de um ano) fica para trás: a página nova é julgada por outra métrica.

**Métrica de sucesso: diagnósticos gratuitos agendados.** A conversão é a que a própria Gisele escreveu no esboço dela: "Agende um diagnóstico grátis!".

Esta etapa entrega um **protótipo navegável**, feito como página de verdade no projeto Next.js, num branch próprio. A Gisele vê o protótipo pelo link de preview da Vercel e aprova o visual e a disposição antes do lançamento.

### Fontes que definem o conteúdo

| Fonte | O que vale dela |
|---|---|
| Esboço da Gisele (`C:\Users\Admin\Downloads\Draft do Site.pptx`, 12 slides, 6 ocultos) | **A disposição e o conteúdo:** ordem das seções, textos, menu e botão. As cores e o visual dela **não** valem; servem só para dar a ideia (Samuel, 2026-12-30). |
| trentim.com | **Estilo:** premium, escuro, confiante, uma única porta de conversão com formulário qualificador. Nada de copiar texto, layout ou os cacoetes visuais dele. |
| Logo de 2010 (`nogithubup/`) | Formas e cores originais da marca, **repaginadas sem perder a originalidade**. |
| Instagram @g2b_gestaodeprojetos | Tom de voz, bio atual, a frase "Você aprende muito! Mas aplica quanto?" e a existência de fotos reais dela em aula e em oficinas. |
| `nogithubup/` (diplomas, fotos, kit de marca) | Material para trazer para o site, em versão melhor quando o original for fraco. |

## 2. Objetivos, não-objetivos e anti-objetivos

**Objetivos**
- Uma página única e longa que leve o visitante (vindo de Instagram, LinkedIn e indicações) até o formulário de diagnóstico.
- Visual de nível premium e com identidade própria: a direção **Cronograma** (seção 5), nas cores da G2B em tons atuais.
- Logo da G2B redesenhado em vetor: mesmo desenho e mesmas três cores, com acabamento atual.
- Usar o conteúdo real da Gisele onde ele existe, e exemplos marcados onde não existe.
- Funcionar bem no celular, onde chega o tráfego do Instagram.

**Não-objetivos desta etapa**
- Envio real do formulário (e-mail, CRM ou agenda), analytics e pixel: ficam para a etapa de lançamento (seção 9).
- Blog, CMS, várias páginas, área de cursos, checkout, versão em inglês.
- Funil por isca digital (e-book etc.).
- Logo novo: é repaginada, não troca.
- Substituir a página "em construção" que está no ar em `/`.

**Anti-objetivos** (o que torna o trabalho um fracasso mesmo que funcione)
- Depoimento, número, data, case ou logo de cliente **inventado ir ao ar como se fosse real**. Todo conteúdo de exemplo leva a etiqueta visível **"exemplo"** no protótipo.
- Parecer cópia do Trentim: não usar "tirar/sair do papel" no título nem reproduzir as seções dele uma a uma.
- Várias portas competindo: o único chamado principal é o diagnóstico. Os outros botões só levam a âncoras da própria página.
- Mexer na página que está no ar antes da aprovação, inclusive pelos arquivos que ela compartilha com o protótipo (seção 3).
- Parecer página genérica gerada por IA: rótulo em caixa alta acima de cada título, números grandes com legenda pequena, cards numerados sem sequência, setas "→" nos botões, textos separados por "·", animação de entrada em toda seção.

## 3. Restrições

- **Stack existente:** Next.js 14.2 (App Router), React 18, Tailwind 3.4, framer-motion 12, react-icons. Nada de dependências novas sem necessidade.
- **O `main` publica direto em produção.** O site g2b.com.br roda na Vercel; os deployments do GitHub mostram "Production" para cada merge no `main` e "Preview" para os branches (conferido em 2026-12-30). Por isso o protótipo fica num branch e só entra no `main` no lançamento.
- **Arquivos compartilhados com a página no ar:** `tailwind.config.ts`, `app/layout.tsx` e `app/globals.css` também servem a página "em construção". Os tokens novos entram ao lado dos `g2b-*` sem mudar os valores deles. As fontes do protótipo carregam só na rota dele, por exemplo com `next/font` no layout da rota. Carregar a Poppins 600 no `globals.css` mudaria o seminegrito da página no ar, que hoje sai em 700 porque o 600 não é carregado.
- **noindex** na rota do protótipo (os previews da Vercel já não são indexados; isto cobre um merge acidental).
- **Preview pode pedir login:** a Vercel costuma proteger os previews. Para a Gisele abrir, gerar o link de compartilhamento no painel da Vercel ou liberar a proteção do preview.
- **`nogithubup/` não é versionada** (está no `.gitignore`). O que for usado vai para `public/` em versão otimizada para web.
- **Os recortes da Gisele** (`public/gisele/png-sem-fundo/`) têm 3000×4500 px e de 15 a 23 MB cada. Gerar versões para web é obrigatório (com `next/image` ou arquivos menores).
- **Arquivos pessoais já públicos (risco atual, fora do protótipo):** `public/gisele/` contém diplomas escaneados, certificados do PMI em PDF, 11 fotos originais de cerca de 5 MB cada, o kit de logo (TIF e EPS) e a pasta `__MACOSX`. Tudo isso pode ser baixado hoje em g2b.com.br/gisele/… (o certificado de Professor do Ano responde 200) e está no repositório, que é público no GitHub. O protótipo não usa esses arquivos diretamente; a limpeza é decisão do Samuel (seção 10).
- **LinkedIn inacessível** sem login: as datas da carreira ficam como exemplo (seção 6, linha da Trajetória).
- **Geração de imagem da Gisele:** ela pediu o uso de IA e autorizou. O gerador do Figma só trabalha a partir de texto e serve para fundos, não para o rosto dela. Para gerá-la em cena é preciso o Weave com as fotos dela como referência, e a conta ainda não está ligada.
- O número de WhatsApp em `components/WhatsAppButton.tsx` é de exemplo (`5521999999999`).

## 4. Abordagens consideradas

| Abordagem | Troca | Status |
|---|---|---|
| **1. Rodada de direções visuais no navegador, depois protótipo em código no projeto** | O que a Gisele aprova é o que vai ao ar, já responsivo e com animação. Os comentários dela chegam por intermédio do Samuel. | **Escolhida.** O Samuel passou a decisão do "como" ("siga tranquilo", "abre no meu navegador"). |
| 2. Figma primeiro, código depois | Bom para comentar e para um designer humano continuar, mas é trabalho em dobro, e animação e celular só aparecem no fim. | Descartada |
| 3. Direto para o código, sem rodada de direções | Mais rápido, mas a repaginada da marca viraria decisão de uma pessoa só. | Descartada |

**Direções visuais:** mostrei A · Noite violeta, B · Roxo vibrante e C · Clara editorial. O Samuel disse que as cores do esboço são duras e que devemos ter "nossa versão". Escolhi uma quarta, D · Violeta profundo, e depois, a pedido do Samuel, a revisei com o skill **frontend-design**, que a transformou na direção **Cronograma**. O mockup está em `.superpowers/brainstorm/16104-1798639175/content/direcao-cronograma.html` (arquivo local, fora do git). Tudo o que importa dele está descrito abaixo.

**O que a revisão trocou, e por quê** (para ninguém reintroduzir):

| Antes (D) | Agora (Cronograma) | Por quê |
|---|---|---|
| Palavra-chave do título em amarelo | O título vira um cronograma: ideias, projetos e resultados reais em barras que avançam até um marco | O amarelo passa a significar "resultado", e o título fala a língua de quem gerencia projetos |
| Brilho radial e grade decorativa | Fundo roxo liso com as colunas de um cronograma | A grade passa a medir tempo |
| Faixa de números grandes no topo | Uma frase de credenciais; os anos aparecem na trajetória | Número grande com legenda pequena é o tratamento padrão de página gerada |
| Quatro cards numerados (01 a 04) no "Quem é" | Linha do tempo com anos reais | O conteúdo não era uma sequência |
| Rótulos em caixa alta acima de cada título, "·" e "→" | Removidos; o título da seção é o item do menu | Cacoetes de modelo |
| Animação de entrada em toda seção | Um só momento: o título se desenha ao abrir a página | Movimento só para chamar atenção, uma vez |
| Fundo quase preto `#170B30` | Roxo noite `#2C1358` | Quase preto com um acento é padrão genérico, e a marca é roxa |
| Foto colorida no "Quem é" | Preto e branco | Como no esboço dela, e neutraliza a camisa rosa contra o roxo |

## 5. Sistema visual (direção Cronograma)

### 5.1 Conceito
A página fala a língua de quem gerencia projetos: **o cronograma é o sistema visual.** Colunas de tempo, barras de tarefa e marcos carregam informação de verdade. O marco é o "olho" do logo (anel com ponto amarelo). Há um só elemento ousado, o título-cronograma do topo (5.5); o resto fica quieto e disciplinado.

### 5.2 Cores

Os mesmos três matizes do logo de 2010 (`#542C84` roxo, `#C1202A` vermelho, `#EFC21C` amarelo), em tons atuais.

| Token (novo) | Hex | Uso |
|---|---|---|
| `brand-noite` | `#2C1358` | Fundo das seções escuras e cor do texto nas claras |
| `brand-violeta` | `#6B3FC6` | Barra "em andamento", marcos e períodos confirmados da trajetória, links no claro |
| `brand-lilas` | `#CBB8F7` | Texto secundário no escuro, barra "planejada" (contorno), períodos com anos a confirmar |
| `brand-amarelo` | `#F5C33B` | **Só** o marco de resultado e o botão de diagnóstico |
| `brand-vermelho` | `#D93A3F` | **Só** o "2" do logo, mensagens de erro e a etiqueta "exemplo" |
| `brand-papel` | `#F7F4FC` | Fundo das seções claras |
| `brand-muted` | `#5B4F78` | Texto secundário no claro |
| `brand-hair` | `#E4DDF1` | Linhas de grade no claro |

Contrastes conferidos: branco sobre noite 15:1; noite sobre amarelo 9,5:1; branco sobre violeta 6,6:1; muted sobre papel 6,8:1; vermelho sobre branco 4,5:1. Os tokens `g2b-*` antigos ficam como estão.

### 5.3 Tipografia
- **Poppins, uma família só.** Foi escolhida no PR #5 do projeto e combina com a geometria circular do logo. A personalidade vem do tratamento (5.5), não de uma segunda fonte.
- Pesos: 300 para títulos; 300 itálico para a voz da Gisele (citações); 400 para texto; 500 para menu, rótulos e legenda; 600 para botões e subtítulos.
- Escala (px, desktop): **12 · 14 · 18 · 24 · 36 · 48 · 60**. h1 60 (36 no celular), h2 48 (36 no celular), citação grande 36 (24 no celular), texto 18, rótulos 14, eixo e dicas do gráfico 12.
- Entrelinha 1,6 no texto e de 1,1 a 1,2 nos títulos; tracking de −0,02em nos títulos. Linhas de texto com menos de 80 caracteres (cerca de 64 no corpo).
- Tudo em caixa baixa de frase. Nenhum rótulo em caixa alta.

### 5.4 Layout e grade
- Grade de 12 colunas. Nas seções escuras ela fica visível como as colunas de um cronograma: uma linha fina por coluna ("semana", lilás a 6%) e uma um pouco mais marcada a cada 4 colunas ("mês", lilás a 14%).
- Tudo alinhado à esquerda. Seções escuras e claras se alternam.
- Topo:

```
 g2b      Quem é Gisele  Sobre a G2B  Oficinas  Soluções  Palestras & Mentoria  Conteúdos  (Agendar diagnóstico)
 ┊    ┊    ┊    ┊    ┊    ┊    ┊    ┊    ┊    ┊    ┊    ┊
 Soluções que transformam                                   ┌──────────────┐
 [ideias         ]                                          │              │
      em [projetos            ]                             │  foto Gisele │
             com [resultados reais.                ] ◉      │  (em cor)    │
 Oficinas mão na massa e consultoria em gestão de projetos… │              │
 (Agendar diagnóstico grátis)   Quem é Gisele               │              │
 Doutora pela UFRJ, PMP desde 2002 e Professora do Ano…     └──────────────┘
```

### 5.5 O título-cronograma (o elemento memorável)
- O texto da Gisele em quatro linhas: "Soluções que transformam" / "ideias" / "em projetos" / "com resultados reais."
- Cada palavra-chave fica numa **barra de tarefa que começa e termina em colunas da grade.** No desktop: "ideias" da coluna 0 à 4, "projetos" da 2 à 7, "resultados reais." da 4 à 13. As palavras de ligação ("em", "com") ficam à esquerda da barra, alinhadas à direita, como o nome de uma tarefa num gráfico de Gantt.
- Estados: "ideias" = planejada (só contorno lilás); "projetos" = em andamento (violeta, texto branco); "resultados reais." = entregue (amarelo, texto noite), seguida do **marco**: anel branco com ponto amarelo, o olho do logo.
- Cantos das barras levemente arredondados (cerca de 0,12em), nunca pílula: é barra de cronograma, não etiqueta.
- **O único movimento automático da página:** ao abrir, as barras se desenham da esquerda para a direita em sequência (começando em 0,2s, 0,8s e 1,4s, cada uma em 0,7s) e o marco aparece por último (2s). O texto aparece desde o início; só as barras animam. Com `prefers-reduced-motion`, tudo já aparece pronto.
- O h1 é texto de verdade (o leitor de tela lê a frase normalmente). Barras e marco são decorativos (`aria-hidden` no marco).
- Celular: mesma estrutura, com degraus menores e h1 de 36px; a foto fica abaixo dos botões.

### 5.6 Trajetória (linha do tempo)
Segue o skill de visualização de dados (dataviz).
- **Faixas:** Formação (marcos no ano de conclusão), Certificações (períodos até hoje), Docência (período e marco do prêmio), Carreira (períodos com anos a confirmar). Os dados estão na seção 6.
- **Eixo** de 1995 a hoje, com marcas a cada 5 anos e linhas de grade finas e sólidas (`brand-hair`). "Hoje" é uma linha de referência tracejada (1,5px, 6 cheio e 4 vazio) em `brand-muted`, com o rótulo "hoje".
- **Cor:** violeta = dado confirmado; lilás = anos a confirmar (exemplo), sempre com rótulo, legenda e a etiqueta "exemplo". O violeta passou no validador do skill sobre o fundo papel. O lilás é tom de contexto e tem só 1,6:1 de contraste, por isso exige rótulo visível e a versão em lista.
- **Marcas:** barras de no máximo 24px de altura, cantos de 4px e 2px de folga entre barras encostadas; marcos de 12px com anel de 2px na cor do fundo.
- **Rótulos:** diretos nos marcos de formação, alternando acima e abaixo para não colidir; o nome vai dentro da barra só quando cabe com folga.
- **Interação:** cada marca mostra uma dica ao passar o mouse e ao receber foco pelo teclado, com o ano em destaque e a descrição depois. Área de toque de pelo menos 24px. A dica não sai dos limites do gráfico.
- **Acessibilidade:** abaixo do gráfico, "Ver a trajetória em lista" abre a mesma informação em lista. No celular, a lista substitui o gráfico.

### 5.7 Componentes
- **Botão principal:** pílula amarela com texto noite, só para o diagnóstico. **Secundário:** link de texto sublinhado. Nenhuma seta.
- **Cartão do formulário:** branco, com cantos de cerca de 16px, diferente das pílulas (hierarquia).
- **Cards** só onde há itens comparáveis (oficinas, soluções, formatos), sem numeração. **Numeração** só em sequência de verdade: os 3 passos do diagnóstico e o método da G2B.
- Escolha única do formulário em "chips", funcionando como grupo de rádio acessível pelo teclado.
- Foco visível em tudo que é clicável.

### 5.8 Fotos
Topo em cor (recorte 1, braços cruzados). "Quem é" em preto e branco (recorte 3), como no esboço dela.

### 5.9 Logo repaginado

É o mesmo g2b de 2010, redesenhado sobre o original e conferido por sobreposição. As mudanças: os dois anéis com o mesmo raio, pontas arredondadas, o topo do "2" alinhado ao topo dos anéis, a base do "2" na linha do rabo do "g" e "Good to Be" em Poppins 600.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="160 112 525 372" role="img" aria-label="G2B Good to Be">
  <g fill="none" stroke-width="28" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="268" cy="297" r="84" stroke="var(--p)"/>
    <path d="M352 297 V376 A84 84 0 0 1 195.25 418" stroke="var(--p)"/>
    <path d="M489 136 V297" stroke="var(--p)"/>
    <circle cx="573" cy="297" r="84" stroke="var(--p)"/>
    <circle cx="268" cy="297" r="19" fill="var(--y)" stroke="none"/>
    <circle cx="573" cy="297" r="19" fill="var(--y)" stroke="none"/>
    <path d="M352 278 A68 68 0 1 1 470.84 326.15 L352 460 H489" stroke="var(--r)"/>
    <text x="515" y="470" font-family="Poppins" font-weight="600" font-size="27" fill="var(--y)" stroke="none">Good to Be</text>
  </g>
</svg>
```

Variantes por cor (`--p` g e b, `--r` o "2", `--y` pontos e tagline):
- **Fundo escuro:** `#FFFFFF` / `#D93A3F` / `#F5C33B`
- **Fundo claro:** `#2C1358` / `#D93A3F` / `#F5C33B`
- **Cores de 2010** (referência): `#542C84` / `#C1202A` / `#EFC21C`

Para arquivos estáticos (favicon, imagem de compartilhamento, e-mail), converta o texto em contorno ou exporte em PNG, porque um SVG solto não garante a fonte Poppins.

### 5.10 Texto
- Frases curtas, verbos simples, caixa baixa de frase, sem enfeite.
- **O botão tem o mesmo nome em toda a página:** "Agendar diagnóstico grátis" (no menu, "Agendar diagnóstico"). O esboço diz "Agende um diagnóstico grátis"; usei o mesmo verbo no infinitivo para que todos os botões fiquem iguais.
- Títulos de seção iguais aos itens do menu, exceto o "Quem é", que abre com o nome dela.
- Erros dizem o que falta e como corrigir, por exemplo "Falta o DDD. Exemplo: (21) 98765-4321".

## 6. A página, seção por seção

A ordem segue o esboço e o menu da Gisele: topo, "Quem é", trajetória e visão e propósito; depois Sobre a G2B, Oficinas, Soluções, Palestras & Mentoria e Conteúdos. Os blocos de funil (bastidores, depoimentos, diagnóstico e perguntas) entram nesse fluxo. **Real** = conteúdo dela; **exemplo** = texto provisório no tom dela, com a etiqueta visível.

| # | Seção (âncora) | Fundo | Conteúdo | Origem |
|---|---|---|---|---|
| 1 | Cabeçalho fixo | escuro translúcido | Logo; menu dela: **Quem é Gisele · Sobre a G2B · Oficinas · Soluções · Palestras & Mentoria · Conteúdos**; botão "Agendar diagnóstico". No celular: menu sanduíche e o botão sempre visível. | Real |
| 2 | Topo `#inicio` | escuro | Título-cronograma (5.5). Subtítulo: "Oficinas mão na massa e consultoria em gestão de projetos para empresas, com a Dra. Gisele Blak Bernat." Botão "Agendar diagnóstico grátis" (para `#diagnostico`) e link "Quem é Gisele" (para `#quem-e-gisele`). Credenciais em uma frase: "Doutora pela UFRJ, PMP desde 2002 e Professora do Ano pelo PMI Rio." Foto: recorte 1 em cor. | Título e credenciais reais; o subtítulo descreve o que a G2B faz |
| 3 | Quem é Gisele `#quem-e-gisele` | claro | Título "Gisele Blak Bernat". A bio do esboço (slides 2, 3 e 7) em três parágrafos: formação e experiência; G2B, empresas e docência; "unir método, sensibilidade e propósito". Foto: recorte 3 em preto e branco. | Real |
| 4 | Trajetória `#trajetoria` | claro (continua a anterior) | Título "Trajetória", subtítulo dela: "Transformando conhecimento técnico em resultados sustentáveis e humanos." Linha do tempo (5.6) com os selos PMP e DASSM do esboço ao lado. **Formação:** Engenharia Civil UFRJ 1997 (*cum laude*), mestrado em Engenharia Civil de Produção UFF 2000, Master in Project Management George Washington University 2002, Programa Internacional de Desarrollo Gerencial IEDE (Espanha) 2004, MBA Executivo em Gestão de Negócios IBMEC 2009, Real Estate Development University of Southern California 2014, doutorado em Engenharia Ambiental UFRJ 2023. **Certificações:** PMP desde 2002, DASSM desde 2020. **Docência:** professora convidada da FGV e da UFRJ (anos a confirmar); Professora do Ano, PMI Rio, 2019. **Carreira:** Odebrecht, Bechtel, Vivo, Petrobras e G2B, com anos a confirmar (o kit de marca de 2010 sugere a G2B desde 2010). | Formação, certificações e prêmio reais; carreira e início da docência exemplo |
| 5 | Visão e propósito | claro, faixa larga | Citação em 300 itálico grande, alinhada ao início do eixo da trajetória: "Acredito em uma gestão que une técnica, propósito e ação, porque conhecimento só se transforma em resultado quando é aplicado com método e sentido." Assinatura: "Gisele Blak Bernat, CEO da G2B". Link dela: "Conheça a G2B e veja como transformar conhecimento em entrega" (para `#sobre-g2b`). | Real (slide 11) |
| 6 | Sobre a G2B `#sobre-g2b` | escuro | Abre com a frase do Instagram dela, "Você aprende muito. Mas aplica quanto?", e um parágrafo sobre projetos que não entregam o esperado (com fonte citável, por exemplo um relatório do PMI, em texto, não como número gigante). Depois o método em três passos numerados (por exemplo diagnóstico, oficina e acompanhamento). | Frase real; resto exemplo |
| 7 | Oficinas `#oficinas` | claro | De 4 a 6 cards com tema, descrição curta e "Indicada para:", sem numeração. Temas que a formação dela sustenta: gestão de projetos na prática, gestão de riscos, IA aplicada a projetos, ágil (DASSM), sustentabilidade em projetos, PMO. | Exemplo |
| 8 | Soluções `#solucoes` | escuro | Consultoria e assessoria empresarial: 3 cards (por exemplo estruturação de PMO, diagnóstico de portfólio, gestão de riscos). | Exemplo |
| 9 | Palestras & Mentoria `#palestras-mentoria` | claro | Formatos com duração: palestra, workshop in-company, mentoria executiva individual. | Exemplo |
| 10 | Bastidores `#bastidores` | escuro | Galeria com 4 vagas no protótipo, preenchidas com placeholders marcados (seção 7). | Pendente |
| 11 | Depoimentos `#depoimentos` | claro | De 2 a 3 depoimentos e a faixa "Experiência em" com Odebrecht, Bechtel, Vivo e Petrobras em texto (seção 8). | Depoimentos exemplo |
| 12 | Conteúdos `#conteudos` | escuro | Três cards levando a Instagram (série Pocket Pills), YouTube (@g2b425) e LinkedIn. Os links reais estão em `app/page.tsx`. | Real (links) |
| 13 | **Diagnóstico grátis** `#diagnostico` | escuro | Esquerda: título "Diagnóstico grátis"; "Uma conversa de 45 minutos com a Gisele sobre os projetos da sua equipe: onde a entrega trava e o que fazer primeiro."; três passos: você conta sobre sua equipe no formulário; a G2B te chama no WhatsApp para marcar o horário; na conversa, você sai com o diagnóstico e um caminho sugerido, sem compromisso. Direita: o formulário (6.1). | Texto exemplo |
| 14 | Perguntas frequentes `#faq` | claro | De 5 a 6 perguntas em sanfona (como funciona o diagnóstico, quanto custa, formatos, in-company, prazos). | Exemplo |
| 15 | Rodapé | escuro | Logo, contato@g2b.com.br, WhatsApp, Instagram, LinkedIn, YouTube, Telegram, "G2B®, uma empresa nacional." | Real (exceto o número de WhatsApp) |

### 6.1 Formulário de diagnóstico (a conversão)
- Título do cartão: "Conte um pouco sobre sua equipe".
- Campos: **Nome**\*, **WhatsApp**\*, **E-mail corporativo**\*, **Empresa e cargo**\*, **Tamanho da equipe de projetos** (escolha única: até 10 · 11 a 50 · 51 a 200 · mais de 200), **O que você procura** (escolha única: Oficina para a equipe · Consultoria em projetos · Palestra · Mentoria · Ainda não sei), Mensagem (opcional).
- Botão: "Agendar diagnóstico grátis". Abaixo: "Seus dados ficam só com a G2B."
- Validação no navegador (obrigatórios, formato de e-mail e de telefone), com mensagens que dizem o que falta e como corrigir.
- **No protótipo o envio não vai a lugar nenhum.** O estado de sucesso diz "Pronto. A G2B vai te chamar no WhatsApp para marcar o horário do seu diagnóstico." e mostra um aviso visível: "Protótipo: nada foi enviado." Como o protótipo só existe no preview (seção 3), nenhum cliente real chega a ele.
- Todos os botões de diagnóstico da página levam a `#diagnostico`.

### 6.2 WhatsApp
**Decisão minha:** no protótipo não há botão flutuante de WhatsApp, para manter uma porta só e porque conversa no WhatsApp não entra na métrica. O WhatsApp aparece no rodapé e no estado de sucesso do formulário ("Prefere falar agora? Chame no WhatsApp"). O componente `WhatsAppButton` existente não entra na página nova.

## 7. Imagens

| Vaga | O que usar agora | Versão final |
|---|---|---|
| Topo e "Quem é" | Recortes reais `gisele-sem-fundo-1` (em cor) e `-3` (em preto e branco), em versão web | Os mesmos |
| Bastidores e fotos de palco | 4 placeholders marcados. **Decisão minha:** nada de composições com o gerador do Figma no protótipo. Elas gastam créditos e, com só 5 poses da mesma sessão e a mesma roupa, ficariam repetitivas e posadas. | Fotos reais (originais do Instagram, uma sessão na próxima oficina) e fotos dela em palco geradas no Weave com as fotos dela como referência (o custo aparece antes de cada geração), depois que o Samuel ligar a conta |
| Selos PMP e DASSM | Imagens do esboço (`ppt/media/image7` e `image8`) | As mesmas, ou as oficiais do Credly |
| Formação | Texto, dentro da trajetória | Igual |

Ficam fora: as 11 fotos de estúdio da FGV (são retratos, não servem para Bastidores), os selfies de webcam (`nogithubup/Fotos Caseiras`, de 269 a 960 px) e os diplomas escaneados como imagem (viram texto).

## 8. O que fica a critério de quem constrói
- A divisão em componentes, os nomes de arquivos, o nome do branch e a rota do protótipo. Sugestão: `app/lp/page.tsx` e `components/lp/*`, deixando `/feat/prototipo` e os componentes antigos como estão.
- Espaçamentos, breakpoints e tamanhos exatos, dentro da escala e das regras da seção 5.
- Como carregar a Poppins só na rota (`next/font/google` recomendado).
- O texto dos blocos de exemplo, no tom do Instagram dela (direto, com humor leve), sem inventar números como fato.
- Ícones (react-icons já está instalado).
- Logos de empresas e instituições: só se houver arte oficial; senão, nomes em texto. Nunca dar a entender que são clientes da G2B quando são empresas onde ela trabalhou ("Experiência em", não "Clientes").
- O posicionamento fino das dicas do gráfico.

## 9. Fora desta etapa (decidir antes do lançamento)
- Para onde vai o lead: e-mail para contato@g2b.com.br, CRM ou link de agenda (Calendly, Google Agenda). Com agenda online, o botão "Agendar" passa a agendar de fato.
- Medição dos diagnósticos agendados: evento de conversão no Vercel Analytics ou GA4, e Meta Pixel se ela anunciar no Instagram.
- Levar a página para `/`, tirar o noindex e aposentar a página "em construção" e a rota `/feat/prototipo`.
- Política de privacidade (LGPD), já que o formulário coleta dados pessoais.

## 10. Pendências que dependem da Gisele ou do Samuel
1. Número de WhatsApp oficial.
2. Ligar a conta do Figma ao Weave, para gerar as fotos dela em palco; até lá, placeholders.
3. Originais em alta das fotos de aula e oficina que estão no Instagram.
4. LinkedIn em PDF, para completar a carreira com os anos de cada empresa, o início da docência e a fundação da G2B.
5. Depoimentos reais (as recomendações do LinkedIn servem).
6. Lista real de oficinas, soluções e formatos de palestra.
7. Confirmar o prêmio: o certificado diz "Prêmio PMI Rio Professor do Ano **2019**", entregue no Awards 2020; o esboço diz "Professora do Ano 2020". O protótipo usa 2019.
8. Confirmar a bio: o protótipo usa a versão longa do esboço, em três parágrafos.
9. Decidir sobre os arquivos pessoais em `public/gisele/` (diplomas, certificados, fotos originais), hoje públicos no site e no GitHub (seção 3).
