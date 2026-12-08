# UI Refinement Report — ramon. Portfolio

**Etapa:** 1 — Auditoria · **Etapa 2 (parcial)** — implementação 2026-12-08  
**Data:** 2026-12-08  
**Escopo:** Home (`/pt`, `/en`) · Cases CineMap / Terra Valor · temas light / dark  
**Stack auditada:** Next.js 16.5 · React 19 · Tailwind 4 · tokens kit Cyber Cyan  
**SSOT visual:** Lovable Portfólio v2 + `ramon-brand-kit-v1`  
**Método:** leitura de docs/rules/tokens · runtime local (`yarn dev :3456`) · CDP/screenshots live · baselines `docs/development/baselines/` · lens Taste Skill (prioridade mais baixa)

### Decisão de produto (responsável)

Foto profissional, canais secundários, experiências nominais e evidências reais de projetos **ficam para uma fase posterior** de inserção de dados. O refinement implementado **não inventa** esses conteúdos: melhora placeholders, pending states, ritmo, CTAs e microinterações.

### Hierarquia aplicada

1. Manual / kit **ramon.**  
2. Restrições deste brief (não redesign / não rebrand)  
3. Rules e arquitetura do repo  
4. Design tokens existentes  
5. Recomendações Taste Skill (contextualizadas)

---

## 1. Diagnóstico da interface atual

O portfólio já transmite identidade própria: Hidden Identity / Cyber Cyan, tipografia Space Grotesk + Geist + Geist Mono, assinatura **ramon.** com ponto em `--primary`, e composição editorial alinhada ao Lovable v2. Não é um template genérico de “dev portfolio AI”.

O gap para **senioridade visual máxima** está menos na marca e mais em:

1. **Prova visual incompleta** (foto Sobre placeholder; projetos com composições conceituais; canais de contato em modo `review` exibindo “Não configurado”).  
2. **Ritmo de tela irregular** (hero < 1 viewport; Projects > 2 viewports no mobile).  
3. **Densidade de CTAs no hero** e microinterações ainda só funcionais (cor/underline), sem presença refinada.  
4. Alguns sinais que, em conjunto, lembram portfólios “honest but unfinished” para recrutadores — mesmo com copy ética e tokens corretos.

**Medições live (CDP, light, 390×844 e dark 1440×900):**

| Viewport | Seção | Altura / viewports |
|---|---|---|
| 1440×900 | Hero | ~0.76 |
| 1440×900 | Projects | ~1.84 |
| 1440×900 | Experience | ~0.81 |
| 1440×900 | Expertise | ~1.06 |
| 1440×900 | About | ~0.90 |
| 1440×900 | Contact | ~0.96 |
| 390×844 | Hero | ~0.84 |
| 390×844 | Projects | ~2.49 |
| 390×844 | About | ~2.00 |

Tokens confirmados: light `bg #F7F7F7` / primary `#0369A1`; dark `bg #101010` / primary `#22D3EE`. Botão editorial light = `rgb(3, 105, 161)`. Sem overflow-X nas amostras medidas.

**Modo de apresentação:** `portfolioPresentation.mode = "review"` (DEC-V2-011). Isso explica directory de contato com placeholders e notas de implementação — correto para honestidade, frágil para percepção de “site pronto”.

---

## 2. Pontos positivos a preservar

| # | Ponto | Por quê |
|---|---|---|
| P01 | Assinatura **ramon.** + monograma RD + ponto em primary | Identidade inequívoca; brand test passa |
| P02 | Paleta Cyber Cyan light/dark via tokens semânticos | Sem zinc/shadcn genérico como identidade |
| P03 | Tipografia tripla (display / body / mono técnico) | Hierarquia “engenharia” legível |
| P04 | Evolution Lines no hero | Momento visual próprio; reforça “evolução” |
| P05 | Labels `01 / …` + hairlines estruturais | Ritmo editorial coerente entre seções |
| P06 | Grid assimétrico de Expertise (core destacado) | Hierarquia de especialização mobile clara |
| P07 | Alternância copy/media em Projects | Composição madura, não card-grid genérico |
| P08 | Copy honesta (sem métricas inventadas) | Credibilidade senior; alinhada às regras do projeto |
| P09 | Botões `editorial*` + focus ring offset 5px | Paridade Lovable + a11y |
| P10 | `prefers-reduced-motion` no reveal | Motion responsável |
| P11 | Nav por medida (`useNavCollapse`) | Colapso por espaço real, não só breakpoint |
| P12 | Cases com disclaimers de implementação | Evita overclaim; deve permanecer até evidência real |
| P13 | Gutters / max-width 1200 documentados | Responsivo já validado (TASK-032) |
| P14 | Temas light e dark estáveis | Paridade de marca nos dois lados |

