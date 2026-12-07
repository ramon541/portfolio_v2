# TASKS — Portfólio Ramon Dias (Next.js) · rewrite-v2

**Projeto Next:** `portfolio_v2`  
**Branch:** `rewrite-v2`  
**Referência Lovable:** Portfólio, Ramon Dias v2 · commit SSOT `ba27f72172ee447ce09385c1d19ffcbc7da4e7be` · Project ID `cd23562f-96e5-4679-b5cb-da6622de5e54`  
**Editor:** https://lovable.dev/projects/cd23562f-96e5-4679-b5cb-da6622de5e54  
**Preview:** https://id-preview--cd23562f-96e5-4679-b5cb-da6622de5e54.lovable.app  
**Marca:** [docs/brand/README.md](../brand/README.md) · kit `ramon-brand-kit-v1/`  
**Auditoria:** [LOVABLE-AUDIT.md](./LOVABLE-AUDIT.md)  
**Reviews:** [reviews/](./reviews/)  
**Arquivo v1:** [docs/archive/rewrite-v1/](../archive/rewrite-v1/) — **não** usar como SSOT visual  
**Workflow:** `.cursor/rules/19-task-workflow.mdc` · skill `task-cycle` (modo `all` = sem teto)

---

## Instruções de utilização

1. **Ciclo (`/task-cycle`):** Developer → `READY_FOR_REVIEW` (sem commit) → Reviewer → `DONE` + `gcp`. Max **3** ciclos de correção.  
2. **Modos:** `TASK-0XX` \| `next` \| `all` (sem teto; todas em sequência) \| `batch N` \| `status` \| `resume`.  
3. Só o Reviewer marca `DONE`.  
4. Não reutilizar IDs; não enfraquecer critérios.  
5. Progresso = `DONE` / total ativas.  
6. **SSOT:** Lovable v2 + brand kit. UI legada Next e arquivo v1 não são referência de fidelidade.  
7. Sem inventar canais, métricas, screenshots de produto ou copy fora do Lovable/kit.

### Status · Papéis

Ver regra `19`. Status: `PENDING` · `IN_PROGRESS` · `READY_FOR_REVIEW` · `IN_REVIEW` · `CHANGES_REQUESTED` · `BLOCKED` · `DONE`.

### Critérios globais

- Fidelidade Lovable (commit SSOT) + marca (kit) em tarefas visuais/funcionais.  
- Rules do projeto (incl. `18`, `21`).  
- Sem deps/versões sem autorização.  
- Sem formulário de contato (DEC-V2-012).  
- UI ≥320 CSS px; sem overflow horizontal involuntário; evidências reais; Reviewer independente.

---

## Resumo de progresso

| Métrica | Valor |
|---|---|
| Total ativas | 36 |
| PENDING | 33 |
| IN_PROGRESS | 0 |
| READY_FOR_REVIEW | 0 |
| IN_REVIEW | 0 |
| CHANGES_REQUESTED | 0 |
| BLOCKED | 0 |
| DONE | 3 |
| Conclusão | **8%** |

---

## Índice

