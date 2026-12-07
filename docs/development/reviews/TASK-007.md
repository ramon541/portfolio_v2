# Review — TASK-007

**Tarefa:** Fontes oficiais (Space Grotesk / Geist / Geist Mono)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-06  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/config/fonts.ts` — SSOT `next/font/google` (Geist / Space Grotesk / Geist Mono → `--ramon-font-*`)
- `src/app/layout.tsx` — `fontVariables` no `<html>`
- `src/styles/base.css` — display em `h1–h3` via `var(--font-display)`
- `src/styles/tokens.css` — sem redefinição de `--ramon-font-*` (evita override da cascade)
- `src/styles/theme.css` — mapeamento `--font-sans|display|mono` → `--ramon-font-*`
- `src/components/shared/scaffold-placeholder.tsx` — sem `font-display` ad hoc
- Critérios: SSOT em `config/fonts.ts`; display só onde Lovable aplica (hero id / h1–h3)
- DoD: Network/fonts + build
- Rules: `01`, `15`, `18`, `09`, `19`, `20`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| SSOT em `config/fonts.ts` | PASS | `fontBody`/`fontDisplay`/`fontMono` + `fontVariables`; vars `--ramon-font-body\|display\|mono`; layout importa e aplica no `<html>` |
| Display só onde Lovable aplica (hero id) | PASS | Lovable `@ ba27f721…` `styles.css` L167–170: `h1,h2,h3 { font-family: var(--font-display) }`; hero identity `#hero-title` é `h1` — Next `base.css` espelha; sem Inter/JetBrains |
| DoD: Network/fonts | PASS | Produção `:3461` — `@font-face` Geist / Space Grotesk / Geist Mono (+ Fallbacks); 14 woff2 refs; amostra 8/8 HTTP 200; `has_inter`/`has_jetbrains`=false |
| DoD: build | PASS | `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0) |

---

## Verificação independente vs SSOT

| Claim | Resultado | Evidência Reviewer |
|---|---|---|
| Famílias oficiais kit/Lovable v2 | PASS | Brand kit + AUDIT: Space Grotesk / Geist / Geist Mono; MCP Lovable `--font-sans: "Geist"`; zero Inter/JetBrains no runtime CSS |
| `next/font` self-host (sem CDN) | PASS | CSS self-hosted `/_next/static/media/*.woff2`; `rg` em `src/` sem `fonts.googleapis` / Inter / JetBrains (exceto comentário de exclusão) |
| Cascade `--ramon-font-*` | PASS | html com 3 `*_variable`; CSS define stacks next/font; `tokens.css` não redefine famílias |
| `@theme` utilitários | PASS | `--font-sans\|display\|mono` → `var(--ramon-font-*)`; body `font-sans`; headings `var(--font-display)` |
| Display / `#hero-title` | PASS | Lovable `home.tsx`: `<h1 id="hero-title">`; base Next cobre via seletor h1; markup hero = TASK-020 (fora do escopo) |

### Network/fonts (Reviewer)

- html `class`: 3 variables next/font + `antialiased`
- Famílias `@font-face`: Geist, Space Grotesk, Geist Mono (+ Fallbacks)
- `--ramon-font-body|display|mono` presentes no CSS chunk
- woff2: 14 no build; 8 amostrados → HTTP 200
- Inter / JetBrains: ausentes no CSS de produção

---

## Diff do Developer (ciclo 1)

- `src/config/fonts.ts` — SSOT documentada; `fontBody` + alias `fontSans`
- `src/styles/base.css` — display via `--font-display` (parity Lovable)
- `src/styles/tokens.css` — remove strings de família (cascade)
- `src/components/shared/scaffold-placeholder.tsx` — remove `font-display` redundante

---

## Issues

Nenhuma.

---

## Veredito

**DONE** — Fontes oficiais Space Grotesk / Geist / Geist Mono via `next/font` em `src/config/fonts.ts`, aplicadas no layout, display alinhado ao Lovable (h1–h3 / `#hero-title`), Inter/JetBrains fora da identidade, lint/build + Network woff2 verificados independentemente.