---

## 3. Problemas identificados

Severidade: **P0** bloqueia percepção profissional / conversão · **P1** polish alto impacto · **P2** refinamento · **P3** nice-to-have / só se não descaracterizar SSOT.

| ID | Problema | Severidade | Evidência |
|---|---|---|---|
| I01 | Slot de foto Sobre = placeholder + figcaption | **P0** | Live: `aboutEmpty: true`; caption “Espaço reservado…” |
| I02 | Directory de contato mostra “Não configurado” (modo review) | **P0** | Live contact + baseline `contact-1440` dark |
| I03 | Hero não ocupa o 1º viewport sozinho | **P1** | 0.76–0.84 screens; Projects aparece no fold |
| I04 | 4 ações no hero (Projetos, Contato, WhatsApp, Explore) | **P1** | CDP `heroActions: 4` |
| I05 | Projects + About longos demais no mobile (2–2.5 screens) | **P1** | 390: Projects 2.49 · About 2.0 |
| I06 | Prova visual dos cases = composição conceitual, não produto | **P1** | Captions “não representa telas do produto” |
| I07 | Experiência qualitativa + nota de divulgação = “vazio” visual | **P1** | Band com muito ar + pending note |
| I08 | Ícones Lucide em Expertise soam genéricos | **P2** | `Smartphone` / `Network` / `Code2` |
| I09 | Reveal por scroll em quase todo bloco | **P2** | `reveal.css` + `data-reveal` |
| I10 | Microinterações limitadas (só color / arrow 2px) | **P2** | `editorial-button.css`, projects hover |
| I11 | Case study é tipográfico + disclaimer; pouco “produto vivo” | **P2** | `/pt/projects/cinemap` |
| I12 | Currículo ausente no hero (ok se não configurado) mas WhatsApp + CTA Contato competem | **P2** | Hero live |
| I13 | Labels Taste “Explore…” nos CTAs EN/scroll | **P3** | Copy SSOT Lovable — **não alterar sem DEC** |
| I14 | Faixas experience/about com `--secondary`/`--card` | **P3** | Bom contraste de ritmo; não tratar como bug |

---

## 4. Sugestões de melhoria por seção

Cada item: **o quê** · **UX/UI why** · **prioridade** · **impacto** · **complexidade** · **arquivos** · **aceitação**.  
Nenhuma sugestão altera logo, tipografia-família, paleta ou tokens base.

### 4.1 Header / navegação

| ID | Melhoria | Justificativa | Pri | Impacto | Complexidade | Arquivos |
|---|---|---|---|---|---|---|
| S-NAV-01 | Suavizar transição collapsed↔desktop (evitar “salto” em larguras intermediárias) | Recrutador em split-view/tablet sente chrome estável | P2 | Médio | M | `header.tsx`, `use-nav-collapse.ts`, `header.css` |
| S-NAV-02 | Refinar underline ativo (espessura/posição) sem mudar cor | Reforça seção atual sem ruído | P3 | Baixo | B | `header.css` |

**Aceite S-NAV-01:** em 768–1100px, menu não “pisca” entre hamburger e desktop em resize estável; foco/teclado intactos.

### 4.2 Hero

| ID | Melhoria | Justificativa | Pri | Impacto | Complexidade | Arquivos |
|---|---|---|---|---|---|---|
| S-HERO-01 | Ajustar padding/min-height para hero ≈ 1 tela (sem redesenhar layout) | 1ª impressão = composição única; alinhado Taste “hero fills first screen”, sem mudar SSOT estrutural | P1 | Alto | M | `hero.css`, `graphics.css` |
| S-HERO-02 | Reduzir ruído de CTA: manter 2 botões; WhatsApp só em Contato **ou** como link terciário mais quieto | Recrutador precisa de um caminho primário claro | P1 | Alto | B | `hero-section.tsx`, `hero.css` |
| S-HERO-03 | Entrada única do hero (`data-enter` leve) em vez de depender só do reveal genérico | Presença premium no load; sem parallax/glow | P2 | Médio | M | `hero-section.tsx`, motion CSS local |
| S-HERO-04 | Press/step nos botões editorial (translateY 1px + active) | Microfeedback tátil; Taste rule 5, sem efeito de marca nova | P2 | Médio | B | `editorial-button.css` |