| ID | Título | Fase | Prioridade | Deps | Status |
|---|---|---|---|---|---|
| TASK-001 | Versionar brand kit + vincular SSOT Lovable v2 | 0 | P0 | NONE | DONE |
| TASK-002 | Exportar logos/favicons do kit para `public/` | 0 | P0 | TASK-001 | DONE |
| TASK-003 | Baselines preview / evidências visuais v2 | 0 | P1 | TASK-001 | PENDING |
| TASK-004 | Auditoria responsiva Lovable v2 (matriz MQ) | 0 | P0 | TASK-001 | DONE |
| TASK-005 | Confirmar DEC i18n path vs `?lang=` | 0 | P0 | TASK-001 | PENDING |
| TASK-006 | Extrair Design Tokens (kit + Lovable → `src/styles`) | 2 | P0 | TASK-001 | PENDING |
| TASK-007 | Fontes Space Grotesk / Geist / Geist Mono | 2 | P0 | TASK-001 | PENDING |
| TASK-008 | ThemeProvider light/dark + anti-FOUC `ramon-theme` | 2 | P0 | TASK-006 | PENDING |
| TASK-009 | Responsive tokens + breakpoints v2 | 2 | P0 | TASK-004, TASK-006 | PENDING |
| TASK-010 | Button editorial + Sheet/Dialog menu | 3 | P0 | TASK-006 | PENDING |
| TASK-011 | Brand (combinada / símbolo) + favicon | 3 | P0 | TASK-002, TASK-006 | PENDING |
| TASK-012 | Camada de conteúdo bilíngue (content/cases/contacts) | 3 | P0 | TASK-001 | PENDING |
| TASK-013 | Layout Container / Section / Heading | 3 | P1 | TASK-006, TASK-007, TASK-009 | PENDING |
| TASK-014 | Graphics EvolutionLines + ProjectMedia | 3 | P1 | TASK-006 | PENDING |
| TASK-015 | Rotas App Router (home + cases + 404) | 4 | P0 | TASK-005, TASK-012 | PENDING |
| TASK-016 | Header + nav ativa + skip + menu | 4 | P0 | TASK-010, TASK-011, TASK-013, TASK-015 | PENDING |
| TASK-017 | Preferences (idioma + tema) | 4 | P0 | TASK-008, TASK-010, TASK-015 | PENDING |
| TASK-018 | Footer (símbolo RD) | 4 | P1 | TASK-011, TASK-012 | PENDING |
| TASK-019 | Shell / root layout composição | 4 | P0 | TASK-007, TASK-008, TASK-016–018 | PENDING |
| TASK-020 | Hero Section | 5 | P0 | TASK-013, TASK-014, TASK-019 | PENDING |
| TASK-021 | Projects Section (CineMap / Terra Valor) | 5 | P0 | TASK-012, TASK-014, TASK-019 | PENDING |
| TASK-022 | Experience Section | 5 | P1 | TASK-012, TASK-019 | PENDING |
| TASK-023 | Expertise Section | 5 | P1 | TASK-012, TASK-019 | PENDING |
| TASK-024 | About Section | 5 | P1 | TASK-012, TASK-019 | PENDING |
| TASK-025 | Contact Section (WhatsApp + directory) | 5 | P0 | TASK-012, TASK-019 | PENDING |
| TASK-026 | Páginas de case study | 5 | P1 | TASK-012, TASK-015, TASK-016, TASK-018 | PENDING |
| TASK-027 | Remover UI legada v1 não usada | 5 | P1 | TASK-020–026 | PENDING |
| TASK-028 | Motion / reduced-motion parity | 6 | P1 | TASK-020–026 | PENDING |
| TASK-029 | SEO metadata bilíngue + robots | 7 | P1 | TASK-015, TASK-026 | PENDING |
| TASK-030 | Acessibilidade e foco | 7 | P1 | TASK-016–026 | PENDING |
| TASK-031 | Performance imagens/fontes | 7 | P2 | TASK-002, TASK-007, TASK-020, TASK-021 | PENDING |
| TASK-032 | Validação visual + responsiva final | 8 | P0 | TASK-003, TASK-004, TASK-028–031 | PENDING |
| TASK-033 | Infra de testes (Vitest rules parity opcional) | 7 | P2 | TASK-001 | PENDING |
| TASK-034 | Configurar contacts reais (env) sem vazar segredos | 5 | P1 | TASK-012, TASK-025 | PENDING |
| TASK-035 | Presentation review vs public (se DEC-V2-011) | 6 | P2 | TASK-012, TASK-025, TASK-026 | PENDING |
| TASK-036 | Publicação / domínio / sitemap (quando autorizado) | 8 | P2 | TASK-029, TASK-032 | PENDING |

### Paralelismo

- TASK-001 → desbloqueia 002–005, 006–007, 012  
- Após 006+009+010+011: chrome (016–018)  
- Após 019: seções 020–025 em paralelo se arquivos distintos  
- 026 após rotas + chrome  

### Caminho crítico

`001 → 006 → 009 → 010/011 → 015 → 016/017 → 019 → 020 → … → 028 → 032`

---

## Impedimentos

