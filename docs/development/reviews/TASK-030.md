# Review — TASK-030

**Tarefa:** Acessibilidade e foco (WCAG 2.2 AA pragmática)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-07  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/components/shared/brand.tsx` — SVG decorativo (`aria-hidden` + `focusable=false`)
- `src/components/layout/header.tsx` — `onOpenAutoFocus` no Fechar do menu mobile
- `src/styles/components/header.css` — touch 44×44, skip outline/min-height, focus menu
- `src/features/portfolio/components/hero-section.tsx` — remove `aria-label` inválido na assinatura
- Rules: `11`, `19`, `20`
- Divergências a11y documentadas no registro da TASK em `TASKS.md`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Checklist rule `11` | PASS | Teclado/skip/foco/contraste/semântica/touch/viewport/reflow/reduced-motion — ver evidências |
| Divergências visuais por a11y documentadas | PASS | 4 itens no registro Developer (tools +4px &lt;390; Brand markup; outline `:focus` menu; hero sem aria-label) |
| DoD CDP/axe smoke | PASS | Reviewer Playwright + axe-core 4.10.3 em `:4040` — 0 violations home light/dark + case |

---

## Evidências (Reviewer — independente)

Ambiente: `yarn build` + `next start -p 4040`; Chromium Playwright; axe-core **4.10.3**.

### axe-core

| Página | Tema | Violations | Passes | Incomplete |
|---|---|---|---|---|
| `/pt` | light | **0** | 40 | `color-contrast` ×6 (texto sobre arte SVG) |
| `/pt` | dark | **0** | 40 | `color-contrast` ×6 |
| `/pt/projects/cinemap` | light | **0** | 39 | 0 |

Incomplete de contraste sobre arte conceitual: aceitável (tokens AA em fundo sólido; graphic `aria-hidden`).

### Skip / foco / menu

- Skip Tab→Enter home: `hash=#main-content`, `activeElement=#main-content`; outline `2px solid rgb(3,105,161)` offset 5; `min-height: 44px`
- Skip case CineMap: idem
- Hero CTA focus: outline ring primary 2px / offset 5
- Menu @360: open → foco `Fechar menu` + outline 2px ring; Escape → `Abrir menu`

### Touch / Brand / viewport

- Tools @360 e @320: idioma / tema / menu **44×44**
- Brand SVG: `aria-hidden=true`, sem `role`/`aria-label`; pai `Link` com `aria-label` home
- Hero signature: sem `aria-label`; `innerText` = `Engineering\nevolution.` (spans `display:block`)
- Viewport meta: `width=device-width, initial-scale=1` (sem `user-scalable=no` / `maximum-scale`)

### Contraste (amostras Reviewer)

| Par | Ratio |
|---|---|
| body light | 17.63 |
| muted-nav light | 7.29 |
| primary btn light | 5.93 |
| body dark | 17.45 |

### Reflow / zoom

- Viewport **320**: `overflow-x=false` (WCAG 1.4.10 / rule `11`)
- Semântica: `main`, `header`, `footer`, `nav`, `h1`, skip presentes
- `prefers-reduced-motion` em `base.css` (TASK-028) — intacto

### Lint / build

- `yarn lint` → exit **0**
- `yarn build` → exit **0** (Next 16.5.0)

---

## Issues

Nenhum bloqueante.

### Observações (não-REV)

- Em **640** CSS px há ~20px de overflow horizontal no `header-tools` (brand + tools). Já acima de 390 os alvos eram 44×44 antes desta TASK; não é regressão do bump 40→44 (&lt;390). Candidato a follow-up em TASK-032 / chrome, não bloqueia DoD (≥320 limpo).
- Contagem de `passes` axe (40 vs 25 do Developer) varia com árvore/config; critério é **0 violations**.

---

## Limitações

- Contraste sobre SVG artístico = incomplete axe (não violation).
- Pixel-perfect visual permanece TASK-032.
- Canais LinkedIn/GitHub etc. (IMP-V2-002) fora de escopo.

---

## Veredito

**DONE** — critérios obrigatórios PASS com evidência independente no ciclo 1. Prosseguir `/gcp`.

---

## Próximo estado

- Status TASKS: `DONE`
- Próxima elegível sugerida: **TASK-031** (fila 031+)
- `/gcp` hashes: `f6f0e7c`, `06b1aa4`, `f7c0368`
