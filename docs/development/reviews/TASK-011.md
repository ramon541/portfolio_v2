# Review — TASK-011

**Tarefa:** Brand + favicon  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-06  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/components/shared/brand.tsx` — combinada + `symbolOnly` (inline SVG)
- `src/styles/components/brand.css` — `.brand-mark` / `.brand-symbol` / `.brand-wordmark`
- `src/app/globals.css` — import brand.css
- Smoke `brand-smoke.tsx` (inline vs kit assets)
- Favicons: `src/app/layout.tsx` (já TASK-002; revalidado)
- Critérios: geometria kit/Lovable; sem filtros inventados
- DoD: comparação visual vs kit
- Rules: `18`, `01`, `15`, `19`, `20`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Geometria kit/Lovable | PASS | Paths mono/word/period idênticos a `public/brand/ramon-combinada-light.svg` + `ramon-simbolo-light.svg`; viewBox combinada `0 0 829.828 147.000`, symbol `0 0 505 366`; transforms `scale(0.40163934)` + `translate(242.828 24.000)` = Lovable `brand.tsx` @ ba27f721… |
| Ponto `--primary` / letras `--logo` | PASS | `data-brand-wordmark` fill `var(--logo)`; `data-brand-period` fill `var(--primary)`; CDP dark: word `#f5f5f5`, period `#22d3ee` |
| Sem filtros inventados | PASS | Sem `filter` / `--logo-filter` / `<img>` no Brand; smoke kit imgs só para compare DoD |
| Favicons light/dark | PASS | Metadata `icons.icon` → `/favicon-light.svg` + `/favicon-dark.svg` com `prefers-color-scheme` (parity Lovable `__root.tsx`) |
| DoD visual vs kit | PASS | Smoke side-by-side inline ≈ kit SVG; screenshot scaffold |
| Lint/build | PASS | `yarn lint` exit 0; `yarn build` exit 0 |

---

## Issues

Nenhuma.

---

## Veredito

**DONE** — Brand inline fiel ao Lovable/kit (geometria + tokens, sem filtros); favicons já corretos; smoke + lint/build OK. Chrome Header/Footer = TASK-016/018.
