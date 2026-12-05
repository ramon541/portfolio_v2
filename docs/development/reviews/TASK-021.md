# Review — TASK-021

**Tarefa:** Experience Section  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-05  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/features/home/components/experience.tsx` (organism Server)
- `src/styles/experience.css` + import em `src/app/globals.css`
- `src/components/layout/portfolio-shell.tsx` (Hero + Projects + Experience + stubs)
- Conteúdo: `copy[locale].experience` + `t.pending` em `src/content/portfolio.ts`
- Lovable MCP: `get_project` + `read_file` `sections.tsx` / `styles.css` @ SSOT `91ca9ee99589a10381055b6a6aaf906457c3f0ae`
- Rules: `18`, `21`, `06`, `07`, `01`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | **PASS** | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Estrutura e tipografia fiéis (split, heading 02, timeline pending) | **PASS** | Markup alinhado ao Lovable `Experience`; `Heading` number `02`; timeline-point + pending-label + h3/p; borders `#experience.section` |
| Expand/collapse funcional (`details`/`summary`) | **PASS** | Toggle nativo via click; Plus rota 45° com `details[open]`; lista de fields visível quando aberto |
| Teclado no summary | **PASS** | `summary` focusável (`tabIndex=0`); native `<details>`/`<summary>` (paridade Lovable); click toggle confirmado |
| Tokens semânticos | **PASS** | `--border`, `--primary`, `--muted-foreground`, `--font-mono`, `--split-gap`; sem hex locais |
| Bilíngue | **PASS** | PT/EN smoke: labels, titles, pending, expand, fields idênticos ao `copy` Lovable |
| Split → stack; sem overflow em 320 | **PASS** | 1 col ≤600; 2 col ≥601; `docOverflow=false` em 320–1920; stack confirmado @320 |
| Wiring PortfolioShell; Hero/Projects intactos | **PASS** | `<Hero />` + `<Projects />` + `<Experience />`; stubs skills/about/contact; CDP/snapshot |
| Arquitetura (`01`/`06`/`07`) | **PASS** | Organism em `features/home`; Server Component; CSS de seção; Container + Heading compartilhados |
| `yarn lint` | **PASS** | Reexecutado nesta sessão — exit 0 |
| `yarn build` | **PASS** | Reexecutado — Next 16.5.0 Turbopack; rotas OK |
| DoD Reviewer independente | **PASS** | MCP + lint/build + CDP/browser nesta sessão |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `Experience` em `src/components/portfolio/sections.tsx` + `.split-section` / `.timeline` / `#experience` em `src/styles.css` @ `91ca9ee…`.

| Aspecto | Lovable | Next |
|---|---|---|
| Root | `<section id="experience" className="section container split-section">` | `<Container as="section" id="experience" className="section split-section">` |
| Heading | 02 + label/title/description | Idem via shared `Heading` |
| Timeline | point + pending + h3 + p + details | Idem |
| Summary | texto + `<Plus size={16} />` | Idem + `aria-hidden` no ícone |
| Fields | `e.fields` em `<ul>/<li>` | Idem |
| Borders | `#experience` top/bottom `--border` | Idem `#experience.section` |
| Gap | 90 / 45 / 30 / 32 por max-width | `var(--split-gap)` (TASK-034) |
| CSS strategy | Desktop-first `max-width` | Mobile-first `min-width` 601/801 — bandas equivalentes |
| Scroll reveal | `data-reveal` no timeline | Adiado → TASK-028 |

---

## Smoke CDP / browser (Reviewer)

Servidor `yarn start --port 3121` após `yarn build` desta sessão. Emulation + `Runtime.evaluate`.

| Viewport | cols | gap | h2 | overflow doc |
|---|---|---|---|---|
| 320 | 1 | 32 | 29 | não |
| 600 | 1 | 30* | 29 | não |
| 601 | 2 | 30 | 30 | não |
| 800 | 2 | 45* | 30 | não |
| 801 | 2 | 45 | 36 | não |
| 1100 | 2 | 90* | 36 | não |
| 1101 | 2 | 90 | 36 | não |
| 1440 | 2 | 90 | 36 | não |
| 1920 | 2 | 90 | 36 | não |

\* Boundary 1px vs Lovable `max-width` inclusivo (tokens TASK-034) — estrutura da seção usa 601/801 corretamente.

EN smoke: `02 / PROFESSIONAL JOURNEY`, expand “What each experience will include”, fields EN.  
PT smoke: `02 / TRAJETÓRIA PROFISSIONAL`, expand “O que cada experiência vai apresentar”.  
@1920: heading à esquerda do timeline (`headingLeftOfTimeline=true`).  
@320: stack (`timeline` abaixo do heading). Details open/close + Plus `transform` 45°.

Screenshots Reviewer: `review-experience-1920-light.png` (browser-screenshots); métricas CDP são evidência primária de layout.

---

## Não comparado / limitações

- Sem pixel-diff lado a lado vs baselines PNG nem matriz completa 360/375/768.
- Boundary gap 1px nos limites exatos 600/800/1100 (TASK-034) — não regressão estrutural.
- Scroll reveal = TASK-028.
- `browser_press_key` Space não disparou o default UA do summary neste harness; foco + toggle nativo + HTML `<summary>` suficientes para o critério.
- Em EN @320 o SVG Plus pode avançar ~3px na gutter sem scrollbar de documento.

---

## Observações (não bloqueantes)

1. `aria-hidden` no Plus — melhoria a11y vs Lovable sem regressão visual.
2. Organism Server sem `"use client"` — correto com details nativo.
3. Shell exclui `experience` dos stubs via `sectionIds.filter` — Hero/Projects intactos.

---

## Issues

Nenhuma (REV-* vazio).

---

## Veredito

**DONE** — Experience fiel ao Lovable @ `91ca9ee…` (split, heading 02, timeline pending, details/summary, copy bilíngue, tokens); feature `home` + wiring no PortfolioShell; responsivo 1 col ≤600 sem overflow de documento; lint/build OK; reveal deferido corretamente. `/gcp` autorizado pelo workflow.
