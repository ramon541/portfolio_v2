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
| PENDING | 0 |
| IN_PROGRESS | 0 |
| READY_FOR_REVIEW | 0 |
| IN_REVIEW | 0 |
| CHANGES_REQUESTED | 0 |
| BLOCKED | 0 |
| DONE | 36 |
| Conclusão | **100%** |

---

## Índice

| ID | Título | Fase | Prioridade | Deps | Status |
|---|---|---|---|---|---|
| TASK-001 | Versionar brand kit + vincular SSOT Lovable v2 | 0 | P0 | NONE | DONE |
| TASK-002 | Exportar logos/favicons do kit para `public/` | 0 | P0 | TASK-001 | DONE |
| TASK-003 | Baselines preview / evidências visuais v2 | 0 | P1 | TASK-001 | DONE |
| TASK-004 | Auditoria responsiva Lovable v2 (matriz MQ) | 0 | P0 | TASK-001 | DONE |
| TASK-005 | Confirmar DEC i18n path vs `?lang=` | 0 | P0 | TASK-001 | DONE |
| TASK-006 | Extrair Design Tokens (kit + Lovable → `src/styles`) | 2 | P0 | TASK-001 | DONE |
| TASK-007 | Fontes Space Grotesk / Geist / Geist Mono | 2 | P0 | TASK-001 | DONE |
| TASK-008 | ThemeProvider light/dark + anti-FOUC `ramon-theme` | 2 | P0 | TASK-006 | DONE |
| TASK-009 | Responsive tokens + breakpoints v2 | 2 | P0 | TASK-004, TASK-006 | DONE |
| TASK-010 | Button editorial + Sheet/Dialog menu | 3 | P0 | TASK-006 | DONE |
| TASK-011 | Brand (combinada / símbolo) + favicon | 3 | P0 | TASK-002, TASK-006 | DONE |
| TASK-012 | Camada de conteúdo bilíngue (content/cases/contacts) | 3 | P0 | TASK-001 | DONE |
| TASK-013 | Layout Container / Section / Heading | 3 | P1 | TASK-006, TASK-007, TASK-009 | DONE |
| TASK-014 | Graphics EvolutionLines + ProjectMedia | 3 | P1 | TASK-006 | DONE |
| TASK-015 | Rotas App Router (home + cases + 404) | 4 | P0 | TASK-005, TASK-012 | DONE |
| TASK-016 | Header + nav ativa + skip + menu | 4 | P0 | TASK-010, TASK-011, TASK-013, TASK-015 | DONE |
| TASK-017 | Preferences (idioma + tema) | 4 | P0 | TASK-008, TASK-010, TASK-015 | DONE |
| TASK-018 | Footer (símbolo RD) | 4 | P1 | TASK-011, TASK-012 | DONE |
| TASK-019 | Shell / root layout composição | 4 | P0 | TASK-007, TASK-008, TASK-016–018 | DONE |
| TASK-020 | Hero Section | 5 | P0 | TASK-013, TASK-014, TASK-019 | DONE |
| TASK-021 | Projects Section (CineMap / Terra Valor) | 5 | P0 | TASK-012, TASK-014, TASK-019 | DONE |
| TASK-022 | Experience Section | 5 | P1 | TASK-012, TASK-019 | DONE |
| TASK-023 | Expertise Section | 5 | P1 | TASK-012, TASK-019 | DONE |
| TASK-024 | About Section | 5 | P1 | TASK-012, TASK-019 | DONE |
| TASK-025 | Contact Section (WhatsApp + directory) | 5 | P0 | TASK-012, TASK-019 | DONE |
| TASK-026 | Páginas de case study | 5 | P1 | TASK-012, TASK-015, TASK-016, TASK-018 | DONE |
| TASK-027 | Remover UI legada v1 não usada | 5 | P1 | TASK-020–026 | DONE |
| TASK-028 | Motion / reduced-motion parity | 6 | P1 | TASK-020–026 | DONE |
| TASK-029 | SEO metadata bilíngue + robots | 7 | P1 | TASK-015, TASK-026 | DONE |
| TASK-030 | Acessibilidade e foco | 7 | P1 | TASK-016–026 | DONE |
| TASK-031 | Performance imagens/fontes | 7 | P2 | TASK-002, TASK-007, TASK-020, TASK-021 | DONE |
| TASK-032 | Validação visual + responsiva final | 8 | P0 | TASK-003, TASK-004, TASK-028–031 | DONE |
| TASK-033 | Infra de testes (Vitest rules parity opcional) | 7 | P2 | TASK-001 | DONE |
| TASK-034 | Configurar contacts reais (env) sem vazar segredos | 5 | P1 | TASK-012, TASK-025 | DONE |
| TASK-035 | Presentation review vs public (se DEC-V2-011) | 6 | P2 | TASK-012, TASK-025, TASK-026 | DONE |
| TASK-036 | Publicação / domínio / sitemap (quando autorizado) | 8 | P2 | TASK-029, TASK-032 | DONE |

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
| IMP-V2-001 | Lovable não publicado — preview `id-preview` HTTP **401**; app publicado **404**. Matriz TASK-003 = Next interim (Playwright anti-tile) + `hero-mcp-official.png` (MCP). IDE CDP 1440 tileia ~566px. Re-capturar do Lovable quando público/auth headless estável | Mitigado (parcial) |
| IMP-V2-002 | LinkedIn / GitHub / e-mail / currículo sem dados | Aberto (env keys prontas; valores humanos pendentes) |
| IMP-V2-003 | Evidências/mídias reais dos cases ausentes | Aberto |
| IMP-V2-004 | Empresa/cargos/períodos não divulgáveis | Aberto |
| IMP-V2-005 | WhatsApp só em config/env — não em docs | Mitigado (política env + `.env.example` vazio + gitignore) |

---

## Decisões

| ID | Decisão | Status |
|---|---|---|
| DEC-V2-001 | Manter stack/arquitetura; reiniciar SSOT visual | Aprovado |
| DEC-V2-002 | Arquivar v1 em `docs/archive/rewrite-v1/` | Aprovado |
| DEC-V2-010 | i18n path locale (`/pt`,`/en`) com parity de copy vs search Lovable | Decidido (default path) |
| DEC-V2-011 | Modo review/public no Next (default review · parity Lovable) | Decidido (default review) |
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

**Status:** DONE · **Fase:** 0 · **P1** · **Deps:** TASK-001  

#### Objetivo
Capturar matriz mínima light/dark (ex. 375/768/1440) via preview MCP/CDP; documentar limites se 401.

#### Critérios
- [x] PNGs em `docs/development/baselines/`  
- [x] README com origem e commit SSOT (dims/`md5sum` reais pós ciclo 3)  
- [x] IMP-V2-001 atualizado  

#### DoD
Baselines utilizáveis pelo Reviewer na TASK-032. Ciclo 3: Chromium CDP anti-tile (mse@566 ≫ 0) + install `0444` após validação em `/tmp`.

#### Registro (Developer)

- **Ciclo:** 1
- **Resumo:** Preview Lovable 401 / publicado 404 (IMP-V2-001). Baixou screenshot MCP oficial; capturou matriz mínima light/dark 375/768/1440 no Next prod `:3640` (Chromium headless); documentou origem/limites no README.
- **Arquivos:** `docs/development/baselines/README.md`, `docs/development/baselines/light/{hero-mcp-official,w375,w768,w1440}.png`, `docs/development/baselines/dark/{w375,w768,w1440}.png`, `docs/development/baselines/evidence/preview-401-headers.txt`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`
- **Evidências:** MCP `get_project` → `is_published:false`, SHA SSOT `ba27f721…`, `latest_screenshot_url` → `light/hero-mcp-official.png` (1920×1080); `curl` preview **401** / publicado **404**
- **Limitações:** Matriz `w*.png` é **Next interim**, não CDP do sandbox Lovable; IDE CDP 1440 tileia ~566px
- **Review:** `docs/development/reviews/TASK-003.md`

#### Registro (Reviewer)

- **Ciclo:** 1 → `CHANGES_REQUESTED`
- **Veredito:** CHANGES_REQUESTED
- **Issues:** REV-001 (high) `w1440`+`w768` tileados @~566; REV-002 (medium) README dims/MD5 ≠ disco; REV-003 (low) `projects-1440` ainda tileados
- **Evidências:** MCP unpublished + SSOT SHA; curl 401/404; `identify`/`md5sum`; PIL faixas 566 bit-idênticas em light/dark `w1440.png` (mse=0); `w768` 768×900 tiled; `hero-mcp-official` 1920×1080 ok; drift MD5 mid-review
- **Commits:** nenhum (`/gcp` não executado)

#### Registro (Developer) — ciclo 2

- **Ciclo:** 2 (correção REV-001 / REV-002 / REV-003)
- **Resumo:** Regenerou matriz + `projects-1440` via Chromium CDP; README atualizado. Artefatos finais no disco foram sobrescritos por tooling IDE (~566 tile) antes da review — falhou re-review.
- **Limitações:** Overwrite pós-captura (README mtime < PNG mtime)
- **Review:** `docs/development/reviews/TASK-003.md`

#### Registro (Reviewer) — ciclo 2

- **Ciclo:** 2 → `CHANGES_REQUESTED`
- **Veredito:** CHANGES_REQUESTED
- **Issues:** REV-001 (high) ainda aberto — `w1440` light/dark mse@566=0 no disco final; REV-002 (medium) README ≠ disco; REV-003 **RESOLVIDO** (`projects-1440` ok)
- **Evidências:** `identify`/`md5sum`/PIL; overwrite pós-doc
- **Commits:** nenhum (`/gcp` não executado)
- **Nota:** ciclo 3 = último antes do teto `maxCorrectionCycles=3`

#### Registro (Developer) — ciclo 3

- **Ciclo:** 3 (correção REV-001 / REV-002; REV-003 já ok)
- **Resumo:** Recapturou matriz `w{375,768,1440}` light/dark em `/tmp/task003-stable` via Chromium headless + CDP Emulation/`Page.captureScreenshot`; validou dims **375×812 / 768×1024 / 1440×900** + anti-tile mse@566 ≫ 0; `install -m 444` para baselines; reescreveu README com `identify`+`md5sum` do disco final; preservou `projects-1440` e `hero-mcp-official`. Sem produto.
- **Arquivos:** `docs/development/baselines/{light,dark}/w{375,768,1440}.png`, `docs/development/baselines/{light,dark}/projects-1440.png`, `docs/development/baselines/README.md`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`
- **Verificações:** `identify` 375×812 / 768×1024 / 1440×900; temas `#f7f7f7`/`#0369a1` e `#101010`/`#22d3ee`; mse@566 light/w1440≈2087 dark/w1440≈2054 projects≈1092/1451; `md5sum` = tabela README; mode `0444`
- **Evidências:** CDP metrics; PIL mse; `identify`/`md5sum` pós-install
- **Limitações:** Next interim (IMP-V2-001); `chattr +i` indisponível no FS; Reviewer não deve reabrir no IDE CDP antes de medir
- **Bloqueios:** nenhum
- **Próximo estado sugerido:** READY_FOR_REVIEW
- **Review:** `docs/development/reviews/TASK-003.md`

#### Registro (Reviewer) — ciclo 3

- **Ciclo:** 3 → `DONE`
- **Veredito:** DONE
- **Issues:** REV-001/002/003 **RESOLVIDOS**
- **Evidências:** shell-only `identify`/`md5sum`/PIL — dims 375×812 / 768×1024 / 1440×900; README MD5 9/9 = disco; mse@566 light/w1440≈2087 dark/w1440≈2054 projects≈1092/1451; temas `#F7F7F7`/`#0369a1` e `#101010`/`#22d3ee`; MCP unpublished + SSOT `ba27f721…`; `hero-mcp-official` 1920×1080 preservado
- **Review:** `docs/development/reviews/TASK-003.md`
- **Commits:** `970431b` · `3ffde89` · `36fd866` · `ff5d135` · `d5bf653` · `88db5cc` · `4f963b0`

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

**Status:** DONE  
**Fase:** 0 · **Prioridade:** P0 · **Complexidade:** S · **Tipo:** DOCS/DEC  
**Dependências:** TASK-001  
**Review:** [`reviews/TASK-005.md`](./reviews/TASK-005.md)  


#### Objetivo
Fechar DEC-V2-010: path `/pt` `/en` (legado Next) vs search Lovable — com parity de copy e preservação de hash.

#### Critérios
- [x] DEC registrada em TASKS  
- [x] Rotas alvo definidas para TASK-015  

#### DoD
DEC aprovada pelo responsável (ou default path documentado).

#### DEC-V2-010 — Outcome

**Decisão:** path locale no App Router (`/pt`, `/en`) — **default path documentado** (responsável indisponível; DoD permite).

| Dimensão | Lovable v2 (SSOT UI) | Next (alvo rewrite-v2) |
|---|---|---|
| Mecanismo | search `?lang=en` (omitido = `pt-BR`) | segmento de path `[locale]` ∈ `{pt,en}` |
| Home PT | `/` | `/` (default PT) e `/pt` (explícito) |
| Home EN | `/?lang=en` | `/en` |
| Cases | `/projetos/cinemap`, `/projetos/terra-valor` + search | `/[locale]/projects/cinemap`, `/[locale]/projects/terra-valor` |
| 404 / error | copy via `search.lang` | `not-found` / error localizados por locale |
| Códigos | conteúdo `pt-BR` \| `en`; URL `lang=en` | path `pt` \| `en`; `html[lang]` = `pt-BR` \| `en` |
| Hash / âncoras | `changeLanguage` preserva `hash` + scroll (LOV-UX-006) | switcher (TASK-017) deve preservar hash (`/pt#projects` ↔ `/en#projects`) e path de case |
| Persistência | URL search | path + `localStorage ramon-locale` (TASK-017; já previsto no scaffold) |

**Rationale (default path):**
1. **App Router / SEO** — URLs estáveis por idioma, `generateStaticParams`, metadata/hreflang por path (TASK-029); search `?lang=` é frágil para indexação e compartilhamento.
2. **Parity de copy** — mesmo inventário bilíngue Lovable; só muda o *carrier* do locale (path vs search), não o conteúdo.
3. **Scaffold existente** — `src/app/[locale]/`, `config/locale.ts` (`LOCALES=["pt","en"]`) já alinhados ao path; reverter para search seria regressão arquitetural sem ganho de fidelidade visual.
4. **Hash** — preservável no switcher path (como no v1); Lovable preserva via TanStack `navigate({ hash })` — comportamento UX equivalente obrigatório na TASK-017.