| ID | Descrição | Status |
|---|---|---|
| IMP-V2-001 | Lovable não publicado — baselines públicas limitadas | Aberto |
| IMP-V2-002 | LinkedIn / GitHub / e-mail / currículo sem dados | Aberto |
| IMP-V2-003 | Evidências/mídias reais dos cases ausentes | Aberto |
| IMP-V2-004 | Empresa/cargos/períodos não divulgáveis | Aberto |
| IMP-V2-005 | WhatsApp só em config/env — não em docs | Aberto (política) |

---

## Decisões

| ID | Decisão | Status |
|---|---|---|
| DEC-V2-001 | Manter stack/arquitetura; reiniciar SSOT visual | Aprovado |
| DEC-V2-002 | Arquivar v1 em `docs/archive/rewrite-v1/` | Aprovado |
| DEC-V2-010 | i18n path vs search — confirmar em TASK-005 | Pendente |
| DEC-V2-011 | Modo review/public no Next | Pendente |
| DEC-V2-012 | Sem formulário; WhatsApp + canais aprovados | Aprovado |

---

## Matriz de rastreabilidade (resumo)

| Requisito | Tarefas |
|---|---|
| LOV-UI rotas/seções | 015, 020–026 |
| LOV-UI chrome/brand | 011, 016–018 |
| LOV-TOKEN / brand kit | 001, 002, 006–009 |
| LOV-UX nav/tema/idioma/WhatsApp | 016, 017, 025, 028 |
| LOV-FUNC content/cases/contacts | 012, 026, 034 |
| LOV-RESP | 004, 009, 032 |
| TECH SEO/a11y/perf | 029–031, 036 |

---

## Fase 0 — Fundação SSOT

### TASK-001 — Versionar brand kit + vincular SSOT Lovable v2

**Status:** DONE  
**Fase:** 0 · **Prioridade:** P0 · **Complexidade:** S · **Tipo:** DOCS/CONFIG  
**Dependências:** NONE  

#### Objetivo
Garantir kit `ramon-brand-kit-v1` versionado e referências oficiais (commit, project ID, docs/brand) coerentes em rules/docs.

#### Critérios
- [x] Kit não ignorado pelo git (ou cópia SSOT em `docs/brand` se política mudar)  
- [x] `LOVABLE-AUDIT` + `docs/brand` + rules apontam Lovable v2 + kit  
- [x] Arquivo v1 explicitamente não-SSOT  

#### Definition of Done
Reviewer confirma referências cruzadas sem drift de project ID/commit.

#### Registro (Developer)