**Aceite S-HERO-01/02:** em 1440 e 390, primeiro viewport = header + hero completo; no máximo 2 CTAs de botão; WhatsApp não compete visualmente com primary.

**Risco:** forçar `100svh` no hero pode cortar Evolution Lines em 768 — validar LOV-RESP.

### 4.3 Projetos (home)

| ID | Melhoria | Justificativa | Pri | Impacto | Complexidade | Arquivos |
|---|---|---|---|---|---|---|
| S-PROJ-01 | Quando houver captura real aprovada, priorizar media real; manter caption honesta só se necessário | Prova > metáfora para recrutadores | P0* | Alto | M | `project-media.tsx`, assets, `project-state.ts` |
| S-PROJ-02 | Compactar ritmo vertical no mobile (gaps/padding tokens responsivos, sem mudar desktop) | Projects a 2.49 screens cansa; melhora one-job-per-screen | P1 | Alto | M | `projects.css`, `responsive.css` |
| S-PROJ-03 | Hover: lift 2px no figure linkado + zoom 1.02 no art (overflow hidden) | Presença sem tilt/carousel | P2 | Médio | B | `projects.css`, `graphics.css` |
| S-PROJ-04 | Harmonizar tipografia do índice/status (já boa) — só garantir contraste `muted` ≥ 4.5:1 em captions longas | A11y + polish | P2 | Baixo | B | `projects.css` |

\*P0 **condicionado a asset real** — não inventar screenshot.

**Aceite:** em 390, Projects ≤ ~2 screens ou com cortes tipográficos aprovados; hover não altera layout; captions honestas preservadas até media real.

### 4.4 Experiência

| ID | Melhoria | Justificativa | Pri | Impacto | Complexidade | Arquivos |
|---|---|---|---|---|---|---|
| S-EXP-01 | Quando `verifiedExperience()` tiver dados, ativar timeline verificada; até lá, densificar path visual (menos “página pela metade”) | Seniority = evidência + composição preenchida | P0* | Alto | M | `experience.ts`, `experience-section.tsx`, `experience.css` |
| S-EXP-02 | Tratar nota “aguardam revisão” como chip/aside técnico, não como footer visual dominante | Reduz sensação de WIP sem inventar empresa/datas | P1 | Médio | B | `experience-section.tsx`, `experience.css` |
| S-EXP-03 | Ajustar padding da band para ~1 screen em desktop quando conteúdo qualitativo for curto | Evita sparse (Taste section-air) | P2 | Médio | B | `experience.css` |

\*Depende de conteúdo autorizado — UI não inventa.

### 4.5 Expertise

| ID | Melhoria | Justificativa | Pri | Impacto | Complexidade | Arquivos |
|---|---|---|---|---|---|---|
| S-XPRT-01 | Substituir Lucide genéricos por glifos brand-aligned (SVG próprios) **ou** ícones reais de stack (RN/Expo) em tamanho controlado | Menos “AI portfolio icon row”; mais produto | P2 | Médio | M | `expertise-section.tsx`, assets opcionais |
| S-XPRT-02 | Refinar hierarquia tipográfica tech lists (já underlined) — espaçamento consistente entre colunas 2/3 | Clareza de scan para recrutador técnico | P3 | Baixo | B | `expertise.css` |

**Risco S-XPRT-01:** ícones coloridos de terceiros podem poluir Cyber Cyan — preferir monocromáticos com `--accent-text` no core.

### 4.6 Sobre

| ID | Melhoria | Justificativa | Pri | Impacto | Complexidade | Arquivos |
|---|---|---|---|---|---|---|
| S-ABOUT-01 | Inserir retrato profissional oficial do kit/aprovado; remover placeholder UserRound | Face humana = confiança; Taste “every visual renders” | P0 | Muito alto | B* | `about-section.tsx`, `about.css`, `public/` |
| S-ABOUT-02 | Após foto real: figcaption só se agrega (crédito/alt); não “desculpa” sob a imagem | House rule Taste #1; a11y via `alt` | P1 | Médio | B | `about-section.tsx` |
| S-ABOUT-03 | Compactar principles + knowledge-row no mobile (About = 2 screens) | Ritmo mobile | P1 | Médio | M | `about.css` |

\*B se asset já existir; bloqueado sem foto aprovada.