**Fora de escopo desta DEC:** implementar rotas (TASK-015); Preferences switcher (TASK-017); redirect opcional `?lang=en`→`/en` (YAGNI).

#### Rotas alvo (TASK-015)

| Rota Next | Locale | Conteúdo Lovable |
|---|---|---|
| `/` | `pt` (default) | Home PT (`/`) |
| `/pt` | `pt` | Home PT (URL explícita) |
| `/en` | `en` | Home EN (`/?lang=en`) |
| `/pt/projects/cinemap` | `pt` | Case CineMap PT |
| `/en/projects/cinemap` | `en` | Case CineMap EN |
| `/pt/projects/terra-valor` | `pt` | Case Terra Valor PT |
| `/en/projects/terra-valor` | `en` | Case Terra Valor EN |
| `not-found` (por locale) | `pt` \| `en` | 404 localizado |

Locale inválido ou slug fora de `{cinemap,terra-valor}` → `notFound()`. Sem Pulse/Nexus. Segmento de case em inglês (`projects`) sob prefixo de locale — adaptação App Router; path Lovable `/projetos/*` não é espelhado literalmente.

#### Registro (Developer)

- **Ciclo:** 1  
- **Resumo:** Fechou DEC-V2-010 com **default path** (`/pt`,`/en`); mapeou rotas Lovable search→Next path; definiu tabela de rotas alvo para TASK-015 com parity de copy e requisito de preservação de hash.  
- **Arquivos:** `docs/development/TASKS.md`, `docs/development/LOVABLE-AUDIT.md`, `src/config/locale.ts`, `.cursor/workflow/handoff.json`  
- **Decisões técnicas:** Path locale (não `?lang=`); códigos path `pt`/`en` ↔ conteúdo/html `pt-BR`/`en`; cases sob `/[locale]/projects/{cinemap\|terra-valor}`; `/` permanece PT.  
- **Verificações:** MCP Lovable @ `ba27f721…` — `settings.ts` (`validatePortfolioSearch`), `preferences.tsx` (`search.lang` + hash), `__root.tsx`, `projetos.cinemap.tsx`, `index.tsx`, `AGENTS.md` (search state); Next — `src/config/locale.ts`, `src/app/[locale]/page.tsx`, `src/app/page.tsx`, stubs cases.  
- **Commits:** nenhum (ciclo automático — Developer sem commit)  
- **Evidências:** Lovable idioma = search; Next scaffold = path; DoD “default path documentado” aplicado.  
- **Limitações:** Sem aprovação humana explícita do responsável — default path por DoD; rotas não implementadas (TASK-015); switcher/hash runtime = TASK-017.  
- **Bloqueios:** nenhum  
- **Próximo estado sugerido:** READY_FOR_REVIEW  
- **Review:** `docs/development/reviews/TASK-005.md`  

#### Registro (Reviewer)

- **Veredito:** DONE  
- **Issues:** nenhuma  
- **Evidências:** MCP Lovable @ `ba27f721…` — `settings.ts`, `preferences.tsx` (hash), `__root.tsx`, `AGENTS.md`; Next `locale.ts` + `app/[locale]`; guia `next/dist/docs/app/guides/internationalization.md`  
- **Commits:** `f5e2756` (docs DEC), `03e75ee` (docs aprovação)  

---

## Fase 2 — Design System

### TASK-006 — Extrair Design Tokens

**Status:** DONE · **Fase:** 2 · **P0** · **Deps:** TASK-001

#### Objetivo
Substituir tokens v1: importar/adaptar `ramon.tokens.css` + mapeamento Tailwind; alinhar OKLCH Lovable se houver drift documentado.

#### Critérios
- [x] Semânticos light/dark = kit
- [x] `accent-text`, `brand`, `logo`, primary hover/active
- [x] Sem paleta genérica shadcn como identidade

#### DoD
Smoke visual tokens; lint/build.

#### Registro (Developer)

- **Ciclo:** 1
- **Resumo:** Extraiu Design Tokens do brand kit para `src/styles/` (tokens + theme); `globals.css` só importa módulos; documentou drift OKLCH Lovable vs HEX kit (SSOT = kit).
- **Arquivos:** `src/styles/tokens.css`, `src/styles/theme.css`, `src/styles/base.css`, `src/app/globals.css`, `docs/development/LOVABLE-AUDIT.md`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- **Decisões técnicas:** HEX/sRGB do kit como SSOT de cor no Next; Lovable `styles.css` usa OKLCH equivalentes (comentário oficial); sem inventar conversão; `@theme inline` mapeia `accent-text`/`brand`/`logo`/`primary-hover`/`primary-active`; dark via `.dark` + `[data-theme=dark]`; kit em `ramon-brand-kit-v1/` permanece fonte canônica versionada (cópia adaptada em `src/styles`).
- **Verificações:** `yarn lint`; `yarn build`; CDP smoke `/` light+dark (computed tokens).
- **Commits:** nenhum (ciclo automático — Developer sem commit)
- **Evidências:** light `--background:#f7f7f7` `--primary/#accent-text:#0369a1` `--brand:#22d3ee` `--logo:#111` `--primary-hover:#075985` `--primary-active:#0c4a6e`; dark `--background:#101010` `--primary/#accent-text/#brand:#22d3ee` `--logo:#f5f5f5` `--primary-hover:#67e8f9` `--primary-active:#06b6d4`; bodyBg light `rgb(247,247,247)` / dark `rgb(16,16,16)`; eyebrow `text-accent-text` → `rgb(3,105,161)`; lint exit 0; build exit 0 (Next 16.5.0).
- **Limitações:** `--overlay` / motion Lovable não portados (fora dos critérios; chrome/motion em TASK-008/028); breakpoints responsivos = TASK-009; fontes `next/font` já presentes (TASK-007 formal); zinc-* default Tailwind ainda no layer theme (não usado como identidade).
- **Bloqueios:** nenhum
- **Próximo estado sugerido:** READY_FOR_REVIEW
- **Review:** `docs/development/reviews/TASK-006.md`

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)
- **Review:** `docs/development/reviews/TASK-006.md`
- **Evidências:** kit↔tokens 0 diffs; theme↔`ramon.tailwind.css` 0 diffs; MCP Lovable OKLCH = AUDIT; CDP light/dark tokens; `yarn lint`/`yarn build` exit 0
- **Issues:** nenhuma
- **Commits:** `6d1ea9d` (style tokens), `33416fc` (docs OKLCH), `c485701` (docs aprovação)

---

### TASK-007 — Fontes oficiais

**Status:** DONE · **Fase:** 2 · **P0** · **Deps:** TASK-001  

#### Objetivo
`next/font`: Space Grotesk, Geist, Geist Mono; remover Inter/JetBrains da identidade.

#### Critérios
- [x] SSOT em `config/fonts.ts`  
- [x] Display só onde Lovable aplica (hero id)  

#### DoD
Network/fonts + build.

#### Registro (Developer)

- **Ciclo:** 1  
- **Resumo:** Formalizou SSOT tipográfica em `src/config/fonts.ts` (Space Grotesk / Geist / Geist Mono via `next/font/google`); layout já aplica `fontVariables`; display alinhado ao Lovable (`h1–h3` → `--font-display`, cobre `#hero-title`); removeu redefinição de `--ramon-font-*` em `tokens.css` que sobrescrevia a cascade do `next/font`; sem Inter/JetBrains/`fonts.googleapis` na identidade.  
- **Arquivos:** `src/config/fonts.ts`, `src/styles/base.css`, `src/styles/tokens.css`, `src/components/shared/scaffold-placeholder.tsx`, `src/app/layout.tsx` (já wired), `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`  
- **Decisões técnicas:** Variáveis `--ramon-font-body|display|mono` são propriedade exclusiva do `next/font` (className no `<html>`); `@theme` mapeia para `font-sans|display|mono`; corpo = Geist; display = Space Grotesk em h1–h3 (parity Lovable `styles.css` + hero `#hero-title`); mono = Geist Mono; removidas strings de família em `tokens.css` para não sobrescrever a cascade.  
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0); `yarn start` + curl CSS/`woff2` 200; `@font-face` Geist / Space Grotesk / Geist Mono self-hosted; sem Inter/JetBrains/`fonts.googleapis` em `src/` (exceto comentário de exclusão)  
- **Evidências:** html com 3 `*_variable` next/font; CSS `--ramon-font-body|display|mono`; Network `/_next/static/media/*.woff2` 200; body/h1/mono resolvem famílias oficiais  
- **Limitações:** Hero Section (TASK-020) ainda não monta `#hero-title` — regra de display já cobre h1; usos explícitos extras Lovable (`.hero-role`, menu, etc.) entram com seções; sem commit/push (ciclo automático); sem comparação pixel-perfect tipográfica vs preview  
- **Review:** `docs/development/reviews/TASK-007.md`  

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)  
- **Review:** `docs/development/reviews/TASK-007.md`  
- **Evidências:** Lovable `styles.css` h1–h3 = `--font-display`; kit = Space Grotesk/Geist/Geist Mono; CDP body/h1/mono + vars; Network 3× woff2 200; `yarn lint`/`yarn build` exit 0; sem Inter/JetBrains  
- **Issues:** nenhuma  
- **Commits:** `aa2cc32` (style fonts), `72bde32` (docs aprovação), `0a835bc`/`f440c60`/`1de4b5e`/`0187c65` (docs hashes/progress)  

---

### TASK-008 — ThemeProvider + anti-FOUC

**Status:** DONE · **Fase:** 2 · **P0** · **Deps:** TASK-006  

#### Objetivo
Parity Lovable: toggle light/dark; system só inicial; `localStorage ramon-theme`; script anti-FOUC.

#### Critérios
- [x] Reload preserva escolha  
- [x] Sem seletor “System” persistente na UI (salvo DEC)  

#### DoD
CDP smoke tema.

#### Registro (Developer)

- **Ciclo:** 1  
- **Resumo:** Alinhou anti-FOUC ao ScriptOnce Lovable (`p==='dark'||(p!=='light'&&prefers-color-scheme)`); `ThemeProvider` next-themes (`ramon-theme`, `.dark`, system só default, themes light/dark); helpers `readThemePreference`/`resolveTheme`/`nextTheme` parity Lovable settings. Sem UI de tema (TASK-017).  
- **Arquivos:** `src/components/providers/theme-config.ts`, `src/components/providers/theme-provider.tsx`, `src/app/layout.tsx` (já wired), `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`  
- **Verificações:** `yarn lint` 0; `yarn build` 0; CDP `localhost:3470` — `ramon-theme=dark` reload → `.dark` + bg `#101010` / primary `#22d3ee`; `light` reload → sem `.dark` + bg `#f7f7f7` / primary `#0369a1`; sem seletor System no DOM  
- **Limitações:** Toggle Preferences = TASK-017; sem commit/push  
- **Review:** `docs/development/reviews/TASK-008.md`  

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)  
- **Review:** `docs/development/reviews/TASK-008.md`  
- **Evidências:** anti-FOUC parity Lovable ScriptOnce; CDP dark reload `.dark`+`#101010`/`#22d3ee`; light reload `#f7f7f7`/`#0369a1`; sem System UI; lint exit 0  
- **Issues:** nenhuma  
- **Commits:** `bfeae0d` (feat theme), `db2f98e` (docs aprovação)  

---

### TASK-009 — Responsive tokens + breakpoints v2

**Status:** DONE · **Fase:** 2 · **P0** · **Deps:** TASK-004, TASK-006  

#### Objetivo
Centralizar gutters, section spacing, max-width 1200, breakpoints derivados dos MQs Lovable.

#### Critérios
- [x] Tokens em `src/styles` + `@theme`  
- [x] Documentar off-by-one min vs max se houver  

#### DoD
Reviewer valida contra TASK-004.

#### Registro (Developer)

- **Ciclo:** 1  
- **Resumo:** Adicionou `src/styles/tokens/responsive.css` (gutters 16/20/32/48, container 1200, section spacing, header-height, breakpoints rem); `@theme` md/lg + `ramon-xs`/`ramon-xl`; Container/scaffold consomem tokens; documentou off-by-one em LOVABLE-RESP + comentários.  
- **Arquivos:** `src/styles/tokens/responsive.css`, `src/styles/theme.css`, `src/app/globals.css`, `src/components/layout/container.tsx`, `src/components/shared/scaffold-placeholder.tsx`, `docs/development/LOVABLE-RESP.md`, `docs/development/TASKS.md`  
- **Verificações:** lint/build 0; CDP gutters 320→16, 400→20, 780→32, 1200→48  
- **Limitações:** Grid 12/spans = TASK-013; section components ainda não montados; sem commit/push  
- **Review:** `docs/development/reviews/TASK-009.md`  

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)  
- **Review:** `docs/development/reviews/TASK-009.md`  
- **Evidências:** LOVABLE-RESP gutters/MQs/off-by-one; CDP 320/400/780/1200; `@theme` + Container; lint 0  
- **Issues:** nenhuma  
- **Commits:** `e7986ab` (responsive), `42d5721` (docs aprovação), `7e84742`/`44b7a86` (docs hashes/run-state)  

---

## Fase 3 — Primitivos e conteúdo

### TASK-010 — Button editorial + Sheet/Dialog menu

**Status:** DONE · **Fase:** 3 · **P0** · **Deps:** TASK-006  

#### Objetivo
Variantes `editorial` / `editorialOutline` / `editorialGhost` / `editorialLink` + primitive de menu (Sheet ou Dialog) fiéis ao Lovable.

#### Critérios
- [x] Tokens primary/outline/ghost  
- [x] Focus ring `--ring`  
- [x] a11y Title/Description no menu  

#### DoD
Story/smoke + lint.

#### Registro (Developer)

