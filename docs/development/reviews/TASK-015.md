# Review — TASK-015

**Tarefa:** Header responsivo  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/components/layout/header.tsx` (novo — client)
- `src/components/layout/portfolio-shell.tsx` (novo — server shell + stubs)
- `src/components/shared/preferences-slot.tsx` (novo — slot TASK-016)
- `src/config/nav.ts` (`sectionIds` server-safe)
- `src/styles/header.css` + import em `src/app/globals.css`
- Páginas: `src/app/page.tsx`, `src/app/[locale]/page.tsx`, `src/app/[locale]/projects/[slug]/page.tsx`
- Lovable MCP: `get_project` + `read_file` `src/components/portfolio/header.tsx` + CSS `.site-header`… @ SSOT `91ca9ee99589a10381055b6a6aaf906457c3f0ae`
- Rules: `06`, `11`, `16`, `18`, `21`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | **PASS** | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Fidelidade 1440 (desktop nav) | **PASS** | CDP 1440: height 88, desktop `flex`, gap 30 / `margin-right` 40, labels PT idênticos, sticky, sem overflow |
| Fidelidade ≤800 (menu Sheet) | **PASS** | CDP 320/799: desktop `none`, mobile menu visível, height 73; Sheet abre com foco em Fechar |
| Altura 88/73 (tokens) | **PASS** | `--header-height` 73 (base/<800) → 88 (≥800); `header-inner` mede 73 / 88 |
| Compactação ≤1100 | **PASS** | CDP 800–1099: gap 20 / mr 15; ≥1100: gap 30 / mr 40 (tokens `--nav-gap` + CSS) |
| CTA/preferências acessíveis 320+ | **PASS** | `PreferencesSlot` reserva espaço (`aria-hidden`); menu trigger acessível em 320; sem overflow |
| Sheet sem overflow/overlap | **PASS** | Dialog 240×900 em vw 320; `fits` viewport; `overflow=false` |
| Teclado + foco menu mobile | **PASS** | Foco inicial Fechar; Escape fecha; Radix Sheet trap/retorno |
| Skip link `#main` (LOV-UX-003) | **PASS** | Markup + CSS `.skip-link`/`:focus` parity Lovable; `main#main` + `tabIndex={-1}` |
| Nav desktop + âncoras (LOV-UX-001) | **PASS** | 5 links → `#projects`…; `casePage` → `/${locale}#…` |
| Sheet mobile (LOV-UX-002) | **PASS** | Trigger ghost icon + `SheetContent` + `SheetTitle`/`Description` parity |
| Brand | **PASS** | `Link` → `/${locale}` + `<Brand />` wordmark |
| Active section observer | **PASS** | `IntersectionObserver` `rootMargin: "-20% 0px -55% 0px"`; smoke: `aria-current=location` em Experiência |
| Preferences = slot only (TASK-016) | **PASS** | `PreferencesSlot` sem controles; OK no escopo |
| Arquitetura (`06` / LOV-UI-021) | **PASS** | Header em `components/layout/`; client só no Header; shell server; `sectionIds` em `config/` |
| shadcn Sheet (`16`) | **PASS** | Reuso Button/Sheet TASK-009; sem redesenhar primitivo |
| Mobile-first / tokens (`21`) | **PASS** | `header.css` mobile-first; alturas/gaps via tokens TASK-034 |
| `yarn lint` | **PASS** | Reexecutado — exit 0 |
| `yarn build` | **PASS** | Reexecutado — Next 16.5.0; rotas `/`, `/pt`, `/en`, cases |
| DoD Reviewer independente | **PASS** | MCP + lint/build + CDP 320–1440 refeitos nesta sessão |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `src/components/portfolio/header.tsx` + `src/styles.css` @ `91ca9ee…`.

| Aspecto | Lovable | Next |
|---|---|---|
| Sticky blur header | `.site-header` sticky z-40 blur 16px | Idem |
| Altura | 88 desktop / 73 ≤800 | Tokens `--header-height` 88/73 |
| Nav ↔ Sheet | `max-width: 800` hide nav / show menu | `min-width: 50rem` invertido (mobile-first) |
| Compact nav | `max-width: 1100` gap 20 / mr 15 | `min-width: 68.75rem` full; abaixo compact |
| Observer | rootMargin `-20% 0px -55% 0px` | Idem |
| Skip / Sheet / Brand | skip `#main`; Sheet Title/Desc; Brand link | Idem (+ `aria-label` no mobile-nav) |
| Preferences | `<Preferences />` | Slot vazio (TASK-016) — autorizado |

---

## Smoke CDP (Reviewer)

Servidor `yarn start --port 3015` após build. Viewports: 320, 799, 800, 1099, 1100, 1440 (+ case `/pt/projects/mobile`).

| Viewport | Header | Nav | Overflow |
|---|---|---|---|
| 320 | 73 / Sheet | menu; Sheet 240×900 fits; Escape; foco Fechar | false |
| 799 | 73 / Sheet | menu | false |
| 800 | 88 / desktop | gap 20 / mr 15 | false |
| 1099 | 88 / desktop | gap 20 / mr 15 (compact) | false |
| 1100+ / 1440 | 88 / desktop | gap 30 / mr 40 | false |
| Case page | Header `casePage` | hrefs `/pt#…`; Brand `/pt` | — |

---

## Observações (não bloqueantes)

1. Boundary 1px @800/@1100 (ladder `min-width` vs Lovable `max-width`) — herdado TASK-034; documentado.
2. `:focus` do skip via CDP programmatic não elevou `top:12px` de forma confiável; regra CSS presente e idêntica ao Lovable.
3. Preferences UI completa = TASK-016.
4. Seções = stubs com ids (Fase 5); sem pixel-perfect vs baselines PNG nesta TASK.
5. Metadata scaffold (“Create Next App”) — TASK-029.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — Header sticky + nav desktop + Sheet mobile + skip link + IntersectionObserver alinhados ao Lovable @ `91ca9ee…` (LOV-UI-021 / LOV-UX-001–003); tokens 73/88 e compactação ≤1100; Preferences como slot; lint/build e smoke CDP reexecutados com sucesso.
