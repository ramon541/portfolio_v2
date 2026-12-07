# Review — TASK-026

**Tarefa:** Páginas de case study  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-07  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/features/projects/components/case-study.tsx` (feat `191e92c` + parity Lovable)
- `src/styles/components/cases.css`
- `src/styles/components/projects.css` (figcaption `.case-cover`)
- `src/app/[locale]/projects/[slug]/page.tsx`
- Baselines `docs/development/baselines/{light,dark}/cinemap-1440.png`, `…/terra-valor-1440.png`, `light/cinemap-390.png`
- Inventário: `docs/development/baselines/README.md`
- SSOT Lovable: `src/components/portfolio/case-study.tsx` @ `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`
- Rules: `18`, `19`, `20`, `21`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Estrutura Lovable (seções tipadas; vazios não fictícios) | PASS | Live PT/EN: só `context` / `scope` / `architecture` / `boundaries`; `hasDecisions=false`, `hasResults=false`, `hasFeaturesBlock=false`, `emptyLists=false`; `EvidenceGallery` → `null` (`evidenceItems=0`); parity MCP CaseStudy (filter `visible`) |
| Nota de validação única | PASS | CDP/Playwright `validation=1` em CineMap+Terra PT/EN; texto briefing PT/EN; só `isReview() && needsReview`; a11y snapshot 1 nota |
| Bilíngue | PASS | EN: «Context & problem» / «Described scope» / «Approach & architecture» / «Constraints & validation» + validation EN; subtitle/figcaption EN |
| DoD navegação cases | PASS | next CineMap→Terra Valor (`/pt/projects/terra-valor`); Terra→CineMap; breadcrumb `/#projects` (PT via `homePath`) / `/en#projects`; pulse → HTTP **404** |
| DoD visual (baselines/CDP) | PASS | Ver secção Baselines + live 1440/390/320 |
| Lint / build | PASS | `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0) |
| Tokens light/dark | PASS | light bg `rgb(247,247,247)` / primary `#0369a1`; dark bg `rgb(16,16,16)` / primary `#22d3ee` |
| Responsivo 320/390/1440 | PASS | 1440 hero `grid` 12×70px, meta ~7/5, section ~4/8; 390/320 `display:block`, `overflowX=false` |

---

## Evidências (Reviewer — independente)

### Produto
- Chromium Playwright (`chromium-1255`) + `playwright-core` em `:3760` (Next production).
- Rotas: `/pt|/en/projects/{cinemap,terra-valor}` HTTP 200; `/pt/projects/pulse` **404**.
- JSON: `/tmp/task026-reviewer-evidence.json`.
- Lovable MCP `read_file` `src/components/portfolio/case-study.tsx` @ SSOT — seções tipadas + `case-validation` + next case + contact condicional.
- IDE CDP (painel estreito): confirma `validation=1`, 4 seções, next href; colunas ~36px por largura do painel (não usar como baseline 1440).

### Baselines
| Arquivo | Dimensões | Anti-tile mse@566 | Conteúdo |
|---|---|---|---|
| `light/cinemap-1440.png` | **1440×900** | ≈ **975** | CineMap hero + cover; OCR Voltar/Visão geral; thirds MD5 distintos |
| `dark/cinemap-1440.png` | **1440×900** | ≈ **1406** | bg `#101010`; CineMap |
| `light/terra-valor-1440.png` | **1440×900** | ≈ **921** | Terra Valor + cover TV–02 |
| `dark/terra-valor-1440.png` | **1440×900** | ≈ **1029** | Terra dark |
| `light/cinemap-390.png` | **390×844** | — | 1-col; figcaption; menu hamburger |

MD5 idênticos às capturas Developer em `/tmp/task026-shots/`.

---

## Issues

Nenhum.

---

## Limitações

- IMP-V2-001: baselines Next interim (preview Lovable 401).
- Contato discreto não exercitado sem WhatsApp env (IMP-V2-002/005) — coerente com Lovable `availableContacts()[0]`.
- Pixel-perfect vs preview live Lovable = TASK-032.
- IDE `browser_take_screenshot` / CDP no painel ~566px não substitui Emulation 1440.

---

## Veredito

**DONE** — critérios obrigatórios PASS com evidência independente no ciclo 1. Prosseguir `/gcp`.

---

## Próximo estado

- Status TASKS: `DONE`
- Próxima elegível sugerida: **TASK-027** (deps 020–026)