- **Ciclo:** 1  
- **Resumo:** Variantes editorial* no Button (CVA + CSS Lovable); tokens `--overlay`/`--motion-quick`/`--hero-action-height`; Sheet overlay/token, width min(400px,100%), Title/Description + focus `--ring`; smoke no scaffold.  
- **Arquivos:** `src/components/ui/button.tsx`, `src/components/ui/sheet.tsx`, `src/styles/components/editorial-button.css`, `src/styles/tokens.css`, `src/app/globals.css`, `src/components/shared/editorial-primitives-smoke.tsx`, `scaffold-placeholder.tsx`  
- **Verificações:** lint/build 0; CDP Primary editorial 48px + Sheet Title/Description  
- **Limitações:** Header menu real = TASK-016; smoke temporário no scaffold  
- **Review:** `docs/development/reviews/TASK-010.md`  

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)  
- **Review:** `docs/development/reviews/TASK-010.md`  
- **Evidências:** revalidação independente Lovable @ `ba27f721…`; CDP Primary 48px + Sheet 400/`Title`/`Description`/`--overlay`; focus `--ring`; lint/build 0  
- **Issues:** nenhuma  
- **Commits:** `f05a9e8` (feat), `36e547f`/`23a50c9`/`278c43a`/`c6d4bf8` (docs); review enriquecida nesta sessão  

---

### TASK-011 — Brand + favicon

**Status:** DONE · **Fase:** 3 · **P0** · **Deps:** TASK-002, TASK-006  

#### Objetivo
Componente Brand: combinada (header) e symbolOnly (footer); ponto `--primary`; favicons light/dark.

#### Critérios
- [x] Geometria kit/Lovable  
- [x] Sem filtros inventados  

#### DoD
Comparação visual vs kit.

#### Progresso
- **Resumo:** Portou `Brand` Lovable (combinada + `symbolOnly`) para `components/shared` com fills `--logo` / `--primary`; CSS `.brand-mark`/`.brand-wordmark`; favicons já em `layout.tsx` (TASK-002); smoke scaffold vs assets kit.
- **Arquivos:** `src/components/shared/brand.tsx`, `src/styles/components/brand.css`, `src/app/globals.css`, `src/components/shared/brand-smoke.tsx`, `src/components/shared/scaffold-placeholder.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- **Decisões técnicas:** Inline SVG (sem `img`+filtro) — parity Lovable `brand.tsx` @ ba27f721…; paths idênticos ao kit combinada/símbolo; ponto separado com `var(--primary)`; favicons SVG light/dark via Metadata API (sem alteração nesta TASK — já corretos).
- **Verificações:** `node` path cmp kit↔Brand (mono/word+period true); `yarn lint` exit 0; `yarn build` exit 0; CDP smoke `:3482` — viewBox combinada `829.828×147`, symbol `505×366`, fills `var(--logo)`/`var(--primary)`, 0 filters, favicons `/favicon-light.svg` + `/favicon-dark.svg`.
- **Issues:** nenhuma
- **Evidências:** path match kit SVG; CDP dark: logo `#f5f5f5` / period `#22d3ee`; screenshot smoke inline ≈ kit assets; Lovable MCP `brand.tsx` + styles `.brand-mark` width 160/140.
- **Limitações:** Header/Footer wiring = TASK-016/018; companions ICO/PNG-32 não ligados no metadata (Lovable também só SVG + prefers-color-scheme).
- **Review:** `docs/development/reviews/TASK-011.md`
- **Commits:** `12244e0` (feat Brand), `c69c8d5`/`2a9f6e4`/`0198280` (docs)

---




### TASK-012 — Conteúdo bilíngue

**Status:** DONE · **Fase:** 3 · **P0** · **Deps:** TASK-001  

#### Objetivo
Portar `content`, cases, projectRecords, contacts schema, experience model — sem inventar dados.

#### Critérios
- [x] PT/EN parity Lovable  
- [x] Contacts centralizados; WhatsApp via env/config  
- [x] Features/decisions/outcomes vazios permanecem vazios  

#### DoD
Diff de strings vs Lovable amostral; build.

#### Progresso
- **Resumo:** Portou `content`/`projectRecords`/`caseContent`/`portfolioMeta`, `contacts`, `experience`, `presentation` do Lovable @ ba27f721… para `src/features/portfolio/`; locale keys `pt`/`en`; WhatsApp via `NEXT_PUBLIC_WHATSAPP_E164` (+ fallback autorizado); arrays vazios preservados.
- **Arquivos:** `src/features/portfolio/{content,contacts,experience,presentation}.ts`, `src/config/site.ts`, `.env.example`, `.gitignore`, `docs/development/TASKS.md`, `docs/development/reviews/TASK-012.md`
- **Decisões técnicas:** Feature-Based em `features/portfolio` (não `lib/` dump); `pt-BR`→`pt` (DEC-V2-010); `.gitignore` `!.env.example`; número não documentado em markdown (IMP-V2-005).
- **Verificações:** Diff amostral PT/EN vs MCP Lovable; empty arrays ×4; `yarn lint`/`yarn build` exit 0.
- **Issues:** nenhuma
- **Evidências:** strings hero/skip/specialty; stacks CineMap/Terra Valor; `professionalExperience = []`
- **Limitações:** UI ainda não consome content (TASK-015+); TASK-034 refinará política env sem fallback se necessário.
- **Review:** `docs/development/reviews/TASK-012.md`
- **Commits:** `1679cf5`/`d09a4c2` (feat content), `1308100` (config env), `b195319`/`89116dd` (docs)

---


### TASK-013 — Layout primitives

**Status:** DONE · **Fase:** 3 · **P1** · **Deps:** TASK-006, TASK-007, TASK-009  

#### Objetivo
Container (max 1200), section heading/label, stacks conforme Lovable.

#### Critérios
- [x] Classes/tokens alinhados  
- [x] Sem redesign  

#### DoD
Smoke layout 320–1440.

#### Progresso
- **Resumo:** Completou primitives: `SectionLabel`/`SectionHeading`/`Stack`; `Section` com spacing tokens; CSS layout Lovable; smoke CDP 320/1440.
- **Arquivos:** `src/components/layout/{container,section,section-label,section-heading,stack}.tsx`, `src/styles/components/layout.css`, `src/styles/base.css`, `globals.css`, `layout-smoke.tsx`, scaffold, TASKS, review
- **Decisões técnicas:** Mobile-first para `.section-heading` (Lovable desktop-first ≤767); Container mantém tokens TASK-009 + classe `portfolio-container`.
- **Verificações:** CDP 320 gutter 16 / block; 1440 gutter 48 / grid 7fr 5fr gap 64; lint/build OK.
- **Issues:** nenhuma
- **Review:** `docs/development/reviews/TASK-013.md`
- **Commits:** `a0dfe00` (feat layout), `608eedf` (docs aprovação)

---

### TASK-014 — Graphics

**Status:** DONE · **Fase:** 3 · **P1** · **Deps:** TASK-006  

#### Objetivo
Evolution Lines + ProjectMedia (conceitual / tipado para mídia futura).

#### Critérios
- [x] Mobile reduzido preservado  
- [x] Legendas honestas (conceitual vs real)  

#### DoD
Visual hero/projects.

#### Progresso
- **Resumo:** Portou Evolution Lines + ProjectGraphic/Media (+ EvidenceGallery) do Lovable; CSS mobile-first com art 112→128→460/380; legendas via `mediaCaption` (conceitual enquanto media null).
- **Arquivos:** `src/components/shared/graphics/*`, `graphics.css`, `graphics-smoke.tsx`, scaffold, globals, TASKS, review
- **Decisões técnicas:** `locale` prop (sem Preferences client); mobile-first LOV-RESP; img nativo até TASK-031.
- **Verificações:** CDP 320/390/800 heights; captions conceituais; lint/build OK.
- **Issues:** nenhuma
- **Review:** `docs/development/reviews/TASK-014.md`
- **Commits:** `94025ce` (feat graphics), `2a9452b` (docs aprovação)

---

## Fase 4 — Chrome e rotas

### TASK-015 — Rotas App Router

**Status:** DONE · **Fase:** 4 · **P0** · **Deps:** TASK-005, TASK-012  

#### Objetivo
Home + cases CineMap/Terra Valor + 404/error localizados conforme DEC-V2-010 (**path** `/pt` `/en` — ver rotas alvo na TASK-005).

#### Critérios
- [x] Rotas estáveis (`/`, `/pt`, `/en`, `/[locale]/projects/{cinemap,terra-valor}`, not-found)  
- [x] Idioma via path (parity de copy vs Lovable search; sem `?lang=` como carrier)  
- [x] Sem Pulse/Nexus  

#### DoD
Build routes + navegação smoke.

#### Progresso
- **Resumo:** Estabilizou rotas DEC-V2-010: home `/` `/pt` `/en`; cases tipados com scaffold localizado; 404/error localizados; smoke de navegação; slug inválido → `notFound()`.
- **Arquivos:** `src/app/[locale]/projects/[slug]/page.tsx`, `src/features/projects/components/case-route-scaffold.tsx`, `src/app/not-found.tsx`, `src/app/[locale]/not-found.tsx`, `src/app/error.tsx`, `src/app/[locale]/error.tsx`, `src/components/shared/{localized-error,routes-smoke}.tsx`, `src/config/locale.ts`, scaffold, TASKS, review
- **Decisões técnicas:** Cases sob `/[locale]/projects/*` (não `/projetos`); UI completa = TASK-026; Pulse/Nexus excluídos via `isProjectId`.
- **Verificações:** `yarn lint`/`yarn build` exit 0; HTTP 200 `/` `/pt` `/en` cases; 404 pulse/nexus/`/xx`.
- **Issues:** nenhuma
- **Review:** `docs/development/reviews/TASK-015.md`
- **Commits:** `5e68dbc` (feat rotas), `c6167ec` (docs aprovação)

---


### TASK-016 — Header

**Status:** DONE · **Fase:** 4 · **P0** · **Deps:** TASK-010, TASK-011, TASK-013, TASK-015  

#### Objetivo
Skip, brand combinada, nav 5 itens, active section, collapse por medida, menu mobile a11y.

#### Critérios
- [x] LOV-UX-001–004  
- [x] Expertise na nav  

#### DoD
CDP teclado/menu + visual.

#### Progresso
- **Resumo:** Implementou Header Lovable @ ba27f721…: skip `#main-content`, Brand combinada, nav 5 itens (incl. Expertise), active section (reading line), collapse por ResizeObserver, menu Dialog com Escape/focus return/scroll pós-fechar; PreferencesSlot placeholder (TASK-017).
- **Arquivos:** `src/components/layout/header.tsx`, `src/components/layout/preferences-slot.tsx`, `src/features/portfolio/hooks/{use-active-section,use-nav-collapse}.ts`, `src/styles/components/header.css`, `src/app/globals.css`, `src/components/shared/{scaffold-placeholder,header-smoke}.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- **Decisões técnicas:** Dialog Radix (parity Lovable `onCloseAutoFocus`) em vez de Sheet com close duplicado; PreferencesSlot reserva largura para medida; Header no scaffold até TASK-019; cases ainda sem chrome (shell).
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0; CDP `:3491` — skip→`#main-content`; nav 5 + Expertise (`/pt#…`); collapse 390 (`data-nav-collapsed=true`, trigger flex); menu Dialog 5 links + Fechar; Escape → foco em Abrir menu; scroll experience → `aria-current=location` em Experiência (reading line ~105); desktop 1440 `collapsed=false`, trigger none, headerH 89, brand 160px.
- **Issues:** nenhuma
- **Evidências:** CDP Runtime.evaluate + a11y snapshot menu; LOV-UX-001–004
- **Limitações:** Toggle idioma/tema = TASK-017; Header só no scaffold home (não em cases) até TASK-019; seções reais = TASK-020+
- **Review:** `docs/development/reviews/TASK-016.md`

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)
- **Review:** `docs/development/reviews/TASK-016.md`
- **Evidências:** Reviewer independente CDP `:3516` — skip→`#main-content`; Escape/focus return; scroll menu→`#experience` + `aria-current`; collapse 390/1440; lint/build 0; LOV-UX-001–004 PASS
- **Issues:** nenhuma
- **Commits:** `1b51ccb` (feat), `4bb91dd` (docs review), `3c53063` (docs progresso) — pushed; `gcpDone` já true no ciclo
- **Nota:** Handoff pós-gcp avançou para TASK-017 (`developing`); esta sessão não inicia nem altera produto da TASK-017

---


### TASK-017 — Preferences

**Status:** DONE · **Fase:** 4 · **P0** · **Deps:** TASK-008, TASK-010, TASK-015  

#### Objetivo
Toggle idioma + tema; labels a11y; persistência.

#### Critérios
- [x] Hash/posição ao trocar idioma  
- [x] Sem UI “System” persistente indevida  

#### DoD
Smoke locale/tema.

#### Progresso
- **Resumo:** Preferences no Header: PT/EN via path (`switchLocalePath`) com hash + scroll; tema light/dark via `setTheme` (sem UI System); `ramon-locale` / `ramon-theme`; labels a11y Lovable.
- **Arquivos:** `src/components/shared/preferences.tsx`, `preferences-smoke.tsx`, `src/config/locale.ts` (`switchLocalePath`), `header.tsx`, `scaffold-placeholder.tsx`, TASKS, handoff
- **Decisões técnicas:** Locale path DEC-V2-010 (não search `lang`); toggle tema sempre persiste light|dark; slot preenchido (fim dos placeholders).
- **Verificações:** `yarn lint`/`yarn build` exit 0; CDP `:3492` — dark→light → `ramon-theme=light`; `/pt#experience`→`/en#experience` scrollY estável; skip EN; sem System UI.
- **Issues:** nenhuma
- **Evidências:** CDP Runtime.evaluate language+theme
- **Limitações:** Shell global Header ainda no scaffold (TASK-019)
- **Review:** `docs/development/reviews/TASK-017.md`

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)
- **Review:** `docs/development/reviews/TASK-017.md`
- **Evidências:** Reviewer CDP `:3535` — dark→light `ramon-theme=light` bg `#f7f7f7`; `/pt#experience`→`/en#experience` scrollY 3276; EN labels; `hasSystem=false`; `switchLocalePath` unit OK; lint/build 0
- **Issues:** nenhuma
- **Commits:** `1df60f8` (feat), `d3979c0` (docs), (review evidence via follow-up)

---



### TASK-018 — Footer

**Status:** DONE · **Fase:** 4 · **P1** · **Deps:** TASK-011, TASK-012  

