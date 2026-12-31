# Protótipo da landing page G2B em /prototipo · Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir a landing page de funil da G2B na rota `/prototipo` e publicá-la como preview da Vercel a partir de um branch, sem tocar na produção.

**Architecture:** A rota `app/prototipo` é isolada. Ela tem layout próprio, com Poppins via `next/font` e `noindex`, e estilos em CSS Modules, com os tokens como variáveis CSS. Nenhum arquivo compartilhado com a página no ar é alterado. Textos e dados ficam em `lib/lp/content.ts`. A lógica pura (validação do formulário e escala da linha do tempo) fica em `lib/lp`, com testes `node:test`. Cada seção é um componente em `components/lp`, server component por padrão. Só `Header` (menu no celular) e `Diagnostico` (formulário) são client components.

**Tech Stack:** Next.js 14.2.5 (App Router), React 18, TypeScript, CSS Modules, `next/font/google`, `next/image`; testes com `node --test` (Node 26 roda `.ts` com type stripping), sem dependências novas.

**Spec:** `docs/superpowers/specs/2026-12-30-g2b-landing-funil-design.md`

## Global Constraints

- Não alterar `tailwind.config.ts`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx` nem `app/feat/prototipo/*`.
- Nenhuma dependência nova.
- Tokens: noite `#2C1358`, violeta `#6B3FC6`, lilás `#CBB8F7`, amarelo `#F5C33B`, vermelho `#D93A3F`, papel `#F7F4FC`, muted `#5B4F78`, hair `#E4DDF1`.
- Amarelo só no marco do título e nos botões de diagnóstico. Vermelho só no "2" do logo, nos erros e na etiqueta "exemplo".
- Poppins 300, 400, 500, 600 e 300 itálico. Caixa baixa de frase. Nenhum rótulo em caixa alta, nenhum "→", nenhum "·" separando textos.
- Escala: 12 · 14 · 18 · 24 · 36 · 48 · 60 px (o h1 do topo segue a grade, Task 3).
- Botões de diagnóstico dizem "Agendar diagnóstico grátis" (no menu, "Agendar diagnóstico") e sempre levam a `#diagnostico`.
- Todo conteúdo de exemplo leva a etiqueta "exemplo" (componente `Exemplo`).
- O único movimento automático é o título se desenhando; `prefers-reduced-motion` mostra tudo pronto.
- A rota tem `robots: { index: false, follow: false }`.
- Trabalho no branch `feat/prototipo-lp`; push só desse branch; nada no `main`. Commits sem linha `Co-Authored-By` (regra do usuário).

## Review Focus

1. **Telefone em formatos variados:** "(21) 98765-4321", "21987654321", "+55 21 98765-4321" e fixo "(21) 3333-4444" são aceitos; "98765-4321" pede o DDD. Testes na Task 1.
2. **E-mail de provedor gratuito:** "ana@gmail.com" é aceito, porque recusar perderia leads. Teste na Task 1.
3. **Celular estreito (375px):** título-cronograma, menu e formulário não podem criar rolagem horizontal. Verificação na Task 3 e na Task 7.
4. **Teclado:** os chips do formulário funcionam como rádios e as marcas da linha do tempo recebem foco e mostram a dica. Verificação nas Tasks 4 e 6.
5. **Movimento reduzido:** com `prefers-reduced-motion: reduce`, as barras aparecem prontas logo na primeira pintura. Verificação na Task 7.

---

### Task 1: Branch, lógica pura e testes

**Files:**
- Create: `lib/lp/validate.ts`, `lib/lp/validate.test.mjs`, `lib/lp/timeline.ts`, `lib/lp/timeline.test.mjs`
- Commit também: `.gitignore` (já alterado), o spec e este plano

**Interfaces:**
- Produces:
  - `type LeadForm = { nome: string; whatsapp: string; email: string; empresaCargo: string; tamanhoEquipe: string; procura: string; mensagem?: string }`
  - `type LeadErrors = Partial<Record<keyof LeadForm, string>>`
  - `validateLead(v: LeadForm): LeadErrors` (objeto vazio = válido)
  - `DOMAIN = { start: 1995, end: 2027 }` e `yearToPct(year: number): number` (porcentagem de 0 a 100, com limite nas pontas)

- [ ] **Step 1: Criar o branch**

Run: `git switch -c feat/prototipo-lp`
Expected: `Switched to a new branch 'feat/prototipo-lp'`

- [ ] **Step 2: Escrever os testes que falham**

`lib/lp/validate.test.mjs` (importa `./validate.ts`), com `node:test` e `node:assert/strict`:
- `form vazio`: `validateLead({nome:'',whatsapp:'',email:'',empresaCargo:'',tamanhoEquipe:'',procura:''})` devolve exatamente estas mensagens: nome "Escreva seu nome."; whatsapp "Escreva seu WhatsApp com DDD."; email "Escreva seu e-mail."; empresaCargo "Escreva a empresa e o seu cargo."; tamanhoEquipe "Escolha o tamanho da equipe."; procura "Escolha o que você procura."
- `telefones aceitos`: "(21) 98765-4321", "21987654321", "+55 21 98765-4321" e "(21) 3333-4444" não geram erro em `whatsapp`.
- `telefone sem DDD`: "98765-4321" gera "Falta o DDD. Exemplo: (21) 98765-4321".
- `telefone inválido`: "123" gera "Confira o número. Exemplo: (21) 98765-4321".
- `e-mails`: "ana@gmail.com" e "voce@empresa.com.br" passam; "ana@empresa" gera "Confira o e-mail. Exemplo: voce@empresa.com.br".
- `espaços`: um nome feito só de espaços conta como vazio.

`lib/lp/timeline.test.mjs`: `yearToPct(1995) === 0`, `yearToPct(2011) === 50`, `yearToPct(2026) === 96.875`, `yearToPct(1990) === 0`, `yearToPct(2030) === 100`.

- [ ] **Step 3: Rodar e ver falhar**

Run: `node --test lib/lp/`
Expected: FAIL (os módulos ainda não existem)

- [ ] **Step 4: Implementar `validateLead` e `yearToPct`**

Use só sintaxe TS apagável (sem `enum` nem `namespace`). Regra do telefone: remover tudo que não for dígito; se sobrarem 12 ou 13 dígitos começando com `55`, tirar o `55`. Com 10 ou 11 dígitos, é válido; com 8 ou 9, falta o DDD; qualquer outro tamanho é inválido. E-mail: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.

- [ ] **Step 5: Rodar e ver passar**

Run: `node --test lib/lp/`
Expected: todos os testes PASS

- [ ] **Step 6: Commit**

```bash
git add .gitignore docs/superpowers lib/lp
git commit -m "feat(prototipo): validação do formulário e escala da linha do tempo"
```

---

### Task 2: Conteúdo, imagens e esqueleto da rota

**Files:**
- Create: `lib/lp/content.ts`, `app/prototipo/layout.tsx`, `app/prototipo/page.tsx`, `components/lp/lp.module.css`, `components/lp/Logo.tsx`, `components/lp/Exemplo.tsx`
- Create (imagens): `public/prototipo/gisele-topo.png`, `public/prototipo/gisele-quem.png`, `public/prototipo/selo-pmp.png`, `public/prototipo/selo-dassm.png`

**Interfaces:**
- Consumes: nada.
- Produces:
  - `content.ts`: `menu: { label: string; href: string }[]` (os 6 itens do spec, com âncoras `#quem-e-gisele`, `#sobre-g2b`, `#oficinas`, `#solucoes`, `#palestras-mentoria`, `#conteudos`); `links` (Instagram `https://www.instagram.com/g2b_gestaodeprojetos/`, LinkedIn `https://www.linkedin.com/in/gisele-blak-bernat/`, YouTube `https://www.youtube.com/@g2b425`, Telegram `http://t.me/g2b_gestaodeprojetos`, e-mail `contato@g2b.com.br`, WhatsApp `https://wa.me/5521999999999`, este último marcado como exemplo); `bio: string[]` (os 3 parágrafos do spec); `trajetoria` (dados da seção 6, linha 4, com os tipos `Marco = { ano: number; rotulo: string; detalhe: string }` e `Periodo = { inicio: number; fim: number | 'hoje'; rotulo: string; detalhe: string; confirmado: boolean }`); os textos de exemplo das seções 6 a 14.
  - `Logo({ variante }: { variante: 'escuro' | 'claro' })`: o SVG do spec 5.9 com as variantes de cor.
  - `Exemplo()`: a etiqueta "exemplo".
  - `lp.module.css`: a classe `.root` com os tokens como variáveis (`--noite` etc.), mais `.container` (máximo de 1296px, padding lateral `clamp(20px, 5vw, 72px)`), `.secEscura`, `.secClara`, `.pill` e `.link`.

- [ ] **Step 1: Instalar as dependências**

Run: `npm ci`
Expected: termina sem erro

- [ ] **Step 2: Gerar as imagens web**

Redimensione os recortes 1 e 3 para 1600px de altura, mantendo a transparência (`scratchpad/resize.ps1`). Copie `scratchpad/draft/media/image7.png` para `selo-pmp.png` e `image8.png` para `selo-dassm.png`.
Expected: cada recorte com menos de 4 MB.

- [ ] **Step 3: Layout e página vazia**

`app/prototipo/layout.tsx`: Poppins com `weight: ['300','400','500','600']`, `style: ['normal','italic']`, `subsets: ['latin']`, `display: 'swap'`. `metadata = { title: 'Protótipo da landing page G2B', robots: { index: false, follow: false } }`. O layout envolve o conteúdo numa `div` com `poppins.className` e `styles.root`. A `page.tsx` monta as seções na ordem da seção 6 do spec (cada task seguinte acrescenta as suas).

- [ ] **Step 4: Build**

Run: `npm run build`
Expected: compila; a lista de rotas mostra `/`, `/feat/prototipo` e `/prototipo`

- [ ] **Step 5: Commit**

```bash
git add lib/lp/content.ts app/prototipo components/lp public/prototipo
git commit -m "feat(prototipo): rota, conteúdo, logo e imagens"
```

---

### Task 3: Cabeçalho e topo com o título-cronograma

**Files:**
- Create: `components/lp/Header.tsx` (`'use client'`), `components/lp/Hero.tsx`, `components/lp/hero.module.css`
- Modify: `app/prototipo/page.tsx` (acrescentar `Header` e `Hero`)

**Interfaces:**
- Consumes: `menu`, `Logo`, os tokens de `lp.module.css`.
- Produces: nada que outras tasks usem.

Valores fixados pelo spec (5.4, 5.5):
- **Grade:** unidade `--wk: clamp(28px, 3.75vw, 54px)`; o topo mede no máximo 24 semanas (1296px). Linha fina a cada semana (lilás a 6%) e linha de mês a cada 4 semanas (lilás a 14%), as duas começando na borda do conteúdo.
- **h1 a partir de 900px:** `font-size: var(--wk)`, peso 300. As barras ocupam as semanas 0–4 ("ideias", contorno lilás de 0,045em a 80%), 2–7 ("projetos", violeta, texto branco) e 4–13 ("resultados reais.", amarelo, texto noite). As palavras "em" e "com" ficam numa calha alinhada à direita, com 2 e 4 semanas de largura. Cantos de 0,12em.
- **Marco:** 0,6em, anel branco de 0,1em e ponto amarelo de 0,22em.
- **Animação:** `clip-path` desenhando cada barra em 0,7s, com atrasos de 0,2s, 0,8s e 1,4s; o marco cresce em 0,4s aos 2s. Com `prefers-reduced-motion`, nada anima.
- **Abaixo de 900px:** h1 `clamp(30px, 8vw, 40px)`, sem calhas, barras com a largura do texto e foto abaixo dos botões.
- **Header:** fixo no topo, fundo noite a 85% com desfoque. Abaixo de 900px vira menu sanduíche (`aria-expanded`, fecha ao escolher um item).

- [ ] **Step 1: Implementar Header e Hero** com os textos da seção 6, linha 2 do spec.
- [ ] **Step 2: Verificar no navegador**

Run: `npx next dev -p 3100` em segundo plano e capturar 1440×900 e 375×812 com o script de capturas do scratchpad.
Expected: as barras terminam nas linhas da grade a 1440px; a 375px, `document.scrollingElement.scrollWidth === 375`.

- [ ] **Step 3: Commit**

```bash
git add components/lp app/prototipo/page.tsx
git commit -m "feat(prototipo): cabeçalho e título-cronograma"
```

---

### Task 4: Quem é, Trajetória e Visão e propósito

**Files:**
- Create: `components/lp/QuemE.tsx`, `components/lp/Trajetoria.tsx`, `components/lp/trajetoria.module.css`, `components/lp/Visao.tsx`
- Modify: `app/prototipo/page.tsx`

**Interfaces:**
- Consumes: `bio`, `trajetoria`, `yearToPct`, `DOMAIN`, `Exemplo`.

Valores fixados pelo spec (5.6, seção 6, linhas 3 a 5):
- **Quem é:** foto com `grayscale(1) contrast(1.06)`.
- **Trajetória:** eixo de 1995 a 2025 com marcas a cada 5 anos; linha "hoje" em `yearToPct(2026)`, tracejada (1,5px, 6/4) em muted. Marcos de 12px com anel de 2px na cor papel. Barras de 18px, cantos de 4px, folga de 2px entre barras encostadas. Rótulos dos marcos de formação alternando acima e abaixo, na ordem. Cada marca com `tabIndex={0}` e `aria-label`, e a dica (ano em negrito, depois a descrição) aparece em `:hover` e `:focus-visible`.
- **Legenda:** "Marco", "Período" e "Período com anos a confirmar (exemplo)". `<details>` com "Ver a trajetória em lista" e os mesmos dados. Abaixo de 900px o gráfico some e a lista aparece aberta. Os selos PMP e DASSM (32px) ficam junto do nome da faixa "Certificações".
- **Visão:** citação em 300 itálico, 36px (24px no celular); recuo à esquerda igual ao início do eixo.

- [ ] **Step 1: Implementar as três seções**
- [ ] **Step 2: Verificar**

Capture 1440 e 375. Por CDP, aperte Tab até a primeira marca da linha do tempo ganhar foco.
Expected: a opacidade calculada da dica dessa marca é `1`; a 375px aparece a lista, não o gráfico.

- [ ] **Step 3: Commit**

```bash
git add components/lp app/prototipo/page.tsx
git commit -m "feat(prototipo): quem é, trajetória e visão e propósito"
```

---

### Task 5: Sobre a G2B, Oficinas, Soluções, Palestras & Mentoria, Bastidores, Depoimentos e Conteúdos

**Files:**
- Create: `components/lp/SobreG2B.tsx`, `components/lp/Oferta.tsx` (exporta `Oficinas`, `Solucoes` e `Palestras`, que usam o mesmo grid de cards), `components/lp/Bastidores.tsx`, `components/lp/Depoimentos.tsx`, `components/lp/Conteudos.tsx`
- Modify: `app/prototipo/page.tsx`

**Interfaces:**
- Consumes: textos de `content.ts`, `links`, `Exemplo`.

O conteúdo vem da seção 6, linhas 6 a 12 do spec:
- **Sobre a G2B:** abre com "Você aprende muito. Mas aplica quanto?" e tem 3 passos numerados.
- **Oficinas:** 6 cards sem número, cada um com "Indicada para:".
- **Soluções:** 3 cards.
- **Palestras & Mentoria:** 3 formatos, com a duração.
- **Bastidores:** 4 vagas, cada uma com o placeholder "foto em breve" e a etiqueta.
- **Depoimentos:** 3 depoimentos (exemplo) e a faixa "Experiência em" com Odebrecht, Bechtel, Vivo e Petrobras, em texto.
- **Conteúdos:** 3 cards com os links reais.

- [ ] **Step 1: Implementar as sete seções**
- [ ] **Step 2: Verificar**

Run: `npm run build`
Expected: compila. A captura de 1440 mostra as seções alternando entre escuro e claro.

- [ ] **Step 3: Commit**

```bash
git add components/lp app/prototipo/page.tsx
git commit -m "feat(prototipo): seções de oferta, bastidores, depoimentos e conteúdos"
```

---

### Task 6: Diagnóstico, perguntas frequentes e rodapé

**Files:**
- Create: `components/lp/Diagnostico.tsx` (`'use client'`), `components/lp/diagnostico.module.css`, `components/lp/Faq.tsx`, `components/lp/Footer.tsx`
- Modify: `app/prototipo/page.tsx`

**Interfaces:**
- Consumes: `validateLead`, `LeadForm` e `LeadErrors` (Task 1); `links`, `Logo` e `Exemplo`.

Comportamento (spec 6.1):
- `<form noValidate>`. Ao enviar, roda `validateLead`. Cada mensagem aparece abaixo do seu campo (`aria-invalid`, `aria-describedby`) e o foco vai para o primeiro campo com erro.
- Os chips são `input type="radio"` estilizados, dentro de `fieldset` com `legend`.
- Com sucesso, o formulário dá lugar a três itens: "Pronto. A G2B vai te chamar no WhatsApp para marcar o horário do seu diagnóstico.", "Protótipo: nada foi enviado." e o link "Prefere falar agora? Chame no WhatsApp" (número de exemplo, com a etiqueta).
- Botão "Agendar diagnóstico grátis"; abaixo dele, "Seus dados ficam só com a G2B."
- **Perguntas frequentes:** 6 itens `details/summary` (exemplo).
- **Rodapé:** logo, contato, links e "G2B®, uma empresa nacional."

- [ ] **Step 1: Implementar as três seções**
- [ ] **Step 2: Verificar o formulário por CDP** (script no scratchpad)

Expected:
- Enviar vazio mostra as 6 mensagens exatas da Task 1.
- O WhatsApp "98765-4321" mostra a mensagem do DDD.
- Com tudo válido, aparecem o texto de sucesso e "Protótipo: nada foi enviado.".
- Os rádios mudam com as setas do teclado.

- [ ] **Step 3: Commit**

```bash
git add components/lp app/prototipo/page.tsx
git commit -m "feat(prototipo): formulário de diagnóstico, perguntas e rodapé"
```

---

### Task 7: Verificação final, push e preview

- [ ] **Step 1: Testes e build**

Run: `node --test lib/lp/` e depois `npm run build`
Expected: os testes passam e o build compila.

- [ ] **Step 2: Verificação de ponta a ponta** com `npx next start -p 3100` e o script de verificação.

Expected:
- `<meta name="robots" content="noindex, nofollow">`.
- Existem as âncoras `#quem-e-gisele`, `#trajetoria`, `#sobre-g2b`, `#oficinas`, `#solucoes`, `#palestras-mentoria`, `#bastidores`, `#depoimentos`, `#conteudos`, `#diagnostico` e `#faq`.
- Todo `a[href="#diagnostico"]` diz "Agendar diagnóstico grátis" ou "Agendar diagnóstico".
- Nenhuma rolagem horizontal a 375px.
- Com `prefers-reduced-motion: reduce` emulado, as barras aparecem na primeira captura.
- A página `/` continua igual (o mesmo HTML de antes do branch).

- [ ] **Step 3: Parar o servidor, fazer o push e esperar o preview**

Run: `git push -u origin feat/prototipo-lp`. Depois, consultar `gh api "repos/{owner}/{repo}/deployments?ref=feat/prototipo-lp"` e os `statuses` até aparecer um `success` com `environment_url`.
Expected: a URL do preview. `<environment_url>/prototipo` responde 200, ou 401 se o preview estiver protegido: nesse caso o Samuel abre logado na Vercel ou gera o link de compartilhamento.
