# Review — TASK-007

**Tarefa:** Configurar fontes oficiais (`next/font`)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/config/fonts.ts` (SSOT tipográfica)
- `src/app/layout.tsx` (aplicação das CSS variables; remoção Geist)
- `src/styles/theme.css` (`@theme` → vars do `next/font`)
- `src/styles/base.css` + `src/styles/tokens.css` (consumo body/headings; LOV-TOKEN-013–014)
- Ausência de `<link>` Google Fonts / Geist em `src/`
- Lovable MCP: `get_project` + `read_file` `src/styles.css` @ SSOT `91ca9ee…`
- Rules: `15`, `09`, `18`, `04`, `01`, `19`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | PASS | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| LOV-TOKEN-010 Inter via `next/font` | PASS | `fonts.ts`: `Inter({ variable: "--font-sans", display: "swap" })` |
| LOV-TOKEN-011 Space Grotesk via `next/font` | PASS | `fonts.ts`: `Space_Grotesk({ variable: "--font-display", … })` |
| LOV-TOKEN-012 JetBrains Mono via `next/font` | PASS | `fonts.ts`: `JetBrains_Mono({ variable: "--font-mono", … })` |
| LOV-TOKEN-013 body 16px / 1.65 | PASS | `tokens.css` `--text-body: 16px`, `--leading-body: 1.65`; `base.css` body consome ambos + `font-sans` |
| LOV-TOKEN-014 headings weight 500 + display | PASS | `tokens.css` `--font-weight-heading: 500`; `base.css` `h1–h3` → `var(--font-display)` + weight token; Lovable `styles.css` idêntico |
| `src/config/fonts.ts` é SSOT | PASS | Único módulo de fontes; layout só importa `fontVariables` |
| CSS vars no `<html>` | PASS | `className={fontVariables}` em `<html>` |
| `theme.css` mapeia utilitários | PASS | `--font-sans\|display\|mono: var(--font-*), fallbacks` |
| Geist removido do layout | PASS | Diff: remoção de `Geist` / `Geist_Mono` / `--font-geist-*` |
| Sem Google Fonts `<link>` | PASS | `rg Geist\|googleapis` em `src/` → zero matches |
| Body/base tokenizados | PASS | `body` → `font-sans`; headings → `--font-display` |
| Arquitetura (`01` / `04`) | PASS | Fontes em `src/config/`; layout Server Component; `next/font` (regra `09`) |
| Escopo respeitado | PASS | Sem ThemeProvider, sem layout global de seções, sem redesign |
| `yarn lint` | PASS | Reexecutado pelo Reviewer — exit 0 |
| `yarn build` | PASS | Reexecutado pelo Reviewer — exit 0 (Next 16.5.0 Turbopack; `○ /`, `○ /_not-found`) |
| DoD: fontes oficiais via `next/font`, sem Geist/CDN | PASS | Famílias + wiring + lint/build conferidos independentemente |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `src/styles.css` @ `91ca9ee99589a10381055b6a6aaf906457c3f0ae`.

| Token / regra | Lovable | Next |
|---|---|---|
| `--font-sans` | `"Inter", sans-serif` | `next/font` Inter → `--font-sans` + `@theme` + fallbacks |
| `--font-display` | `"Space Grotesk", sans-serif` | `next/font` Space Grotesk → `--font-display` |
| `--font-mono` | `"JetBrains Mono", monospace` | `next/font` JetBrains Mono → `--font-mono` |
| Body | `font-family: var(--font-sans)`; 16px / 1.65 | `font-sans` + `--text-body` / `--leading-body` |
| Headings | `font-family: var(--font-display)`; weight 500 | idem via `base.css` + `--font-weight-heading` |
| Carregamento | Google Fonts stylesheet (CDN) | `next/font/google` self-host (superior à referência; regra `09`) |

---

## Observações (não bloqueantes)

1. Eixos variáveis cobrem os pesos Lovable (Inter 400–600, Space Grotesk 400–700, JetBrains Mono 400–500) sem subset discreto — aceitável; TASK-031 pode afinar se necessário.
2. `README.md` do scaffold ainda menciona Geist — fora do escopo tipográfico.
3. Página mínima ainda rotula “TASK-006”; prova tipográfica via `font-mono` / `font-display` permanece válida.
4. Pixel-perfect de seções tipográficas fica para tarefas de UI / TASK-032.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — Fontes oficiais Inter / Space Grotesk / JetBrains Mono configuradas via `next/font` em `src/config/fonts.ts`, aplicadas no layout com CSS variables, Geist e CDN removidos do app, alinhamento LOV-TOKEN-010–014 confirmado vs Lovable SSOT `91ca9ee…`, lint/build reexecutados com sucesso.