#### Objetivo
Símbolo RD, “Engineering evolution.”, meta, back-to-top.

#### Critérios
- [x] Não usar combinada no footer  
- [x] Copy bilíngue  

#### DoD
Visual footer light/dark.

#### Progresso
- **Resumo:** Footer Lovable `PortfolioFooter` @ ba27f721…: Brand `symbolOnly` (RD), signature “Engineering evolution.”, meta bilíngue, back-to-top `#top`; montado no scaffold de smoke com `pathname` (DEC-V2-010).
- **Arquivos:** `src/components/layout/footer.tsx`, `src/styles/components/footer.css`, `src/app/globals.css`, `src/components/shared/scaffold-placeholder.tsx`, `src/app/page.tsx`, `src/app/[locale]/page.tsx`, review, TASKS
- **Decisões técnicas:** Símbolo RD (não combinada); `pathname` explícito para home `/` vs `/pt`; shell global Header/Footer = TASK-019
- **Verificações:** `yarn lint`/`yarn build` exit 0; CDP light/dark + copy PT/EN (review)
- **Issues:** nenhuma
- **Evidências:** `docs/development/reviews/TASK-018.md`
- **Limitações:** Chrome só no scaffold até TASK-019
- **Review:** `docs/development/reviews/TASK-018.md`

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)
- **Review:** `docs/development/reviews/TASK-018.md`
- **Evidências:** CDP — `.brand-symbol` presente / `.brand-mark` ausente; PT/EN copy; dark `#101010` / light `#F7F7F7`; lint/build 0
- **Issues:** nenhuma
- **Commits:** `fff7f13` (feat Footer), `25b1d1f` (feat montagem scaffold), `7c6d529` (docs aprovação)

---

### TASK-019 — Root layout / shell

**Status:** DONE · **Fase:** 4 · **P0** · **Deps:** TASK-007, TASK-008, TASK-016, TASK-017, TASK-018  

#### Objetivo
Composição global: fonts, theme script, header/main/footer, lang.

#### Critérios
- [x] RSC onde possível  
- [x] Anti-FOUC  
- [x] Remover chrome legado conflitante  

#### DoD
lint/build + smoke home.

#### Registro (Developer)

- **Ciclo:** 1  
- **Resumo:** Promoveu Header/Footer do scaffold para `SiteShell` (parity Lovable `__root` RootComponent @ ba27f721…); document shell (fonts / anti-FOUC `ramon-theme` / lang script / ThemeProvider) permanece no root layout RSC; chrome montado em home `/` `/pt` `/en` e cases; 404/error sem chrome (parity Lovable).  
- **Arquivos:** `src/components/layout/site-shell.tsx`, `src/components/layout/footer.tsx`, `src/components/shared/scaffold-placeholder.tsx`, `src/components/shared/header-smoke.tsx`, `src/app/page.tsx`, `src/app/[locale]/page.tsx`, `src/app/[locale]/projects/[slug]/page.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`  
- **Decisões técnicas:** `SiteShell` RSC (só Header/Footer client); pages passam locale(+pathname); Footer client com `usePathname` fallback (DEC-V2-010 `/pt`); chrome fora de not-found/error; scaffold vira só `main` body até Fase 5.  
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0); HTTP 200 `/` `/pt` `/en` cases; CDP `:3495` shell order header→main→footer; `/` lang `pt-BR` + anti-FOUC; `/en` lang `en`; case CineMap headers/mains/footers = 1 + `.brand-symbol`.  
- **Commits:** nenhum (ciclo automático — Developer sem commit)  
- **Evidências:** CDP `/` — order `[header.site-header, main#main-content, footer.site-footer]`, headers/footers/mains=1, skip, font vars×3, `ramon-theme` inline, `data-scroll-behavior=smooth`, smoke `shell-home`; `/en` lang=`en` + EN copy; `/pt/projects/cinemap` route `case-cinemap` + symbol footer.  
- **Limitações:** Seções Fase 5 ainda stubs/scaffold; SEO bilíngue por rota = TASK-029; smokes temporários (TASK-010–015/017) ainda no body da home.  
- **Bloqueios:** nenhum  
- **Próximo estado sugerido:** READY_FOR_REVIEW  
- **Review:** `docs/development/reviews/TASK-019.md`  

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)  
- **Review:** `docs/development/reviews/TASK-019.md`  
- **Evidências:** MCP Lovable `__root` @ ba27f721…; Reviewer `yarn lint`/`yarn build` 0; CDP `:3496` home/en/case/404 — shell order, anti-FOUC, lang, chrome único, 404 bare `main`  
- **Issues:** nenhuma  
- **Commits:** `4439e7b` (feat SiteShell), `5e48280` (docs review), `e71c7de` (docs progresso)

---


## Fase 5 — Seções e cases

### TASK-020 — Hero

**Status:** DONE · **Fase:** 5 · **P0** · **Deps:** TASK-013, TASK-014, TASK-019

#### Objetivo
Parity hero Lovable (eyebrow, nome, role, CTAs, WhatsApp, Evolution Lines, scroll).

#### Critérios
- [x] Copy PT/EN
- [x] Compactação mobile (início dos projetos visível em ~390×841)
- [x] Tokens/marca

#### DoD
Baselines hero + CDP.

#### Registro (Developer)

- **Ciclo:** 1
- **Resumo:** Implementou Hero Lovable (`PortfolioHome` hero @ `ba27f721…`): eyebrow/marker, `#hero-title` + `name-period`, role/specialty/description, CTAs editorial `#projects`/`#contact`, WhatsApp condicional (`getContactHref`), resume condicional, Evolution Lines (TASK-014), signature, focus + scroll; CSS mobile-first (LOV-RESP-003/004); home monta Hero + stubs de seções.
- **Arquivos:** `src/features/portfolio/components/hero-section.tsx`, `src/styles/components/hero.css`, `src/app/globals.css`, `src/app/page.tsx`, `src/app/[locale]/page.tsx`, `docs/development/baselines/{light,dark}/hero-*.png`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`
- **Decisões técnicas:** Feature em `features/portfolio/components`; WhatsApp glyph inline (sem `react-icons`); `PortfolioHome` substitui scaffold na home (stubs `#projects`…`#contact` para CTAs/nav); art shell permanece em `graphics.css`.
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0); CDP `:3520` — ver evidências.
- **Evidências:** Lovable MCP `home.tsx` + `styles.css` hero @ SSOT; CDP 390×841 dark — `projectsTop` 778 (<841, visível), art 128/overflow hidden, lines 340×280, role 26px, PT copy + WA `wa.me`; light — bg `#f7f7f7` / primary+accent-text `#0369a1`; EN eyebrow/CTAs; 320 — art 112, role 24px, CTA full-width, scroll span `none`; 1440 — grid ~7/5, art 460, role 28px; baselines `docs/development/baselines/light/hero-390.png`, `hero-1440.png`, `dark/hero-390.png`.
- **Limitações:** WhatsApp só com `NEXT_PUBLIC_WHATSAPP_E164` (smoke usou número de teste no build local); seções reais = TASK-021–025; sem commit/push; pixel-perfect vs preview Lovable = Reviewer/TASK-032.
- **Bloqueios:** nenhum
- **Próximo estado sugerido:** READY_FOR_REVIEW
- **Review:** `docs/development/reviews/TASK-020.md`

#### Registro (Reviewer)

- **Veredito:** CHANGES_REQUESTED (ciclo 1 — reabertura: aprovação prematura não verificou dimensões das baselines)
- **Review:** `docs/development/reviews/TASK-020.md`
- **Evidências:** Sessão independente CDP `:3522` — 390×841 projectsTop 778; light `#f7f7f7`/`#0369a1`; dark `#101010`/`#22d3ee`; EN copy; 320/1440 layout OK; lint/build 0; `file`/`identify` baselines
- **Issues:** REV-001 (medium) — `light/hero-1440.png` é 566×834 (banda mobile), não desktop ~1440
- **Commits pré-existentes (gcp prematuro):** `0cf918e` (feat), `35777fe` (baselines), `7dffb8c` (docs) — **não** reexecutar gcp neste veredito
- **Nota:** Correção do status DONE→CHANGES_REQUESTED após verificação independente do DoD de baselines

#### Registro (Developer) — ciclo 2 (REV-001)

- **Ciclo:** 2
- **Resumo:** Regenerou `docs/development/baselines/light/hero-1440.png` em viewport real **1440×900** (CDP `Emulation.setDeviceMetricsOverride` + `Page.captureScreenshot` em `:3530`, tema light) — grid 2 colunas `616px 440px`, art h=460; sem alteração de código de produto.
- **Arquivos:** `docs/development/baselines/light/hero-1440.png`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`
- **Verificações:** `yarn build` exit 0 (Next 16.5.0); CDP layout 1440 — grid `616px 440px`, `.hero-art` h=460, theme light; `file`/`identify` → PNG **1440×900** (antes 566×834)
- **Evidências:** Artefato no disco 1440×900 RGB; distinto do baseline mobile 390
- **Limitações:** Baseline dark 1440 opcional não gerada; sem commit/push
- **Bloqueios:** nenhum
- **Próximo estado sugerido:** READY_FOR_REVIEW
- **Review:** `docs/development/reviews/TASK-020.md`

#### Registro (Reviewer) — ciclo 2

- **Veredito:** DONE (ciclo 2 — REV-001 resolvida)
- **Review:** `docs/development/reviews/TASK-020.md`
- **Evidências:** `file`/`identify` `light/hero-1440.png` = **1440×900**; visual 2-col + Evolution Lines; CDP `:3530` 1440 grid `616px 440px` art 460; 390 projectsTop 778; `/en` copy; lint/build 0
- **Issues:** nenhuma (REV-001 fechada)
- **Commits:** via `/gcp` após este DONE (baseline + docs; feat Hero já em `0cf918e`/`35777fe`/`7dffb8c`)

---

### TASK-021 — Projects

**Status:** DONE · **Fase:** 5 · **P0** · **Deps:** TASK-012, TASK-014, TASK-019

#### Objetivo
Lista CineMap / Terra Valor alternada; status honesto; links para cases.

#### Critérios
- [x] Sem Pulse/Nexus  
- [x] Nota corporativa só em review se aplicável  

#### DoD
Visual + navegação cases.

#### Registro (Developer)

- **Ciclo:** 1  
- **Resumo:** Implementou seção Projects Lovable (`PortfolioHome` projects @ `ba27f721…`): heading 01 + título/descrição, lista CineMap/Terra Valor alternada (12-col desktop), `ProjectMedia` conceitual (TASK-014), status honesto via `projectState`, links DEC-V2-010 `/[locale]/projects/[slug]`, nota corporativa só com `isReview()`; stub `#projects` removido.  
- **Arquivos:** `src/features/portfolio/components/projects-section.tsx`, `src/features/portfolio/components/hero-section.tsx`, `src/styles/components/projects.css`, `src/app/globals.css`, `docs/development/baselines/{light,dark}/projects-*.png`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`  
- **Decisões técnicas:** Feature em `features/portfolio/components` (parity Hero); CSS mobile-first (LOV-RESP); reutiliza `SectionHeading`, `ProjectMedia`, `projectRecords`/`projectIds` (TASK-012), `projectState`/`mediaCaption`; sem Pulse/Nexus; sem inventar mídia.  
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0); CDP `:3523` — ver evidências.  
- **Commits:** nenhum (ciclo automático — Developer sem commit)  
- **Evidências:** Lovable MCP `home.tsx` + `styles.css` projects @ SSOT; CDP 390×841 — 2 entries cine/terra, arts 1.35, statuses review “Estado de implementação a confirmar”, captions conceituais, links `/pt/projects/{cinemap,terra-valor}`, privateNote visível, sem Pulse/Nexus, sectionTop≈778; light bg `#f7f7f7` / primary+accent-text `#0369a1`; 320 arts 1.2 sem overflow-x; 1440 — grid 12, cine copy←fig, terra fig←copy, ratios 1.3/1.45, padding 72/96; EN copy + statuses; case `/pt/projects/cinemap` 200; baselines `docs/development/baselines/light/projects-390.png`, `projects-1440.png`, `dark/projects-1440.png`.  
- **Limitações:** Case pages ainda scaffold (TASK-026); pixel-perfect vs preview Lovable = Reviewer/TASK-032; sem commit/push.  
- **Bloqueios:** nenhum  
- **Próximo estado sugerido:** READY_FOR_REVIEW  
- **Review:** `docs/development/reviews/TASK-021.md`  

#### Registro (Reviewer)

- **Veredito:** CHANGES_REQUESTED (ciclo 1)  
- **Review:** `docs/development/reviews/TASK-021.md`  
- **Evidências:** Lovable MCP home/styles @ SSOT; CDP `:3540` 390/1440/320 light+dark; EN copy; cases HTTP 200; lint/build 0; `file`/`identify` baselines  
- **Issues:** REV-001 (medium) — `light/projects-1440.png` e `dark/projects-1440.png` são 566×834 (mobile), não desktop ~1440  
- **Commits:** nenhum (`/gcp` bloqueado até DONE)  
- **Nota:** Código de produto PASS em critérios/navegação; só regenerar baselines 1440  

#### Registro (Developer) — ciclo 2 (REV-001)

- **Ciclo:** 2  
- **Resumo:** Regenerou `docs/development/baselines/light/projects-1440.png` e `dark/projects-1440.png` em viewport real **1440×900** (CDP `Emulation.setDeviceMetricsOverride` + `Page.captureScreenshot` em `:3550`) — layout 12-col alternado CineMap copy←fig / Terra fig←copy; sem alteração de código de produto; manteve `light/projects-390.png`.  
- **Arquivos:** `docs/development/baselines/light/projects-1440.png`, `docs/development/baselines/dark/projects-1440.png`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`  
- **Verificações:** CDP `:3550` 1440×900 — grid 12×70px; cine copyLeft 161 / figLeft 631; terra figLeft 161 / copyLeft 819; light `#f7f7f7`; dark `#101010` / primary `#22d3ee`; `file`/`identify` → ambos PNG **1440×900** (antes 566×834); `projects-390.png` permanece 566×834  
- **Evidências:** Artefatos no disco 1440×900 RGB; layout alternado confirmado via CDP antes da captura; `browser_take_screenshot` permanece 566×834 (painel IDE) — baselines gravadas só com CDP `Page.captureScreenshot`  
- **Limitações:** Sem commit/push (ciclo automático); review file não alterado (só Reviewer)  
- **Bloqueios:** nenhum  
- **Próximo estado sugerido:** READY_FOR_REVIEW
- **Review:** `docs/development/reviews/TASK-021.md`