### 4.7 Contato

| ID | Melhoria | Justificativa | Pri | Impacto | Complexidade | Arquivos |
|---|---|---|---|---|---|---|
| S-CTA-01 | Em `public`: ocultar canais sem href (já previsto); em `review`: estado visual “pendente” mais discreto (não grid de 4 “Não configurado”) | Recrutador não deve ver WIP como produto | P0 | Muito alto | M | `contact-section.tsx`, `contact.css`, `presentation.ts` |
| S-CTA-02 | Destacar único CTA primário WhatsApp; secondary channels como lista limpa quando configurados | Conversão clara | P1 | Alto | B | `contact-section.tsx`, `contact.css` |
| S-CTA-03 | Quando LinkedIn/GitHub/Email/Resume existirem, ligar e remover copy de “aguardam dados” | Completar funil | P0* | Alto | B | `contacts.ts` / env — **conteúdo, não UI inventada** |

### 4.8 Cases (CineMap / Terra Valor)

| ID | Melhoria | Justificativa | Pri | Impacto | Complexidade | Arquivos |
|---|---|---|---|---|---|---|
| S-CASE-01 | Slot para evidências reais (`EvidenceGallery`) quando aprovadas | Case deixa de ser só briefing tipográfico | P0* | Muito alto | M | `case-study.tsx`, graphics |
| S-CASE-02 | Refinar hierarquia hero do case (título + lead) e sticky CTA “conversar” sem sticky agressivo | Scan rápido para hiring manager | P2 | Médio | M | case CSS / `case-study.tsx` |
| S-CASE-03 | Manter disclaimers até confirmação — só tipografia/posição | Honestidade > polish falso | — | — | — | (preservar) |

### 4.9 Motion / sistema / global

| ID | Melhoria | Justificativa | Pri | Impacto | Complexidade | Arquivos |
|---|---|---|---|---|---|---|
| S-SYS-01 | Reduzir reveal: hero + 1 momento por página longa; resto estático | Taste desencoraja fade-in em toda seção; menos “template AI” | P2 | Médio | M | `reveal-observer.tsx`, `reveal.css`, seções |
| S-SYS-02 | Underline draw em links editoriais (nav + case links) | Microinteração de marca, sutil | P2 | Baixo–médio | B | `header.css`, link styles |
| S-SYS-03 | Auditoria de contraste captions/pending notes light+dark | A11y WCAG AA | P1 | Médio | B | componentes + tokens semânticos **sem mudar HEX de marca** |
| S-SYS-04 | Não introduzir shaders/grain/glow/violet | Fora da marca; Taste tech-effects conflitam com kit monocromático | — | — | — | **proibido neste refinement** |

### 4.10 Footer

| ID | Melhoria | Justificativa | Pri | Impacto | Complexidade | Arquivos |
|---|---|---|---|---|---|---|
| S-FT-01 | Preservar símbolo RD; apenas alinhar ritmo tipográfico meta/protótipo | Já correto | P3 | Baixo | B | `footer.css` |

---

## 5. Roadmap sugerido (após aprovação)

### Fase A — Percepção de “pronto” (P0)

1. Foto Sobre real (S-ABOUT-01/02) — **adiado** (aguardando asset) · placeholder refinado ✓  
2. Contato: estados review vs public (S-CTA-01/02) ✓ · dados reais (S-CTA-03) — **adiado**  
3. Media real de projetos/cases (S-PROJ-01, S-CASE-01) — **adiado**  
4. Experiência verificada (S-EXP-01) — **adiado** · nota pending refinada ✓  

### Fase B — Ritmo e hierarquia (P1)

1. Hero first-screen + CTA declutter (S-HERO-01/02) ✓  
2. Compactação mobile Projects/About (S-PROJ-02, S-ABOUT-03) ✓  
3. Nota de experiência menos dominante (S-EXP-02) ✓  
4. Contraste captions (S-SYS-03) ✓  

### Fase C — Sofisticação (P2)

1. Microinterações botão/card/underline (S-HERO-04, S-PROJ-03, S-SYS-02) ✓  
2. Reveal mais seletivo + hero enter (S-SYS-01, S-HERO-03) ✓ parcial  
3. Ícones Expertise brand-aligned (S-XPRT-01) — pendente (baixo risco/benefício sem assets)  
4. Nav collapse polish (S-NAV-01) — pendente

---

## 6. Critérios de aceitação globais (Etapa 2+)

