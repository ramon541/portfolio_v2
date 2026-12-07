# Review — TASK-007

**Tarefa:** Fontes oficiais (Space Grotesk / Geist / Geist Mono)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-06  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/config/fonts.ts` — SSOT `next/font` (Geist, Space Grotesk, Geist Mono)
- `src/styles/base.css` — `h1–h3` → `--font-display`; body → `font-sans`
- `src/styles/tokens.css` — remoção de `--ramon-font-*` em `:root` (cascade `next/font`)
- `src/styles/theme.css` — `@theme` `--font-sans|display|mono` → `--ramon-font-*`
- `src/app/layout.tsx` — `fontVariables` no `<html>`
- `src/components/shared/scaffold-placeholder.tsx` — `h1` sem `font-display` redundante
- Critérios: SSOT em `config/fonts.ts`; display só onde Lovable aplica (hero id / h1–h3)
- DoD: Network/fonts + build
- Rules: `15`, `01`, `18`, `19`, `20`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| SSOT em `config/fonts.ts` | PASS | `src/config/fonts.ts` exporta `fontBody`/`fontDisplay`/`fontMono` + `fontVariables`; único lugar que define famílias via `next/font/google`; layout consome só `fontVariables` |
| Display só onde Lovable aplica (hero id) | PASS | Lovable `src/styles.css` @ `ba27f721…` L165–169: `h1,h2,h3 { font-family: var(--font-display) }`; hero `#hero-title` é `<h1>` (`home.tsx`); Next `base.css` espelha a mesma regra |
| DoD: Network/fonts | PASS | CDP Performance: 3× `woff2` self-hosted `/_next/static/media/*.woff2` com `responseStatus` 200; curl HTTP 200 `font/woff2`; build com 14 woff2 em `.next/static/media` |
| DoD: build | PASS | `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0) |

---

## Verificação independente vs SSOT kit + Lovable

| Claim | Resultado | Evidência Reviewer |
|---|---|---|
| SSOT SHA `ba27f721…` | PASS | MCP `get_project` → `latest_commit_sha` = `ba27f72172ee447ce09385c1d19ffcbc7da4e7be` |
| Famílias kit | PASS | `ramon-brand-kit-v1` + `docs/brand/README.md`: Space Grotesk / Geist / Geist Mono |
| Lovable `@theme` famílias | PASS | `styles.css` L7–9: `--font-sans: "Geist"`; `--font-display: "Space Grotesk"`; `--font-mono: "Geist Mono"` |
| Lovable body = sans | PASS | `styles.css` L153: `body { font-family: var(--font-sans) }` ↔ Next `base.css` `@apply … font-sans` |
| Lovable h1–h3 = display | PASS | `styles.css` L165–169 ↔ Next `base.css` L25–29 |
| Sem Inter / JetBrains | PASS | CDP `hasInter`/`hasJetBrains`=false; sem `fonts.googleapis` link; grep `src/` só comentário de exclusão |
| Cascade `--ramon-font-*` | PASS | `tokens.css` não redefine famílias; CDP vars no `html` = stacks next/font; `@theme` mapeia `--font-*` → `--ramon-font-*` |

### CDP smoke (Reviewer) — `http://127.0.0.1:3458/`

| Elemento | `font-family` computed |
|---|---|
| `body` | `Geist, "Geist Fallback", ui-sans-serif, system-ui, sans-serif` |
| `h1` | `"Space Grotesk", "Space Grotesk Fallback", ui-sans-serif, system-ui, sans-serif` |
| `.font-mono` | `"Geist Mono", "Geist Mono Fallback", ui-monospace, monospace` |

| CSS var (`html`) | Valor |
|---|---|
| `--ramon-font-body` / `--font-sans` | `"Geist", "Geist Fallback", …` |
| `--ramon-font-display` / `--font-display` | `"Space Grotesk", "Space Grotesk Fallback", …` |
| `--ramon-font-mono` / `--font-mono` | `"Geist Mono", "Geist Mono Fallback", …` |

**Network (woff2 preload, status 200):**

| Arquivo | transferSize | responseStatus |
|---|---|---|
| `07a39a8a4660cc7c-s.p.0r6juujl39pe6.woff2` | 23408 | 200 |
| `237858b39a32779d-s.p.2cyn07wtgehh0.woff2` | 22620 | 200 |
| `605ce01b664af129-s.p.0wgildi0cnwt9.woff2` | 29588 | 200 |

`document.fonts`: entradas loaded para Geist, Space Grotesk e Geist Mono. `googleFontsLink`=false.

---

## Diff do Developer (ciclo 1)

- `src/config/fonts.ts` — formaliza SSOT (`fontBody` alias `fontSans`; comentários)
- `src/styles/base.css` — `h1–h3` → `var(--font-display)` (parity Lovable)
- `src/styles/tokens.css` — remove strings `--ramon-font-*` que sobrescreviam a cascade
- `src/components/shared/scaffold-placeholder.tsx` — remove `font-display` redundante no `h1`
- `docs/development/TASKS.md` / handoff — registro Developer

---

## Observações (não bloqueantes)

1. Usos explícitos extras Lovable (`.hero-role`, menu mobile `font-display`, `.project-subtitle`, etc.) ainda não existem no Next — cabem nas TASKS de seção/chrome.
2. `#hero-title` só aparece com TASK-020; cobertura tipográfica já garantida pela regra `h1`.
3. Remoção de `letter-spacing: -0.02em` nos headings base aproxima Lovable (`--type-tracking: 0` em h1).

---

## Issues

Nenhuma (sem `REV-*`).

---

## Veredito

**DONE** — critérios e DoD PASS. SSOT tipográfica em `src/config/fonts.ts` via `next/font`; display em h1–h3 alinhado ao Lovable (inclui futuro `#hero-title`); cascade `--ramon-font-*` correta; lint/build OK; Network woff2 200 + CDP computed styles verificados.