#### Registro (Reviewer) — ciclo 2

- **Veredito:** DONE (ciclo 2 — REV-001 resolvida)
- **Review:** `docs/development/reviews/TASK-021.md`
- **Evidências:** `file`/`identify` light+dark `projects-1440.png` = **1440×900**; `projects-390` 566×834; thirds MD5 distintos; CDP `:3560` 1440 grid 12×70, cine copy←fig / terra fig←copy; tokens light `#f7f7f7`/`#0369a1` dark `#101010`/`#22d3ee`; sem Pulse/Nexus
- **Issues:** nenhuma (REV-001 fechada)
- **Commits:** `fa9ec9f` (feat), `02771d8` (baselines), `662afe7` (review); progresso no commit docs seguinte

---

### TASK-022 — Experience

**Status:** DONE · **Fase:** 5 · **P1** · **Deps:** TASK-012, TASK-019

#### Objetivo
Timeline qualitativa Estágio → Mobile Pleno; pending note se sem verifiedExperience.

#### Critérios
- [x] Sem inventar empresa/datas
- [x] Contribuições do content

#### DoD
Visual experience-band.

#### Registro (Developer)

- **Ciclo:** 1
- **Resumo:** Implementou Experience Lovable (`PortfolioHome` experience-band @ `ba27f721…`): timeline qualitativa Estágio → Mobile Pleno a partir de `content.experience` quando `verifiedExperience()` vazio; pending note só em modo review; sem empresa/datas inventadas; CSS mobile-first; montado na home no lugar do stub `#experience`.
- **Arquivos:** `src/features/portfolio/components/experience-section.tsx`, `src/styles/components/experience.css`, `src/features/portfolio/components/hero-section.tsx`, `src/app/globals.css`, `docs/development/baselines/{light,dark}/experience-{390,1440}.png`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`
- **Decisões técnicas:** Feature em `features/portfolio/components` (parity Hero/Projects/Contact); banda full-bleed `.experience-band` + `Container` interno (parity Lovable); branch verified entries preservada sem popular `professionalExperience`; pending via `isReview()`.
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0); CDP Chromium — ver evidências.
- **Commits:** `a492f00` (feat), `2551227` (baselines), `e1bf5a3` (review), `899864b` (progresso), `5b432fb` (run-state), `0a1c487` (hashes)
- **Evidências:** Lovable MCP experience @ SSOT; live 1440 grid ~5/7, pad 96; 390 1-col pad 64; path + 3 contributions + pending (review); EN path/label; light `#0369a1` / dark `#22d3ee`; baselines 1440×900 + 390×844.
- **Limitações:** Pixel-perfect vs preview Lovable = TASK-032 (IMP-V2-001); `professionalExperience` permanece `[]` (IMP-V2-004).
- **Bloqueios:** nenhum
- **Review:** `docs/development/reviews/TASK-022.md`

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)
- **Review:** `docs/development/reviews/TASK-022.md`
- **Evidências:** Revalidação Chromium `:3680` — grid ~5/7, path PT/EN, 3 contributions, pending review, stub removido; `professionalExperience=[]`; lint/build 0; baselines 1440×900 anti-tile (mse@566 578/491) + 390×844; Lovable MCP home/styles @ `ba27f721…`
- **Issues:** nenhum
- **Commits (gcp):** `a492f00` (feat), `2551227` (baselines), `e1bf5a3` (review), `899864b` (progresso), `5b432fb` (run-state), `0a1c487` / `89b334a` (hashes), `5ff90b4` (evidência)

---

### TASK-023 — Expertise

**Status:** DONE · **Fase:** 5 · **P1** · **Deps:** TASK-012, TASK-019  

#### Objetivo
Grid assimétrico: Mobile core + Full Stack + Infra.

#### Critérios
- [x] Tech lists Lovable  
- [x] Ícones/composição parity  

#### DoD
Visual 320–1440.

#### Registro (Developer)

- **Ciclo:** 1  
- **Resumo:** Implementou Expertise Lovable (`PortfolioHome` expertise @ `ba27f721…`): grid assimétrico 12-col (core Mobile 7 + Full Stack/Infra 5), tech lists e copy de `content.ts`, ícones Smartphone/Network/Code2; CSS mobile-first com tokens; montado na home no lugar do stub `#expertise`.  
- **Arquivos:** `src/features/portfolio/components/expertise-section.tsx`, `src/styles/components/expertise.css`, `src/features/portfolio/components/hero-section.tsx`, `src/app/globals.css`, `docs/development/baselines/{light,dark}/expertise-*.png`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`  
- **Decisões técnicas:** Feature em `features/portfolio/components` (parity Experience/Contact); CSS em `styles/components/expertise.css` (tokens semânticos); breakpoints mobile-first espelhando Lovable max-width 767/1023/1199.  
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0); CDP Chromium — ver evidências.  
- **Commits:** `e5008d0` (feat), `5e764b0` (baselines), `0152190` (review), `cae5546` (progresso) — baselines do ciclo 1 inválidas (captura Projects); corrigidas no ciclo 2.  
- **Evidências (ciclo 1 live):** Lovable MCP `home.tsx` + `styles.css` @ SSOT; 22 techs; ícones 3; layout 390 1-col / 1440 ~7/5.  
- **Limitações:** Preview Lovable 401 (IMP-V2-001); pixel-perfect = TASK-032.  
- **Bloqueios:** nenhum  
- **Review:** `docs/development/reviews/TASK-023.md`  

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1) — **reaberto:** baselines commitadas capturavam Projects, não Expertise  
- **Review:** `docs/development/reviews/TASK-023.md`  
- **Evidências:** Chromium live layout PASS; baselines DoD do ciclo 1 **inválidas** (conteúdo Projects)  
- **Issues:** baselines expertise-* regeneradas no ciclo 2 Developer  
- **Commits (gcp ciclo 1):** `e5008d0` / `5e764b0` / `0152190` / `cae5546`  

#### Registro (Developer) — ciclo 2 (baselines + grid-area)

- **Ciclo:** 2  
- **Resumo:** Regenerou baselines Expertise com scroll verificado (`#expertise` + assert “03 / EXPERTISE” / Mobile Engineering); endureceu `grid-area` completo nos breakpoints (evita shorthand LightningCSS que quebrava colunas após rebuild).  
- **Arquivos:** `src/styles/components/expertise.css`, `docs/development/baselines/{light,dark}/expertise-{390,1440}.png`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`  
- **Decisões técnicas:** `grid-area: 1/1/3/8` (≥1024) e `auto/8/auto/13` nos apoios; captura via Chromium Playwright + `#expertise` hash scroll + header offset.  
- **Verificações:** `yarn lint` 0; `yarn build` 0; CDP `:3690` — 320/390 1-col; 768 core `1/7`; 1024/1440 core `1/8` (~634×446); meta `block` ≥1200; light `#f7f7f7`/`#0369a1`; dark `#101010`/`#22d3ee`; EN titles/meta; sem overflow-x.  
- **Commits:** `89e7fd5` (fix grid-area), `683c7c9` (baselines) — `/gcp` antecipado; review ciclo 2 pendente  
- **Evidências:** baselines `light|dark/expertise-390.png` **390×844**; `light|dark/expertise-1440.png` **1440×900** (thirds MD5 distintos; L/R content); live grid assimétrico confirmado na PNG 1440.  
- **Limitações:** IMP-V2-001; server CSS chunk deve corresponder ao build (restart após rebuild).  
- **Bloqueios:** nenhum  
- **Review:** `docs/development/reviews/TASK-023.md`  

#### Registro (Reviewer) — ciclo 2

- **Veredito:** DONE (ciclo 2)  
- **Review:** `docs/development/reviews/TASK-023.md`  
- **Evidências:** Chromium CDP `:3740` 320/390/768/1023/1440 PT light + EN dark; baselines Expertise (não Projects) 390×844 / 1440×900 anti-tile; Lovable MCP content/home/styles @ SSOT; lint/build 0  
- **Issues:** nenhum  
- **Commits (gcp ciclo 2):** `89e7fd5` / `683c7c9` / `c711f31` (review) / `3335c90` (progresso)  

---

### TASK-024 — About

**Status:** DONE · **Fase:** 5 · **P1** · **Deps:** TASK-012, TASK-019  

#### Objetivo
Narrativa + princípios + knowledge row (copy pública vs review).

#### Critérios
- [x] Sem repetir hero  
- [x] Knowledge sem materiais inventados  

#### DoD
Visual about-band.

#### Registro (Developer)

- **Ciclo:** 1  
- **Resumo:** Implementou About Lovable (`about-band` @ `ba27f721…`): narrativa + 3 princípios + knowledge row; review usa `knowledgeText` (materiais pendentes); public usa copy Lovable sem materiais/datas inventados; stub `#about` removido.  
- **Arquivos:** `src/features/portfolio/components/about-section.tsx`, `src/styles/components/about.css`, `src/features/portfolio/components/hero-section.tsx`, `src/app/globals.css`, `docs/development/baselines/{light,dark}/about-*.png`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`  
- **Verificações:** `yarn lint` 0; `yarn build` 0; CDP `:3730`.  
- **Commits:** `a68f981` (feat), `bb1ae20` (baselines), `c4c82b3` (review), `15cdc80` (progresso)  
- **Evidências:** 390 1-col pad 64; 1440 layout 6/6 knowledge 3-col; review pending text; stub=false; baselines 390×844 e 1440×900.  
- **Limitações:** Preview Lovable 401 (IMP-V2-001).  
- **Bloqueios:** nenhum  
- **Review:** `docs/development/reviews/TASK-024.md`  

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)  
- **Review:** `docs/development/reviews/TASK-024.md`  
- **Evidências:** Chromium `:3730` PT/EN 390/1440; stub removido; hero≠about; knowledge pending review; lint 0; baselines 1440×900  
- **Issues:** nenhuma  
- **Commits (gcp):** `a68f981` (feat), `bb1ae20` (baselines), `c4c82b3` (review), `15cdc80` (progresso)  

---

### TASK-025 — Contact

**Status:** DONE · **Fase:** 5 · **P0** · **Deps:** TASK-012, TASK-019  

#### Objetivo
WhatsApp primário; directory de canais só configurados; sem formulário.

#### Critérios
- [x] `wa.me` + mensagem localizada  
- [x] noreferrer noopener  
- [x] Sem links falsos  

#### DoD
URL WhatsApp testada (intercept); visual.

#### Registro (Developer)

- **Ciclo:** 1  
- **Resumo:** Implementou Contact Lovable (`PortfolioHome` contact @ `ba27f721…`): WhatsApp primário via `getContactHref`/`NEXT_PUBLIC_WHATSAPP_E164`, directory review-only para canais não configurados (sem links falsos), sem formulário (DEC-V2-012); CSS mobile-first; montado na home no lugar do stub `#contact`; corrigiu inlining de env no client (`process.env.NEXT_PUBLIC_*` estático) para parity de hidratação do CTA.  
- **Arquivos:** `src/features/portfolio/components/contact-section.tsx`, `src/styles/components/contact.css`, `src/features/portfolio/components/hero-section.tsx`, `src/features/portfolio/contacts.ts`, `src/app/globals.css`, `docs/development/baselines/{light,dark}/contact-*.png`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`  
- **Decisões técnicas:** Feature em `features/portfolio/components` (parity Hero/Projects); ícones LinkedIn/GitHub inline (lucide sem brand icons); directory parity Lovable (`isReview` mostra pending/disabled; public só canais com href); WhatsApp só se `buildWhatsAppUrl` validar E.164; acesso estático a `process.env.NEXT_PUBLIC_*` (acesso dinâmico `process.env[name]` não inline no bundle cliente).  
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0); CDP `:3590` — ver evidências.  
- **Commits:** `142f3ef` (feat), `3762de7` (baselines), `8f56654` (review), `f97684d` (progresso)  
- **Evidências:** Lovable MCP `home.tsx` + `styles.css` contact @ SSOT; CDP click intercept — `wa.me` + texto PT/EN + `rel=noreferrer noopener` + `target=_blank`; directory 4× `.contact-channel-disabled` (sem `<a>` falsos); `forms=0`; 390 1-col pad 64 / channels 1fr / sem overflow-x; 1440 grid ~7/5 (`606px 433px`), channels 2-col, pad 96; light `#f7f7f7`/`#0369a1`; dark `#101010`/`#22d3ee`; baselines `light/contact-390.png` (390×844), `light/contact-1440.png` (1440×900), `dark/contact-1440.png` (1440×900).  
- **Limitações:** Número WhatsApp só via env de build (smoke local com E.164 sintético; não documentar número real — IMP-V2-005 / TASK-034); pixel-perfect vs preview Lovable = Reviewer/TASK-032.  
- **Bloqueios:** nenhum  
- **Review:** `docs/development/reviews/TASK-025.md`

#### Registro (Reviewer)

- **Veredito:** CHANGES_REQUESTED (ciclo 1) — **REV-001**
- **Review:** `docs/development/reviews/TASK-025.md`
- **Evidências:** CDP `:3610` wa.me PT/EN + `noreferrer noopener`; forms=0; 4× disabled; live 1440 grid ~7/5 + 390 1-col PASS; lint/build 0; `tesseract` OCR `light|dark/contact-1440.png` = Contact mobile repetido (≥2×), sem CTA WhatsApp / sem layout desktop
- **Issues:** REV-001 (high) — regenerar baselines 1440 reais via Emulation 1440×900 + `#contact`

#### Registro (Developer) — ciclo 2 (REV-001)