Implementação só após aprovação explícita deste relatório. Cada PR/TASK deve:

- [ ] Preservar logo RD, wordmark **ramon.**, ponto primary, famílias tipográficas, HEX Cyber Cyan light/dark  
- [ ] Não substituir tokens semânticos por hex locais nem defaults shadcn  
- [ ] Não inventar empregadores, métricas, screenshots ou canais  
- [ ] Manter PT/EN, temas, WhatsApp e arquitetura Feature-Based  
- [ ] Validar light + dark em ≥ **320, 390, 768, 1440** (overflow, overlap, contraste)  
- [ ] Rodar checks do projeto (`lint` / `test` / types conforme escopo)  
- [ ] Não alegar pixel-perfect vs Lovable sem evidência (preview Lovable pode estar indisponível)  
- [ ] Diff visual documentado; regressão vs baselines existentes quando aplicável  

---

## 7. Riscos de descaracterização da identidade visual

| Risco | Por que importa | Mitigação |
|---|---|---|
| Tratar Taste Skill como redesign | Quebraria SSOT Lovable/kit | Taste só como checklist de polish; Lovable vence em layout/copy SSOT |
| Hero `100vh` forçado | Pode cortar Evolution Lines / CTAs | Ajuste fino de padding; validar LOV-RESP |
| Ícones coloridos de produtos | Poluição vs monocromático oficial | Preferir stroke brand / mono |
| Remover disclaimers de cases | Overclaim profissional | Manter até evidência aprovada |
| Efeitos glow/shader/grain | Estética “AI tech template” ≠ Cyber Cyan editorial | Proibido neste ciclo |
| Esconder modo review sem conteúdo | Mentira por omissão | Em `public`, omitir; em `review`, pending discreto |
| Trocar headings “poéticos” Lovable por nouns Taste | Drift de voz aprovada | Só com DEC de conteúdo |
| Compensar falta de foto com ilustração gerada | Descaracteriza marca | Só foto/asset oficial |

---

## 8. Limitações desta auditoria

- Preview Lovable anônimo historicamente 401 — comparação pixel a pixel Lovable↔Next **não** foi refeita aqui; usaram-se baselines Next + runtime local.  
- Browser MCP pode croppar chrome em screenshots; métricas CDP e baselines oficiais compensam.  
- Não foi executado o gate headless do Taste Skill (`gate.mjs`) sobre o app Next (stack diferente do starter HTML); recomendações Taste foram aplicadas por leitura das house rules + evidência visual.  
- Conteúdo profissional pendente (foto, canais, experiences verificadas, screens) limita o teto de polish sem decisão de produto.

---

## 9. Veredito

A base visual está **sólida e alinhada à marca**. O refinement de maior ROI não é “embelezar com efeitos”, e sim **completar prova** (foto, canais, evidências) e **afinar ritmo/CTA/microinteração** sem tocar na identidade Cyber Cyan.

**Próximo passo:** aprovação explícita deste relatório (integral ou por fase A/B/C) antes de qualquer alteração de código.

---

## Apêndice A — Inventário de superfície auditada

| Superfície | Rotas | Temas | Viewports (evidência) |
|---|---|---|---|
| Home | `/pt`, estrutura `/en` | light, dark | 390, 768, 1440 (+ baselines 320/375/1920) |
| Case CineMap | `/pt/projects/cinemap` | light (live) | 390 live + baselines |
| Case Terra Valor | baselines | light/dark | 390, 768, 1440 |
| Tokens / DS | `src/styles/tokens.css`, `responsive.css`, component CSS | — | leitura |
| Brand | `docs/brand/README.md`, kit v1 | — | leitura |

## Apêndice B — Mapa rápido problema → sugestão

| Problema | Sugestões |
|---|---|
| I01 | S-ABOUT-01, S-ABOUT-02 |
| I02 | S-CTA-01, S-CTA-02, S-CTA-03 |
| I03 | S-HERO-01 |
| I04 | S-HERO-02 |
| I05 | S-PROJ-02, S-ABOUT-03 |
| I06 | S-PROJ-01, S-CASE-01 |
| I07 | S-EXP-01, S-EXP-02, S-EXP-03 |
| I08 | S-XPRT-01 |
| I09 | S-SYS-01, S-HERO-03 |
| I10 | S-HERO-04, S-PROJ-03, S-SYS-02 |
| I11 | S-CASE-01, S-CASE-02 |
| I12 | S-HERO-02, S-CTA-02 |