- **Ciclo:** 1  
- **Resumo:** Verificou kit versionado (78 arquivos tracked; `.gitignore` sem exclusão do kit); alinhou cross-refs Project ID/commit SSOT em `docs/brand`; corrigiu nome do protótipo na regra `14` para v2; confirmou MCP Lovable `latest_commit_sha` = SSOT.  
- **Arquivos:** `docs/brand/README.md`, `.cursor/rules/14-ai-workflow.mdc`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`  
- **Verificações:** `git ls-files ramon-brand-kit-v1/` → 78; `git check-ignore` kit → não ignorado; MCP `get_project` `cd23562f-…` → name v2, commit `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`; grep cross-refs em rules/docs ativos  
- **Evidências:** Project ID/commit idênticos em `LOVABLE-AUDIT`, `docs/brand`, `TASKS`, `00`, `SSOT-RESET`, `baselines/README`; v1 marcado não-SSOT em `18`, `00`, `TASKS`, `archive/rewrite-v1/README`, `LOVABLE-AUDIT`  
- **Limitações:** Sem commit/push (ciclo automático); Reviewer valida DoD de drift  
- **Review:** `docs/development/reviews/TASK-001.md`  

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)  
- **Review:** `docs/development/reviews/TASK-001.md`  
- **Evidências:** `git ls-files` 78; `check-ignore` não ignora; MCP `get_project` sem drift; cross-refs v2+kit; arquivo v1 não-SSOT  
- **Issues:** nenhuma  

---

### TASK-002 — Exportar logos/favicons do kit para `public/`

**Status:** DONE
**Fase:** 0 · **Prioridade:** P0 · **Complexidade:** S · **Tipo:** ASSETS/DOCS
**Dependências:** TASK-001

#### Objetivo
Copiar SVGs/PNGs oficiais necessários (combinada, símbolo, favicons light/dark) para `public/brand` e favicons.

#### Critérios
- [x] Paths estáveis documentados
- [x] Sem redesenhar; geometria do kit
- [x] Favicons light/dark

#### Definition of Done
Diff de assets + lint paths; Reviewer confere origem kit.

#### Registro (Developer)

- **Ciclo:** 1
- **Resumo:** Exportou combinada + símbolo light/dark (SVG/PNG) do kit para `public/brand/`; reafirmou favicons SVG light/dark na raiz de `public/` (byte-idênticos ao kit; já referenciados em `layout.tsx`); adicionou companions ICO/PNG-32 do kit; documentou paths em `public/brand/README.md` e `docs/brand/README.md`.
- **Arquivos:** `public/brand/*`, `public/favicon-light.svg`, `public/favicon-dark.svg`, `public/favicon-light.ico`, `public/favicon-dark.ico`, `public/favicon-light-32.png`, `public/favicon-dark-32.png`, `public/brand/README.md`, `docs/brand/README.md`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- **Decisões técnicas:** Paths públicos estáveis espelham nomes do kit (`ramon-combinada-*`, `ramon-simbolo-*`); favicons primários na raiz como Lovable (`/favicon-light.svg` / `/favicon-dark.svg`); ICO/32 são companions oficiais do kit (não inventados); componente React Brand permanece na TASK-011.
- **Verificações:** `cmp` byte-a-byte kit→`public` (SVG combinada/símbolo/favicon light+dark); `sha256` prefixos registrados; `layout.tsx` icons = Lovable `__root` links; sem alteração de código TS/TSX → lint/build não reexecutados.
- **Commits:** nenhum (ciclo automático — Developer sem commit)
- **Evidências:** `cmp` OK em 6 SVGs; sha256[:16] — favicon-light `59b5f4ddbe2c5a82`, favicon-dark `0a12dad5a67dc3cd`, combinada-light `6109fd3e60e482ab`, combinada-dark `b30026bf1b6de80b`, simbolo-light `555a655a7f5da292`, simbolo-dark `5cec8a83079434c9`; Lovable MCP `read_file` `__root.tsx` @ `ba27f721…` confirma `/favicon-light.svg` + `/favicon-dark.svg`.
- **Limitações:** Variantes sky/cyber/preto/branco e assinatura não copiadas (permanecem no kit; não usadas pelo Lovable no chrome); Brand React inline = TASK-011.
- **Bloqueios:** nenhum
- **Próximo estado sugerido:** READY_FOR_REVIEW

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)
- **Review:** `docs/development/reviews/TASK-002.md`
- **Evidências:** `cmp` 14/14 kit→public; docs de paths; `layout.tsx` icons light/dark
- **Issues:** nenhuma
- **Commits:** `b8e9079` (assets), `13508a3` (docs paths); aprovação em `docs/development/reviews/TASK-002.md`

---

### TASK-003 — Baselines preview / evidências visuais v2

**Status:** PENDING · **Fase:** 0 · **P1** · **Deps:** TASK-001  

#### Objetivo
Capturar matriz mínima light/dark (ex. 375/768/1440) via preview MCP/CDP; documentar limites se 401.

#### Critérios
- [ ] PNGs em `docs/development/baselines/`  
- [ ] README com origem e commit SSOT  
- [ ] IMP-V2-001 atualizado  

#### DoD
Baselines utilizáveis pelo Reviewer na TASK-032.

---

### TASK-004 — Auditoria responsiva Lovable v2

**Status:** DONE  
**Fase:** 0 · **Prioridade:** P0 · **Complexidade:** M · **Tipo:** DOCS  
**Dependências:** TASK-001  

#### Objetivo
Documentar MQs 1199/1023/767/389, grid 12/8/4, max 1200px, comportamentos mobile (Evolution Lines reduzido, hero compacto).

#### Critérios
- [x] Tabela LOV-RESP completa na auditoria ou anexo
- [x] Gaps vs tokens Next listados

#### DoD
Alimenta TASK-009 e critérios de TASK-032.

#### Registro (Developer)

- **Ciclo:** 1
- **Resumo:** Matriz LOV-RESP completa em anexo (MQs 1199/1023/767/389 + reduced-motion; gutters 48/32/20/16; max 1200; grid 12-col real vs intenção 12/8/4; hero compacto + Evolution Lines reduzido ≤767/389). Gaps G1–G10 vs Next/kit documentados para TASK-009/032.
- **Arquivos:** `docs/development/LOVABLE-RESP.md`, `docs/development/LOVABLE-AUDIT.md`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- **Evidências:** MCP `get_project` (SHA = SSOT); `grep_files`/`read_file` `src/styles.css` @ `ba27f721…` (MQs L1477–1848, container L217–220, hero-art mobile L1594–1604); handoff; `graphics.tsx` sizes; `shell.tsx` ResizeObserver; Next `Container` `px-6` + ausência de `tokens/responsive.css`
- **Limitações:** Sem baselines PNG/CDP de preview (TASK-003 / IMP-V2-001); “8/4” só no handoff — CSS não usa `repeat(8|4)`
- **Review:** `docs/development/reviews/TASK-004.md`

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)
- **Review:** `docs/development/reviews/TASK-004.md`
- **Evidências:** MCP `get_project` SHA = SSOT; `styles.css` MQs/gutters/hero/Evolution Lines @ `ba27f721…`; handoff 12/8/4 + matriz 156; Next `Container`/`base.css`/kit — G1–G10 confirmados
- **Issues:** nenhuma

---



### TASK-005 — Confirmar DEC i18n (path vs `?lang=`)

**Status:** PENDING · **Fase:** 0 · **P0** · **Deps:** TASK-001  

#### Objetivo
Fechar DEC-V2-010: path `/pt` `/en` (legado Next) vs search Lovable — com parity de copy e preservação de hash.

#### Critérios
- [ ] DEC registrada em TASKS  
- [ ] Rotas alvo definidas para TASK-015  

#### DoD
DEC aprovada pelo responsável (ou default path documentado).

---

## Fase 2 — Design System

### TASK-006 — Extrair Design Tokens

**Status:** PENDING · **Fase:** 2 · **P0** · **Deps:** TASK-001  

#### Objetivo
Substituir tokens v1: importar/adaptar `ramon.tokens.css` + mapeamento Tailwind; alinhar OKLCH Lovable se houver drift documentado.

#### Critérios
- [ ] Semânticos light/dark = kit  
- [ ] `accent-text`, `brand`, `logo`, primary hover/active  
- [ ] Sem paleta genérica shadcn como identidade  

#### DoD
Smoke visual tokens; lint/build.

---

### TASK-007 — Fontes oficiais

**Status:** PENDING · **Fase:** 2 · **P0** · **Deps:** TASK-001  

#### Objetivo
`next/font`: Space Grotesk, Geist, Geist Mono; remover Inter/JetBrains da identidade.

#### Critérios
- [ ] SSOT em `config/fonts.ts`  
- [ ] Display só onde Lovable aplica (hero id)  

#### DoD
Network/fonts + build.

---

### TASK-008 — ThemeProvider + anti-FOUC

**Status:** PENDING · **Fase:** 2 · **P0** · **Deps:** TASK-006  

#### Objetivo
Parity Lovable: toggle light/dark; system só inicial; `localStorage ramon-theme`; script anti-FOUC.

#### Critérios
- [ ] Reload preserva escolha  
- [ ] Sem seletor “System” persistente na UI (salvo DEC)  

#### DoD
CDP smoke tema.

---

### TASK-009 — Responsive tokens + breakpoints v2

**Status:** PENDING · **Fase:** 2 · **P0** · **Deps:** TASK-004, TASK-006  

#### Objetivo
Centralizar gutters, section spacing, max-width 1200, breakpoints derivados dos MQs Lovable.

#### Critérios
- [ ] Tokens em `src/styles` + `@theme`  
- [ ] Documentar off-by-one min vs max se houver  

#### DoD
Reviewer valida contra TASK-004.

---

## Fase 3 — Primitivos e conteúdo

### TASK-010 — Button editorial + Sheet/Dialog menu

**Status:** PENDING · **Fase:** 3 · **P0** · **Deps:** TASK-006  

#### Objetivo
Variantes `editorial` / `editorialOutline` / `editorialGhost` / `editorialLink` + primitive de menu (Sheet ou Dialog) fiéis ao Lovable.

#### Critérios
- [ ] Tokens primary/outline/ghost  
- [ ] Focus ring `--ring`  
- [ ] a11y Title/Description no menu  

#### DoD
Story/smoke + lint.

---

### TASK-011 — Brand + favicon

**Status:** PENDING · **Fase:** 3 · **P0** · **Deps:** TASK-002, TASK-006  

#### Objetivo
Componente Brand: combinada (header) e symbolOnly (footer); ponto `--primary`; favicons light/dark.

#### Critérios
- [ ] Geometria kit/Lovable  
- [ ] Sem filtros inventados  

#### DoD
Comparação visual vs kit.

---

### TASK-012 — Conteúdo bilíngue

**Status:** PENDING · **Fase:** 3 · **P0** · **Deps:** TASK-001  

#### Objetivo
Portar `content`, cases, projectRecords, contacts schema, experience model — sem inventar dados.

#### Critérios
- [ ] PT/EN parity Lovable  
- [ ] Contacts centralizados; WhatsApp via env/config  
- [ ] Features/decisions/outcomes vazios permanecem vazios  

#### DoD
Diff de strings vs Lovable amostral; build.

---

### TASK-013 — Layout primitives

**Status:** PENDING · **Fase:** 3 · **P1** · **Deps:** TASK-006, TASK-007, TASK-009  

#### Objetivo
Container (max 1200), section heading/label, stacks conforme Lovable.

#### Critérios
- [ ] Classes/tokens alinhados  
- [ ] Sem redesign  

#### DoD
Smoke layout 320–1440.

---

### TASK-014 — Graphics

**Status:** PENDING · **Fase:** 3 · **P1** · **Deps:** TASK-006  

#### Objetivo
Evolution Lines + ProjectMedia (conceitual / tipado para mídia futura).

#### Critérios
- [ ] Mobile reduzido preservado  
- [ ] Legendas honestas (conceitual vs real)  

#### DoD
Visual hero/projects.

---

## Fase 4 — Chrome e rotas

### TASK-015 — Rotas App Router

**Status:** PENDING · **Fase:** 4 · **P0** · **Deps:** TASK-005, TASK-012  

#### Objetivo
Home + cases CineMap/Terra Valor + 404/error localizados conforme DEC-V2-010.

#### Critérios
- [ ] Rotas estáveis  
- [ ] Idioma preserva intenção Lovable  
- [ ] Sem Pulse/Nexus  

#### DoD
Build routes + navegação smoke.

---

### TASK-016 — Header

**Status:** PENDING · **Fase:** 4 · **P0** · **Deps:** TASK-010, TASK-011, TASK-013, TASK-015  

#### Objetivo
Skip, brand combinada, nav 5 itens, active section, collapse por medida, menu mobile a11y.

#### Critérios
- [ ] LOV-UX-001–004  
- [ ] Expertise na nav  

#### DoD
CDP teclado/menu + visual.

---

### TASK-017 — Preferences

**Status:** PENDING · **Fase:** 4 · **P0** · **Deps:** TASK-008, TASK-010, TASK-015  

#### Objetivo
Toggle idioma + tema; labels a11y; persistência.

#### Critérios
- [ ] Hash/posição ao trocar idioma  
- [ ] Sem UI “System” persistente indevida  

#### DoD
Smoke locale/tema.

---

### TASK-018 — Footer

**Status:** PENDING · **Fase:** 4 · **P1** · **Deps:** TASK-011, TASK-012  

#### Objetivo
Símbolo RD, “Engineering evolution.”, meta, back-to-top.

#### Critérios
- [ ] Não usar combinada no footer  
- [ ] Copy bilíngue  

#### DoD
Visual footer light/dark.

---

### TASK-019 — Root layout / shell

**Status:** PENDING · **Fase:** 4 · **P0** · **Deps:** TASK-007, TASK-008, TASK-016, TASK-017, TASK-018  

#### Objetivo
Composição global: fonts, theme script, header/main/footer, lang.

#### Critérios
- [ ] RSC onde possível  
- [ ] Anti-FOUC  
- [ ] Remover chrome legado conflitante  

#### DoD
lint/build + smoke home.

---

## Fase 5 — Seções e cases

### TASK-020 — Hero

**Status:** PENDING · **Fase:** 5 · **P0** · **Deps:** TASK-013, TASK-014, TASK-019  

#### Objetivo
Parity hero Lovable (eyebrow, nome, role, CTAs, WhatsApp, Evolution Lines, scroll).

#### Critérios
- [ ] Copy PT/EN  
- [ ] Compactação mobile (início dos projetos visível em ~390×841)  
- [ ] Tokens/marca  

#### DoD
Baselines hero + CDP.

---

### TASK-021 — Projects

**Status:** PENDING · **Fase:** 5 · **P0** · **Deps:** TASK-012, TASK-014, TASK-019  

#### Objetivo
Lista CineMap / Terra Valor alternada; status honesto; links para cases.

#### Critérios
- [ ] Sem Pulse/Nexus  
- [ ] Nota corporativa só em review se aplicável  

#### DoD
Visual + navegação cases.

---

### TASK-022 — Experience

**Status:** PENDING · **Fase:** 5 · **P1** · **Deps:** TASK-012, TASK-019  

#### Objetivo
Timeline qualitativa Estágio → Mobile Pleno; pending note se sem verifiedExperience.

#### Critérios
- [ ] Sem inventar empresa/datas  
- [ ] Contribuições do content  

#### DoD
Visual experience-band.

---

### TASK-023 — Expertise

**Status:** PENDING · **Fase:** 5 · **P1** · **Deps:** TASK-012, TASK-019  

#### Objetivo
Grid assimétrico: Mobile core + Full Stack + Infra.

#### Critérios
- [ ] Tech lists Lovable  
- [ ] Ícones/composição parity  

#### DoD
Visual 320–1440.

---

### TASK-024 — About

**Status:** PENDING · **Fase:** 5 · **P1** · **Deps:** TASK-012, TASK-019  

#### Objetivo
Narrativa + princípios + knowledge row (copy pública vs review).

#### Critérios
- [ ] Sem repetir hero  
- [ ] Knowledge sem materiais inventados  

#### DoD
Visual about-band.

---

### TASK-025 — Contact

**Status:** PENDING · **Fase:** 5 · **P0** · **Deps:** TASK-012, TASK-019  

#### Objetivo
WhatsApp primário; directory de canais só configurados; sem formulário.

#### Critérios
- [ ] `wa.me` + mensagem localizada  
- [ ] noreferrer noopener  
- [ ] Sem links falsos  

#### DoD
URL WhatsApp testada (intercept); visual.

---

### TASK-026 — Case studies

**Status:** PENDING · **Fase:** 5 · **P1** · **Deps:** TASK-012, TASK-015, TASK-016, TASK-018  

#### Objetivo
Páginas CineMap/Terra Valor: seções tipadas; vazios não renderizam listas fictícias; next case; contato discreto.

#### Critérios
- [ ] Estrutura Lovable  
- [ ] Nota de validação única  
- [ ] Bilíngue  

#### DoD
Navegação cases + visual.

---

### TASK-027 — Remover UI legada v1

**Status:** PENDING · **Fase:** 5 · **P1** · **Deps:** TASK-020–026  

#### Objetivo
Remover seções/estilos/rotas Pulse-Nexus/Stack/AI/Skills e tokens mortos da v1.

#### Critérios
- [ ] Sem imports mortos  
- [ ] Build limpo  

#### DoD
Review `remove` + build.

---

### TASK-034 — Contacts reais (env)

**Status:** PENDING · **Fase:** 5 · **P1** · **Deps:** TASK-012, TASK-025  

#### Objetivo
Ligar WhatsApp (e futuros canais) via env/config sem commit de segredos; documentar `.env.example` sem número real se sensível.

#### Critérios
- [ ] Sem vazamento em docs/git  
- [ ] IMP-V2-002/005 atualizados  

#### DoD
Review security + smoke links.

---

## Fase 6 — Motion e apresentação

### TASK-028 — Motion / reduced-motion

**Status:** PENDING · **Fase:** 6 · **P1** · **Deps:** TASK-020–026  

#### Objetivo
Transições discretas Lovable; `prefers-reduced-motion` desliga.

#### Critérios
- [ ] Sem animações extras  
- [ ] Evidência reduce on/off  

#### DoD
CDP motion.

---

### TASK-035 — Presentation review vs public

**Status:** PENDING · **Fase:** 6 · **P2** · **Deps:** TASK-012, TASK-025, TASK-026 · **Bloqueio:** DEC-V2-011  

#### Objetivo
Se aprovado: flag review/public (avisos admin só em review; noindex em review).

#### Critérios
- [ ] DEC-V2-011 fechada  
- [ ] Parity Lovable presentation.ts  

#### DoD
Testes de regra + smoke.

---

## Fase 7 — Qualidade

### TASK-029 — SEO metadata

**Status:** PENDING · **Fase:** 7 · **P1** · **Deps:** TASK-015, TASK-026  

#### Objetivo
Metadata API parity `portfolioMeta`; robots conforme presentation; sem og:image inventada.

#### Critérios
- [ ] PT/EN titles/descriptions  
- [ ] Cases/home robots corretos  

#### DoD
Inspeção `<head>`.

---

### TASK-030 — Acessibilidade

**Status:** PENDING · **Fase:** 7 · **P1** · **Deps:** TASK-016–026  

#### Objetivo
Teclado, foco, contraste light/dark, skip, alvos toque, zoom, reflow ≥320.

#### Critérios
- [ ] Checklist rule `11`  
- [ ] Divergências visuais por a11y documentadas  

#### DoD
Evidências CDP/axe smoke.

---

### TASK-031 — Performance

**Status:** PENDING · **Fase:** 7 · **P2** · **Deps:** TASK-002, TASK-007, TASK-020, TASK-021  

#### Objetivo
Fontes/`next/image`/SVG; evitar CLS; sem claims Lighthouse sem evidência.

#### Critérios
- [ ] `sizes`/prioridade hero quando aplicável  
- [ ] Build size sanity  

#### DoD
Notas + build.

---

### TASK-033 — Infra de testes

**Status:** PENDING · **Fase:** 7 · **P2** · **Deps:** TASK-001  

#### Objetivo
Opcional: Vitest para rules (contacts, brand colors) — **só com autorização de deps**.

#### Critérios
- [ ] Autorização explícita  
- [ ] Testes não inventam dados profissionais  

#### DoD
CI local yarn test.

---

## Fase 8 — Fechamento

### TASK-032 — Validação visual + responsiva final

**Status:** PENDING · **Fase:** 8 · **P0** · **Deps:** TASK-003, TASK-004, TASK-028–031  

#### Objetivo
Comparação Next vs Lovable/kit nas viewports da matriz; light/dark; PT/EN; home+cases.

#### Critérios
- [ ] Sem overflow/overlap  
- [ ] Divergências listadas  
- [ ] Reviewer independente  

#### DoD
Relatório + baselines.

---

### TASK-036 — Publicação / domínio / sitemap

**Status:** PENDING · **Fase:** 8 · **P2** · **Deps:** TASK-029, TASK-032  

#### Objetivo
Quando autorizado: publish Lovable e/ou Next; canonical; sitemap; robots produção.

#### Critérios
- [ ] Autorização explícita  
- [ ] Sem vazar preview como domínio definitivo  

#### DoD
URLs live documentadas.

---

## Histórico

| Data | Evento |
|---|---|
| 2026-12-06 | Reset SSOT rewrite-v2 |
| 2026-12-06 | Auditoria Lovable v2 `ba27f721…` + brand kit; backlog TASK-001–036 criado |
| 2026-12-06 | TASK-001 → `READY_FOR_REVIEW` (kit tracked + cross-refs SSOT verificados) |
| 2026-12-06 | TASK-001 → `DONE` (review independente; sem drift SSOT) |
| 2026-12-06 | TASK-002 → `READY_FOR_REVIEW` (export kit → `public/brand` + favicons; paths documentados) |
| 2026-12-06 | TASK-002 → `DONE` (review independente; cmp 14/14 kit→public; paths documentados) |
| 2026-12-06 | TASK-004 → `READY_FOR_REVIEW` (matriz LOV-RESP + gaps Next; anexo LOVABLE-RESP.md) |
| 2026-12-06 | TASK-004 → `DONE` (review independente; MQs/gutters/gaps verificados vs SSOT) |