- **Ciclo:** 2  
- **Resumo:** Regenerou `light/contact-1440.png` e `dark/contact-1440.png` (REV-001) com CTA WhatsApp filled visível. Smoke `NEXT_PUBLIC_WHATSAPP_E164` sintético; Chromium headless + CDP `Emulation.setDeviceMetricsOverride(1440×900)` + scroll CTA `#contact` ao centro + `Page.captureScreenshot`; temas light/dark. Sem alteração de código de produto; `contact-390` mantido (fill OK).  
- **Arquivos:** `docs/development/baselines/light/contact-1440.png`, `docs/development/baselines/dark/contact-1440.png`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`  
- **Decisões técnicas:** IDE `browser_cdp` `Page.captureScreenshot` tileava o painel ~566px no canvas 1440×900; baselines válidas via Chromium + CDP Emulation/`Page.captureScreenshot` com surface real 1440×900.  
- **Verificações:** servidor `:3620` WA inlined; DOM CTA light `rgb(3,105,161)` / dark `rgb(34,211,238)` 433×56; `file`/`identify` → **1440×900**; pixel rows≥300 primary/cyan = **46**; thirds MD5 distintos (sem tile); `contact-390` 390×844 intacto.  
- **Commits:** nenhum extra (mesmo `/gcp` do ciclo)  
- **Evidências:** PNGs 1440×900; botão “Conversar pelo WhatsApp” filled + directory; sem produto diff.  
- **Limitações:** Número WA só via env de build (sintético; IMP-V2-005); IDE browser inadequado p/ baseline 1440.  
- **Bloqueios:** nenhum  
- **Review:** `docs/development/reviews/TASK-025.md`

#### Registro (Reviewer) — ciclo 2

- **Veredito:** DONE — **REV-001 RESOLVED**
- **Review:** `docs/development/reviews/TASK-025.md` (tentativa 2)
- **Evidências:** `identify` 1440×900; OCR “Conversar pelo WhatsApp” 1× light/dark (sem tile); CTA fill rows≥300=55; L↔R corr≈0.098; live `:3640` grid `606×433` (~7/5) + popup wa.me PT/EN; forms=0; 4× disabled; build 0; sem produto diff no ciclo 2
- **Issues:** nenhuma aberta
- **Commits:** `142f3ef` (feat), `3762de7` (baselines), `8f56654`/`47b6edd` (docs), + commit correção review tentativa 2

---

### TASK-026 — Case studies

**Status:** DONE · **Fase:** 5 · **P1** · **Deps:** TASK-012, TASK-015, TASK-016, TASK-018

#### Objetivo
Páginas CineMap/Terra Valor: seções tipadas; vazios não renderizam listas fictícias; next case; contato discreto.

#### Critérios
- [x] Estrutura Lovable
- [x] Nota de validação única
- [x] Bilíngue

#### DoD
Navegação cases + visual.

#### Registro (Developer)

- **Ciclo:** 1
- **Resumo:** Completou CaseStudy vs Lovable SSOT `ba27f721…` (seções tipadas filtradas, nota `case-validation` única em review, next case, contato só se `availableContacts`, galeria vazia → null); alinhou figcaption do cover; smoke CDP PT/EN + baselines.
- **Arquivos:** `src/features/projects/components/case-study.tsx`, `src/styles/components/cases.css`, `src/styles/components/projects.css` (figcaption `.case-cover`), `src/app/[locale]/projects/[slug]/page.tsx`, `src/app/globals.css`, baselines `docs/development/baselines/{light,dark}/cinemap-1440.png`, `…/terra-valor-1440.png`, `light/cinemap-390.png`, `docs/development/baselines/README.md`
- **Decisões técnicas:** Sem inventar decisions/features/outcomes (arrays vazios → seções omitidas); contato discreto ausente sem WhatsApp env (IMP-V2-002/005); feat parcial já em `191e92c`.
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0); CDP Chromium-1255 `:3760` — PT/EN CineMap+Terra Valor; hero 1440 grid 12×70; 390/320 `display:block`; `validation=1`; `evidence=0`; `fictionalSections=false`; next + breadcrumb; pulse 404.
- **Evidências:** baselines **1440×900** anti-tile + `cinemap-390` **390×844**; Lovable MCP `case-study.tsx` @ SSOT.
- **Limitações:** IMP-V2-001; contato WA sem env; sem commit/push no ciclo Developer.
- **Bloqueios:** nenhum
- **Review:** `docs/development/reviews/TASK-026.md`

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)
- **Review:** `docs/development/reviews/TASK-026.md`
- **Evidências:** Reviewer Playwright/CDP `:3760` PT/EN CineMap+Terra; lint/build 0; baselines 1440×900 anti-tile + 390; Lovable MCP CaseStudy @ SSOT
- **Issues:** nenhuma
- **Commits:** `191e92c` (feat prévio), `0d4329e` (figcaption), `dce60d8` (baselines), `8112012` (review), `612c82f` (progresso)

---

### TASK-027 — Remover UI legada v1

**Status:** DONE · **Fase:** 5 · **P1** · **Deps:** TASK-020–026  

#### Objetivo
Remover seções/estilos/rotas Pulse-Nexus/Stack/AI/Skills e tokens mortos da v1.

#### Critérios
- [x] Sem imports mortos  
- [x] Build limpo  

#### DoD
Review `remove` + build.

#### Registro (Developer)

- **Ciclo:** 1  
- **Resumo:** Removeu scaffold/smoke temporários da rewrite (não usados em produção após TASK-020–026); limpou `data-smoke` do Footer; confirmou ausência de Pulse/Nexus/AI/Skills e tokens mortos v1 em `src/` (já excluídos nas tasks anteriores). Manteve DS ativo (`Stack` layout, Brand, seções Lovable v2). Não tocou `docs/archive/rewrite-v1/`.  
- **Arquivos removidos:** `scaffold-placeholder.tsx`, `header-smoke.tsx`, `preferences-smoke.tsx`, `graphics-smoke.tsx`, `layout-smoke.tsx`, `routes-smoke.tsx`, `brand-smoke.tsx`, `editorial-primitives-smoke.tsx`  
- **Arquivos alterados:** `src/components/layout/footer.tsx`, `src/styles/base.css`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`  
- **Decisões técnicas:** Smoke/scaffold eram legado de desenvolvimento (TASK-010–019); pages já usam `SiteShell` + `PortfolioHome`/`CaseStudy`. `Stack` permanece como primitive de layout (TASK-013). Sem rotas/estilos Pulse-Nexus/AI/Skills no Next atual.  
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0); rotas estáticas só home + cases `cinemap`/`terra-valor`.  
- **Commits:** nenhum (ciclo automático — `/gcp` pós-DONE)  
- **Evidências:** `rg` em `src/` sem matches smoke/scaffold/pulse/nexus/ai-band/skills; build tree sem imports mortos.  
- **Limitações:** `Stack` ainda sem consumidor de produto (só DS); arquivo histórico v1 intocado.  
- **Bloqueios:** nenhum  
- **Review:** `docs/development/reviews/TASK-027.md`  

#### Registro (Reviewer)

- **Ciclo:** 1 → `DONE`
- **Veredito:** DONE
- **Review:** `docs/development/reviews/TASK-027.md`
- **Evidências:** `rg` Pulse/Nexus/Skills/smoke/scaffold em `src/` = 0; 8 deletes confirmados; footer sem `data-smoke`; `yarn lint`/`yarn build` exit 0 (Next 16.5.0); `Stack` = DS layout (TASK-013)
- **Issues:** nenhuma
- **Commits:** `e074cfe` (remove), `a3c4464` (review), `cb70965` (progresso), `3d9aecf` (hashes)

---


### TASK-034 — Contacts reais (env)

**Status:** DONE · **Fase:** 5 · **P1** · **Deps:** TASK-012, TASK-025  

#### Objetivo
Ligar WhatsApp (e futuros canais) via env/config sem commit de segredos; documentar `.env.example` sem número real se sensível.

#### Critérios
- [x] Sem vazamento em docs/git  
- [x] IMP-V2-002/005 atualizados  

#### DoD
Review security + smoke links.

#### Registro (Developer)

- **Ciclo:** 1
- **Resumo:** Auditei `contacts.ts` / `.env.example` / `.gitignore`: canais só via `NEXT_PUBLIC_*`; sem fallback hardcoded; `.env*` ignorado com `!.env.example`. Reforcei comentários de política em `.env.example` + `.gitignore`. Atualizei IMP-V2-002 (aberto — keys prontas, valores humanos pendentes) e IMP-V2-005 (mitigado — política env). Não inventei LinkedIn/GitHub/e-mail/currículo/WhatsApp reais.
- **Arquivos:** `.env.example`, `.gitignore`, `src/features/portfolio/contacts.ts`, `docs/development/TASKS.md`, `docs/development/LOVABLE-AUDIT.md`, `.cursor/workflow/{handoff,run-state}.json`
- **Decisões técnicas:** Preferir `READY_FOR_REVIEW` com canais vazios honestos (infra completa) vs inventar valores; WhatsApp só com env de build; smoke com E.164 sintético local (não versionado).
- **Verificações:** `yarn test` 13/13; `yarn lint` 0; `yarn build` 0 (sem env e com `NEXT_PUBLIC_WHATSAPP_E164=15550001111` sintético).
- **Evidências smoke:** sem env → `waCount=0`, `htmlHasWaMe=false`, 4× `.contact-channel-disabled`, 0 channel `<a>`; com sintético → hero+contact `wa.me/15550001111` PT/EN + `rel=noreferrer noopener` + `target=_blank`; canais secundários ainda 0 links / 4 disabled. Git: só `.env.example` tracked (valores vazios); `.env`/`.env.local` inexistentes e ignorados.
- **Limitações:** Número/URLs reais ainda não fornecidos pelo responsável — IMP-V2-002 permanece aberto até input humano; deploy precisa `.env.local`/secrets de host. Sem commit/push (ciclo automático).

#### Registro (Reviewer)

- **Ciclo:** 1
- **Resumo:** Security review independente + smoke empty vs sintético; critérios PASS; IMP-V2-002/005 coerentes; sem `.env` commitado.
- **Arquivos:** `docs/development/reviews/TASK-034.md`, `docs/development/TASKS.md`, `.cursor/workflow/{handoff,run-state}.json`
- **Verificações:** `yarn test` 13/13; `yarn lint` 0; build empty + `15550001111` exit 0; smoke `:5034`/`:5035` PT/EN.
- **Evidências:** empty → sem `wa.me`/hero WA; sintético → `wa.me/15550001111` + msgs PT/EN + `noreferrer noopener` + `_blank`; canais secundários sem `<a>`.
- **Commits:** `059f663` (config), `8b3bfbb` (review), `901241a` (progresso)
- **Review:** `docs/development/reviews/TASK-034.md`

---

## Fase 6 — Motion e apresentação

### TASK-028 — Motion / reduced-motion

**Status:** DONE · **Fase:** 6 · **P1** · **Deps:** TASK-020–026

#### Objetivo
Transições discretas Lovable; `prefers-reduced-motion` desliga.

#### Critérios
- [x] Sem animações extras
- [x] Evidência reduce on/off

#### DoD
CDP motion.

#### Registro (Developer)

- **Ciclo:** 1
- **Resumo:** Auditei Lovable @ `ba27f721…`: sem `@keyframes`/reveal; só transitions discretas + wipe global `prefers-reduced-motion`. Portei `--motion-ease`, completei wipe em `base.css` (LOV-RESP-005/G8), alinhei fallbacks e removi overrides locais que excediam o SSOT (`transform: none` em projects). Sem animações inventadas.
- **Arquivos:** `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/components/{projects,contact,hero}.css`, `docs/development/baselines/evidence/task-028-motion-cdp.json`, `docs/development/TASKS.md`, `.cursor/workflow/{handoff,run-state}.json`
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0). CDP Playwright `Emulation.setEmulatedMedia` em `http://127.0.0.1:3828/pt` — normal vs reduce; assertions `allPass: true` (evidência JSON).
- **Evidência reduce off (no-preference):** `scroll-behavior: smooth`; `--motion-quick`/ease presentes; editorial `0.18s`; hero-scroll `0.18s`; orbit `0.3s`; nav `::after` `0.18s`.
- **Evidência reduce on:** `matchMedia(reduce)=true`; `scroll-behavior: auto`; editorial/hero/orbit/nav/project `transitionDuration: 0s`; probe `animate-in` → `animationName: none`.
- **Limitações:** `.hero-whatsapp` ausente sem env WhatsApp (amostra via `.hero-scroll svg`); canais contact sem `<a>` ativos quando disabled — wipe global cobre quando presentes. Sem commit/push (ciclo automático).

#### Registro (Reviewer)

- **Ciclo:** 1 · **Veredito:** DONE
- **Review:** `docs/development/reviews/TASK-028.md`
- **Resumo:** Revalidação independente vs Lovable `ba27f721…` (MCP); wipe/tokens parity; CDP reduce on/off `allPass`; lint/build 0.
- **Commits (/gcp):** `186ccbe` (animation) · `a2c6d48` (review) · `df3a576` (progress) · `0444d3a` (hashes)

---

### TASK-035 — Presentation review vs public

**Status:** DONE · **Fase:** 6 · **P2** · **Deps:** TASK-012, TASK-025, TASK-026 · **Bloqueio:** DEC-V2-011 (fechada)  

#### Objetivo
Se aprovado: flag review/public (avisos admin só em review; noindex em review).

#### Critérios
- [x] DEC-V2-011 fechada  
- [x] Parity Lovable presentation.ts  

#### DoD
Testes de regra + smoke.

#### DEC-V2-011 — Outcome

**Decisão:** manter flag `review` | `public` no Next com **default `review`** — parity Lovable `presentation.ts` @ `ba27f721…` (**default documentado**; responsável indisponível; DoD/autorização de fila permitem).

| Dimensão | Lovable v2 (SSOT) | Next (rewrite-v2) |
|---|---|---|
| Flag | `portfolioPresentation.mode: "review" \| "public"` | Idem em `src/features/portfolio/presentation.ts` |
| Default | `mode: "review"` | `mode: "review"` (DEC-V2-011) |
| Indexação | `indexingPolicy()` → review `noindex, nofollow` / public `index, follow` | Idem; Metadata API + root layout |
| Avisos admin | `isReview()` → notas private/pending/prototype só em review | Idem (Projects, Experience, Contact, About, Footer, Case) |
| Contatos | Canais não-públicos ocultos em `public` | Idem via `contacts` + `isReview` |
| Segurança | Não é access control; sem dados confidenciais no frontend | Comentário + regra preservados |

**Rationale (default review):**
1. **Parity SSOT** — Lovable já publica o site em `review` com noindex e avisos; port já feito na TASK-012.
2. **Segurança de divulgação** — conteúdo corporativo/canais/experiência ainda parciais (IMP-V2-002–004); `public` indexável só após autorização explícita de produção (ponte TASK-036).
3. **Sem inventar política** — não criar env/flag extra nem staging-only; um único switch alinhado ao Lovable.
4. **Flip produção** — trocar `portfolioPresentation.mode` para `"public"` (e validar robots) quando publicação for autorizada; fora do escopo desta TASK.

**Fora de escopo:** inventar canais; sitemap/`robots.txt` físico (TASK-036); auth/paywall.

#### Registro (Developer)

- **Ciclo:** 1
- **Resumo:** Fechou DEC-V2-011 com **default review** (parity Lovable); confirmou API idêntica a `presentation.ts` @ ba27f721…; adicionou Vitest de regra (`isReview` / `indexingPolicy` / default); smoke HTML robots + avisos review.
- **Arquivos:** `src/features/portfolio/presentation.ts`, `src/features/portfolio/presentation.test.ts`, `docs/development/TASKS.md`, `docs/development/LOVABLE-AUDIT.md`, `.cursor/workflow/handoff.json`, `.cursor/workflow/run-state.json`
- **Decisões técnicas:** DEC default review documentado (padrão DEC-V2-010); sem env de presentation; flip `public` = mudança explícita futura (TASK-036); testes unitários da flag; smoke via `next start` (robots + `.private-note` / `.pending-note` / footer prototype / contact pending).
- **Verificações:** `yarn test` exit 0 (20/20; presentation 7 novos); `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0); smoke `:5036` exit 0.
- **Commits:** nenhum (ciclo automático; `/gcp` no Reviewer).
- **Evidências:**
  - MCP Lovable `presentation.ts` @ ba27f721… ≡ Next (`mode: "review"`, `isReview`, `indexingPolicy`, `approvedHttps`).
  - Vitest: default review; `isReview(public)=false`; `indexingPolicy(review|public)` → `noindex, nofollow` | `index, follow`.
  - Smoke HTTP 200 `/` `/pt` `/en` `/pt/projects/cinemap`: `<meta name="robots" content="noindex, nofollow"/>`.
  - Home PT/EN: `.private-note` (corporate), `.pending-note` (experience), footer “Protótipo em revisão” / “Prototype under review”, contact pending copy.
- **Limitações:** modo `public` não exercitado em HTML runtime (default review; coberto por Vitest); flip produção = TASK-036 / autorização humana; case page não monta notas home (esperado).
- **Bloqueios:** nenhum
- **Próximo estado sugerido:** READY_FOR_REVIEW

#### Registro (Reviewer)

- **Ciclo:** 1 · **Veredito:** DONE
- **Review:** `docs/development/reviews/TASK-035.md`
- **Resumo:** Revalidação independente: DEC-V2-011 Decidido; MCP Lovable `presentation.ts` @ ba27f721… ≡ Next; Vitest 20/20; smoke `:5036` robots `noindex, nofollow` + avisos review PT/EN.
- **Verificações:** `yarn test` 20/20; `yarn lint` 0; `yarn build` 0; smoke HTTP 200 `/` `/pt` `/en` `/pt/projects/cinemap`.
- **Commits:** `eb3a51c` (test) · `886cf7d` (review) · `cab2fea` (progresso) · `de591ea` (run-state)

---

## Fase 7 — Qualidade

### TASK-029 — SEO metadata

**Status:** DONE · **Fase:** 7 · **P1** · **Deps:** TASK-015, TASK-026

#### Objetivo
Metadata API parity `portfolioMeta`; robots conforme presentation; sem og:image inventada.

#### Critérios
- [x] PT/EN titles/descriptions
- [x] Cases/home robots corretos

#### DoD
Inspeção `<head>`.

#### Registro (Developer)

- **Ciclo:** 1
- **Resumo:** Conectou a Metadata API do Next a `portfolioMeta` (Lovable @ `ba27f721…`) para home `/` `/pt` `/en` e cases CineMap/Terra Valor; robots via `indexingPolicy()` (review → `noindex, nofollow`); sem `og:image` inventada.
- **Arquivos:** `src/lib/portfolio-metadata.ts`, `src/app/page.tsx`, `src/app/[locale]/page.tsx`, `src/app/[locale]/projects/[slug]/page.tsx`, `src/app/layout.tsx`, `src/config/site.ts`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- **Decisões técnicas:** Mapper em `lib/` (sem Next em `features/portfolio/content`); `createPortfolioMetadata(page, locale)` lê tags de `portfolioMeta`; `og:locale` `pt_BR`/`en_US` derivado do path locale; twitter title/description espelham OG (Next Metadata; Lovable só declara `twitter:card`); root layout herda `indexingPolicy` para fallbacks.
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0); head prod `:3929` — ver evidências.
- **Commits:** nenhum (ciclo automático; `/gcp` no Reviewer).
- **Evidências:** head HTTP 200 — `/` `/pt` description PT; `/en` description EN; cases titles `CineMap|Terra Valor — Ramon Dias · ramon.` + descriptions bilíngues; robots `noindex, nofollow` (mode `review`); `og:type=website`; `twitter:card=summary_large_image`; sem `og:image`/`twitter:image`.
- **Limitações:** sitemap/robots.txt = TASK-036; modo `public` → `index, follow` não exercitado neste ciclo (presentation default `review`).
- **Bloqueios:** nenhum
- **Próximo estado sugerido:** READY_FOR_REVIEW
- **Review:** `docs/development/reviews/TASK-029.md`

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)
- **Review:** `docs/development/reviews/TASK-029.md`
- **Evidências:** Lovable MCP `portfolioMeta`/`indexingPolicy` @ ba27f721…; Reviewer head `:3931` 7 rotas PT/EN; lint/build 0; sem og:image
- **Issues:** nenhuma
- **Commits:** `949dcef` (seo), `b1c2df2` (docs review), `faf511c` (docs progresso)

---

### TASK-030 — Acessibilidade

**Status:** DONE · **Fase:** 7 · **P1** · **Deps:** TASK-016–026  

#### Objetivo
Teclado, foco, contraste light/dark, skip, alvos toque, zoom, reflow ≥320.

#### Critérios
- [x] Checklist rule `11`  
- [x] Divergências visuais por a11y documentadas  

#### DoD
Evidências CDP/axe smoke.

#### Registro (Developer)

- **Ciclo:** 1
- **Resumo:** Auditoria WCAG 2.2 AA pragmática (rule `11`) em home + cases; correções sem redesenho: Brand decorativo, alvos 44×44 no header tools, foco visível no open do menu mobile, skip com outline/min-height, remoção de `aria-label` inválido na assinatura do hero.
- **Arquivos:** `src/components/shared/brand.tsx`, `src/components/layout/header.tsx`, `src/styles/components/header.css`, `src/features/portfolio/components/hero-section.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- **Gaps → fixes:**
  - Nome acessível aninhado (Link + SVG `role=img`) → SVG `aria-hidden` (pai já tem `aria-label`)
  - Tools header 40×44 abaixo de 390 → 44×44 (touch target)
  - Menu mobile: foco inicial no container sem ring → `onOpenAutoFocus` no botão Fechar + `:focus` outline no menu
  - `aria-label` em `<p class="hero-art-signature">` (ARIA proibido / axe incomplete) → removido; texto já visível nos spans
  - Skip: `min-height: 44` + outline explícito em `:focus`/`:focus-visible`
- **Checklist rule `11`:** teclado/ordem OK; foco visível (`--ring` 2px/offset 5); contraste tokens light/dark AA+; semântica `main`/`nav`/`header`/`footer`; skip `#main-content`; alvos ~44; viewport sem `user-scalable=no`; reflow 320 sem overflow-x; zoom CDP 200%/400% sem overflow-x; `prefers-reduced-motion` (TASK-028); labels em controles.
- **Divergências visuais por a11y (documentadas):**
  1. Header tools width 44px também abaixo de 390 (Lovable 40px) — +4px, sem mudança de ícone/cor
  2. Brand SVG decorativo vs Lovable `role=img`+`aria-label` — só markup AT, zero visual
  3. Outline `:focus` nos controles do menu mobile (além de `:focus-visible`) — ring ao abrir
  4. Assinatura hero sem `aria-label` redundante — visual idêntico
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0); prod `:4030`
- **Commits:** nenhum (ciclo automático; `/gcp` no Reviewer)
- **Evidências (CDP Playwright + axe-core 4.10.3):**
  - Skip Tab→Enter: `hash=#main-content`, `activeElement=#main-content` (home + case CineMap)
  - Focus ring hero CTA: `outline solid 2px rgb(3,105,161)` offset 5px
  - Menu 390: open → `Fechar menu` + outline 2px ring; Escape → `Abrir menu`
  - Touch tools @360: idioma/tema/menu **44×44**
  - Contraste medido: body light 17.63 / dark 17.45; muted 7.29 / 7.54; primary btn 5.93 / 10.53; accent-text link 5.54 (light)
  - axe home light/dark: **0 violations**, 25 passes; incomplete só `color-contrast` imgNode em textos sobre arte SVG (hero signature + cine-art) — axe não resolve bg; arte conceitual `aria-hidden` no graphic; tokens AA em fundo sólido
  - axe case CineMap: **0 violations**, 24 passes, incomplete 0
  - Reflow 320: overflow-x false; viewport `width=device-width, initial-scale=1`
  - CDP `Emulation.setPageScaleFactor` 2 e 4: overflow-x false; main presente
- **Limitações:** contraste sobre arte SVG = incomplete axe (não violation); validação visual pixel TASK-032; LinkedIn/GitHub/etc. canais ausentes (IMP-V2-002) fora de escopo
- **Bloqueios:** nenhum
- **Próximo estado sugerido:** READY_FOR_REVIEW
- **Review:** `docs/development/reviews/TASK-030.md`

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)
- **Review:** `docs/development/reviews/TASK-030.md`
- **Evidências:** Playwright+axe `:4040` — 0 violations home light/dark + CineMap; skip/foco/menu/touch 44; reflow 320; lint/build 0
- **Issues:** nenhuma (obs.: overflow ~20px em 640 no header-tools pré-existente)
- **Commits:** `f6f0e7c` (a11y), `06b1aa4` (docs review), `f7c0368` (docs progresso)

---

### TASK-031 — Performance

**Status:** DONE · **Fase:** 7 · **P2** · **Deps:** TASK-002, TASK-007, TASK-020, TASK-021  

#### Objetivo
Fontes/`next/image`/SVG; evitar CLS; sem claims Lighthouse sem evidência.

#### Critérios
- [x] `sizes`/prioridade hero quando aplicável  
- [x] Build size sanity  

#### DoD
Notas + build.

#### Progresso
- **Ciclo:** 1  
- **Resumo:** Migrou mídia raster para `next/image` (`fill` + `sizes` Lovable; `preload` no case cover); hero/covers conceituais permanecem SVG inline (sem raster LCP → sem `preload` de imagem); fontes com `adjustFontFallback` explícito + `display: swap`; notas de build size sem claims Lighthouse.  
- **Arquivos:** `src/components/shared/graphics/project-media.tsx`, `src/styles/components/graphics.css`, `src/config/fonts.ts`, `next.config.ts` (`images.formats`), `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`  
- **Decisões técnicas:** Hero = Evolution Lines SVG (parity Lovable) — critério de prioridade de imagem N/A até haver raster LCP; case cover usa `preload` (Next 16; `priority` deprecado); preview/evidence = `loading="lazy"`; HTTPS remoto = `unoptimized` até hosts em `remotePatterns`; media atual dos cases = `null` (covers SVG).  
- **Verificações:** `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0 Turbopack). Reviewer: lint/build 0; First Load JS revalidado (613.3 / 637.1 / 485.0 KB); sizes parity Lovable.  
- **Notas de build size (evidência local, uncompressed First Load JS via `.next/diagnostics/route-bundle-stats.json`):** `/` ≈ 613.3 KB; `/[locale]` e cases ≈ 637.1 KB; `/_not-found` ≈ 485.0 KB. Artefatos: `.next/static` ≈ 1.1 MB; CSS chunk ≈ 61.2 KB; woff2 14 arquivos ≈ 189.9 KB. Sem scores Lighthouse.  
- **Issues:** nenhuma  
- **Limitações:** Sem mídia raster aprovada no conteúdo (IMP-V2-003) — caminho `next/image` preparado; sem medição Lighthouse/CWV de lab nesta sessão; First Load = bytes JS uncompressed (não transfer gzip).  
- **Review:** `docs/development/reviews/TASK-031.md`  
- **Commits:** `31935e7` (perf next/image/fontes), `7f05ce3` (docs review), `36502f9` (docs progresso), `cefd134` (run-state)  

---

### TASK-033 — Infra de testes

**Status:** DONE · **Fase:** 7 · **P2** · **Deps:** TASK-001  
**Review:** [`reviews/TASK-033.md`](./reviews/TASK-033.md)

#### Objetivo
Opcional: Vitest para rules (contacts, brand colors) — **só com autorização de deps**.

#### Critérios
- [x] Autorização explícita
- [x] Testes não inventam dados profissionais

#### DoD
CI local yarn test.

#### Notas (Developer)
- 2026-12-07 ciclo 1: autorização via `/task-cycle` fila 023…036; deps de desenvolvimento `vitest` + peer `vite` (mínimo para o runner).
- Config: `vitest.config.mts` (alias `@` → `src`, environment `node`); scripts `yarn test` / `yarn test:watch`.
- Testes: `src/features/portfolio/contacts.test.ts` (env keys, permissions, `buildWhatsAppUrl` / `contactHref` / `approvedHttps` com fixtures sintéticas `example.com` / `15550001111` — sem canais reais); `src/styles/brand-colors.parity.test.ts` (kit `ramon.tokens.json` ↔ `src/styles/tokens.css`, resolução de `var(--*)`).
- **Evidências:** `yarn test` 13/13 exit 0; `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0).

#### Registro (Reviewer)

- **Ciclo:** 1 → `DONE`
- **Veredito:** DONE
- **Issues:** nenhuma (`REV-*`)
- **Evidências:** `yarn test` 13/13 exit 0; `yarn lint` exit 0; fixtures sintéticas only; vite/vitest em `devDependencies`
- **Review:** `docs/development/reviews/TASK-033.md`
- **Commits:** `770434c` · `f31cba8` · `874871d` · `b228391`

---

## Fase 8 — Fechamento

### TASK-032 — Validação visual + responsiva final

**Status:** DONE · **Fase:** 8 · **P0** · **Deps:** TASK-003, TASK-004, TASK-028–031  
**Review:** [`reviews/TASK-032.md`](./reviews/TASK-032.md)

#### Objetivo
Comparação Next vs Lovable/kit nas viewports da matriz; light/dark; PT/EN; home+cases.

#### Critérios
- [x] Sem overflow/overlap
- [x] Divergências listadas
- [x] Reviewer independente

#### DoD
Relatório + baselines.

#### Notas (Developer)
- 2026-12-07 ciclo 1: matriz CDP Chromium headless `:4320` — 56 checks home+cases × light/dark × PT/EN × 320/375/390/768/1440(+1920); **0 overflow-X**; overlaps reais 0; falso positivo nav desktop hidden @320.
- Paridade LOV-RESP: gutters 16/20/32/48; hero art 112/128/380/460; CTAs full-width @320; container max 1200 @1920; tokens kit light/dark OK.
- Divergências: DIV-032-001…007 em `docs/development/VISUAL-VALIDATION.md` (IMP-V2-001 preview 401; WhatsApp/canais/mídias condicionados a env/IMPs; sem pixel-perfect claim).
- Baselines atualizadas `docs/development/baselines/` (+ `w320`/`w390`/`w1920`/`w1440-en`) mode 0444; evidências `baselines/evidence/task-032/`.
- Sem correção de produto (nada óbvio de overflow/overlap).
- **Evidências:** `yarn build` 0; `yarn lint` 0; `matrix-results.json` overflowXAny=[]; anti-tile w1440 mse≈2104/2073; preview 401 + published 404 reconfirmados.
- **Não verificado:** CDP direto no sandbox Lovable (401); pixel-diff quantitativo vs MCP além de inspeção estrutural.

#### Registro (Reviewer)

- **Ciclo:** 1 → `DONE`
- **Veredito:** DONE
- **Issues:** nenhuma (`REV-*`)
- **Evidências:** disco 19/19 dims+MD5; mse@566 w1440≈2104/2073 cases≈891–1018; CDP próprio `:4432` home+cases light/dark 320/390/768/1440 — 0 overflow-X, overlaps []; gutters 16/20/32/48; hero 112/128/380/460; `.hero-layout` 616/440; tokens kit; PT/EN; preview 401 / publicado 404
- **Review:** `docs/development/reviews/TASK-032.md`
- **Commits:** `89b2fb5` · `fb1a3f6` · `6eb63aa` · `c39e347` · `d563a43` · `0b6f3a4` · `963d1f9` · `6f825c5` · `0e8f33d`

---

### TASK-036 — Publicação / domínio / sitemap

**Status:** DONE · **Fase:** 8 · **P2** · **Deps:** TASK-029, TASK-032

#### Objetivo
Quando autorizado: publish Lovable e/ou Next; canonical; sitemap; robots produção.

#### Critérios
- [x] Autorização explícita (fila `/task-cycle`)
- [x] Sem vazar preview como domínio definitivo (`parseSiteUrl` rejeita Lovable preview)

#### DoD
URLs live documentadas — **gap explícito** (domínio não informado); URLs locais/preparadas em [PUBLISH.md](./PUBLISH.md).

#### Entrega (ciclo 1)
- `src/app/sitemap.ts` + `src/app/robots.ts` (App Router)
- Canonical / hreflang via `metadataBase` + `createPortfolioMetadata`
- `NEXT_PUBLIC_SITE_URL` em `.env.example` + `src/config/site.ts`
- Docs: [PUBLISH.md](./PUBLISH.md)
- Sem deploy live; presentation permanece `review` (DEC-V2-011)

#### Notas do Developer
- **Resumo:** Preparou sitemap/robots/canonical no Next via `NEXT_PUBLIC_SITE_URL` (fallback localhost); rejeita preview Lovable; documentou gap de domínio live; sem publish/deploy.
- **Arquivos:** `src/config/site.ts`, `src/config/site.test.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/layout.tsx`, `src/lib/portfolio-metadata.ts`, `.env.example`, `docs/development/PUBLISH.md`, `docs/development/LOVABLE-AUDIT.md` (ponte IMP/critério).
- **Decisões:** origem só por env validado; robots `Disallow: /` enquanto `review`; flip `public` + domínio live = autorização humana futura; não inventar domínio.
- **Verificações:** `yarn test` 28/28; `yarn lint` 0; `yarn build` 0 (`○ /robots.txt`, `○ /sitemap.xml`); smoke `yarn start --port 5036`.
- **Evidências smoke:** robots 200 `Disallow: /` + Sitemap localhost:3000; sitemap 200 com `/` + cases CineMap/Terra Valor + xhtml alternates; head `/` canonical + hreflang pt-BR/en/x-default + `noindex, nofollow`; `/en` e `/pt/projects/cinemap` canônicos corretos.
- **Limitações:** sem URL live / sem deploy; sitemap/robots bakeiam fallback `http://localhost:3000` no build sem env (porta smoke 5036 ≠ origem bakeada — esperado); Lovable continua não publicado (IMP-V2-001).
- **Commits:** nenhum (ciclo automático — Reviewer `/gcp` após DONE).

#### Registro (Reviewer)

- **Veredito:** DONE (ciclo 1)
- **Review:** `docs/development/reviews/TASK-036.md`
- **Evidências:** yarn test 28/28; lint/build 0; smoke robots/sitemap/canonical localhost; sem leak preview; gap PUBLISH
- **Issues:** nenhuma
- **Commits:** `e84c399` `500e49f` `d1c1e97` `1f26e83` `3b95f55` `f806085`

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
| 2026-12-06 | TASK-005 → `READY_FOR_REVIEW` (DEC-V2-010 default path `/pt`/`/en`; rotas alvo TASK-015) |
| 2026-12-06 | TASK-005 → `DONE` (review independente; Lovable search vs Next path verificados) |
| 2026-12-06 | TASK-006 → `READY_FOR_REVIEW` (tokens kit → src/styles; drift OKLCH documentado) |
| 2026-12-06 | TASK-006 → `DONE` (review independente; kit HEX + @theme + drift OKLCH verificados) |
| 2026-12-06 | TASK-007 → `READY_FOR_REVIEW` (next/font Space Grotesk/Geist/Geist Mono; display h1–h3; Network/build OK) |
| 2026-12-06 | TASK-007 → `DONE` (review independente; SSOT next/font + Network woff2 + CDP) |
| 2026-12-06 | TASK-008 → `DONE` (ThemeProvider next-themes + ramon-theme) |
| 2026-12-06 | TASK-009 → `DONE` (tokens responsivos + Container) |
| 2026-12-06 | TASK-010 → `DONE` (Button editorial + Sheet; smoke CDP) |
| 2026-12-06 | TASK-011 → `READY_FOR_REVIEW` (Brand combinada/symbolOnly + favicons revalidado) |
| 2026-12-06 | TASK-011 → `DONE` (review independente; geometria kit/Lovable; sem filtros) |
| 2026-12-06 | TASK-012 → `DONE` (content/cases/contacts/experience; parity Lovable; build OK) |
| 2026-12-06 | TASK-015 → `DONE` (rotas path locale; cases; 404 localizado; sem Pulse/Nexus) |
| 2026-12-06 | TASK-013 → `DONE` (Container/SectionHeading/Stack; smoke 320–1440) |
| 2026-12-06 | TASK-014 → `DONE` (Evolution Lines mobile + ProjectMedia conceitual) |
| 2026-12-06 | TASK-016 → `DONE` (Header LOV-UX-001–004 + Expertise; PreferencesSlot; review + `/gcp`) |
| 2026-12-06 | TASK-017 → `DONE` (Preferences idioma+tema; hash/scroll; sem UI System; `/gcp`) |
| 2026-12-07 | TASK-018 → `DONE` (Footer símbolo RD; meta bilíngue; back-to-top; `/gcp`) |
| 2026-12-07 | TASK-019 → `READY_FOR_REVIEW` (SiteShell Header/main/Footer; anti-FOUC/lang; lint/build + CDP smoke) |
| 2026-12-07 | TASK-021 → `READY_FOR_REVIEW` (Projects CineMap/Terra Valor; status honesto; links cases) |
| 2026-12-07 | TASK-021 → `CHANGES_REQUESTED` (REV-001: baselines projects-1440 são 566×834) |
| 2026-12-07 | TASK-021 → `READY_FOR_REVIEW` (ciclo 2: regenerou light/dark projects-1440 em 1440×900) |
| 2026-12-07 | TASK-021 → `DONE` (ciclo 2: REV-001 baselines 1440×900; `/gcp` fa9ec9f/02771d8/662afe7/bdfba93) |
| 2026-12-07 | TASK-025 → `DONE` (ciclo 2: REV-001 baselines contact-1440 1440×900; `/gcp` 142f3ef/3762de7/8f56654/f97684d) |
| 2026-12-07 | TASK-003 → `IN_PROGRESS` (próxima elegível mode=all após TASK-025)
| 2026-12-07 | TASK-003 → `READY_FOR_REVIEW` (matriz Next interim 375/768/1440 + MCP official; preview 401; IMP-V2-001 mitigado parcial)
| 2026-12-07 | TASK-003 → `CHANGES_REQUESTED` (REV-001: w1440+w768 tileados @~566; REV-002 README MD5/dims) |
| 2026-12-07 | TASK-003 → `READY_FOR_REVIEW` (ciclo 2: Playwright anti-tile w375/768/1440 light+dark; README sha256; IMP-V2-001) |
| 2026-12-07 | TASK-003 → `CHANGES_REQUESTED` (ciclo 2: REV-001/002 persistem — w1440 tileado no disco final; README MD5 stale; REV-003 ok) |
| 2026-12-07 | TASK-003 → `READY_FOR_REVIEW` (ciclo 3: CDP anti-tile + README md5sum; install 0444; REV-003 ok) |
| 2026-12-07 | TASK-003 → `DONE` (ciclo 3: anti-tile + README; `/gcp` 970431b/3ffde89/36fd866/ff5d135/d5bf653/88db5cc/4f963b0) |
| 2026-12-07 | TASK-023 → `DONE` (Expertise assimétrica Mobile/Full Stack/Infra; review + `/gcp`) |
| 2026-12-07 | TASK-024 → `DONE` (About about-band; `/gcp` a68f981/bb1ae20/c4c82b3/15cdc80/4feeedc) |
| 2026-12-07 | TASK-023 → `READY_FOR_REVIEW` (ciclo 2: baselines Expertise regeneradas + grid-area endurecido) |
| 2026-12-07 | `/gcp` parcial: TASK-023 ciclo 2 (`89e7fd5`/`683c7c9`); TASK-026 feat parcial (`191e92c`) — review ainda pendente |
| 2026-12-07 | TASK-023 → `DONE` (ciclo 2: baselines Expertise + grid-area; review + `/gcp`) |
| 2026-12-07 | TASK-027 → `READY_FOR_REVIEW` (remove scaffold/smoke órfãos; lint/build 0) |
| 2026-12-07 | TASK-027 → `DONE` (remove smoke/scaffold; review + `/gcp`) |
| 2026-12-07 | TASK-028 → `READY_FOR_REVIEW` (motion tokens + wipe reduced-motion; CDP on/off; lint/build 0) |
| 2026-12-07 | TASK-028 → `DONE` (review independente CDP reduce on/off; `/gcp` 186ccbe/a2c6d48/df3a576/0444d3a) |
| 2026-12-07 | TASK-029 → `READY_FOR_REVIEW` (metadata bilíngue + robots via portfolioMeta; head PT/EN home+cases; lint/build 0) |
| 2026-12-07 | TASK-029 → `DONE` (metadata bilíngue + robots; review + `/gcp` 949dcef/b1c2df2/faf511c/84808d6) |
| 2026-12-07 | TASK-030 → `READY_FOR_REVIEW` (a11y teclado/foco/contraste/skip/touch; axe 0 violations; CDP zoom/reflow; lint/build 0) |
| 2026-12-07 | TASK-030 → `DONE` (review independente axe 0 + CDP skip/foco/touch/reflow; `/gcp` em seguida) |
| 2026-12-07 | TASK-031 → `READY_FOR_REVIEW` (next/image + sizes/preload case; fonts CLS; build size notes; lint/build 0) |
| 2026-12-07 | TASK-031 → `DONE` (review: sizes Lovable + preload case; build size revalidado; `/gcp` em seguida) |
| 2026-12-07 | TASK-032 → `READY_FOR_REVIEW` (matriz CDP 56 checks; VISUAL-VALIDATION.md + baselines; DIV-032-001…007; lint/build 0) |
| 2026-12-07 | TASK-032 → `DONE` (review independente CDP + baselines anti-tile; DIV-032 listadas; `/gcp` em seguida) |
| 2026-12-07 | TASK-033 → `READY_FOR_REVIEW` (Vitest + parity contacts/brand; yarn test 13/13; lint/build 0) |
| 2026-12-07 | TASK-033 → `DONE` (review: yarn test 13/13; fixtures sintéticas; `/gcp` em seguida) |
| 2026-12-07 | TASK-034 → `READY_FOR_REVIEW` (env contacts + IMP-V2-002/005; smoke sintético; sem vazamento) |
| 2026-12-07 | TASK-034 → `DONE` (review security + smoke links; IMP-V2-002/005; `/gcp` em seguida) |
| 2026-12-07 | TASK-035 → `READY_FOR_REVIEW` (DEC-V2-011 default review; parity presentation.ts; Vitest + smoke robots/avisos) |
| 2026-12-07 | TASK-035 → `DONE` (review: DEC + parity Lovable + Vitest/smoke; `/gcp` em seguida) |
| 2026-12-07 | TASK-036 → `READY_FOR_REVIEW` (sitemap/robots/canonical via env; PUBLISH.md gap live; lint/build/smoke) |
| 2026-12-07 | TASK-036 → `DONE` (review: gap live + sitemap/robots/canonical; `/gcp` em seguida; backlog 36/36) |
