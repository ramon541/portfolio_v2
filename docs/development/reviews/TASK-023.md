# Review — TASK-023

**Tarefa:** Expertise Section  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-07  
**Tentativa:** 2  
**Resultado:** DONE

---

## Escopo revisado

- `src/features/portfolio/components/expertise-section.tsx`
- `src/styles/components/expertise.css` (grid-area completo nos breakpoints)
- Wire em `PortfolioHome` (`hero-section.tsx`) + import `globals.css`
- Baselines `docs/development/baselines/{light,dark}/expertise-{390,1440}.png` (ciclo 2 regeneradas)
- Content SSOT: `src/features/portfolio/content.ts` (`expertise` + `expertiseMeta`)
- SSOT Lovable: `src/components/portfolio/home.tsx` + `.expertise-*` em `src/styles.css` @ `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`
- Rules: `01`, `02`, `15`, `18`, `19`, `20`, `21`
- Commits ciclo 2 já no histórico: `89e7fd5` (grid-area), `683c7c9` (baselines)

---

## Histórico de tentativas

| Tentativa | Resultado | Motivo |
|---|---|---|
| 1 | DONE prematuro | Live PASS; baselines DoD capturavam Projects (conteúdo inválido) |
| 2 | DONE | Baselines Expertise regeneradas + grid-area endurecido; revalidação independente PASS |

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Tech lists Lovable (não inventar) | PASS | Live 22 techs idênticos a Next `content.ts` e Lovable `src/lib/portfolio/content.ts` @ SSOT |
| Ícones/composição parity | PASS | Smartphone / Network / Code2; core `expertise-core`; headings Mobile / Full Stack / Infra |
| Stub `#expertise` removido | PASS | `stubExpertise=false`; `#expertise` + `data-section=expertise` |
| Ordem Lovable | PASS | `hero → projects → experience → expertise → about → contact` |
| Layout 320 | PASS | 1-col `288px`, pad 64, meta `none`, `overflowX=false` |
| Layout 390 | PASS | 1-col `350px`, pad 64, meta `none`, `overflowX=false` |
| Layout 768 | PASS | 12-col; core `1/1/3/7` ≈333; apoios `7/13` ≈333; meta `none` |
| Layout 1023 | PASS | 12-col; core `1/1/3/7` ≈460; apoios `7/13` ≈460; meta `none` |
| Layout 1440 | PASS | 12-col; core `1/1/3/8` ≈634; apoios `8/13` ≈446; pad 96; meta `block` |
| PT/EN | PASS | PT título/meta; EN «Mobile specialization…» + `01 / CORE · 02 / SYSTEMS · 03 / OPERATIONS` |
| Tokens light/dark | PASS | light bg `#f7f7f7` primary/accent `rgb(3,105,161)`; dark bg `#101010` primary/accent `rgb(34,211,238)` |
| Lint / build | PASS | `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0) |
| Baselines DoD visual | PASS | Conteúdo Expertise (não Projects); `light\|dark/expertise-1440.png` **1440×900** anti-tile mse@566 **1251** / **1304**; `expertise-390.png` **390×844**; thirds MD5 distintos |

---

## Issues

Nenhum aberto. Issue do ciclo 1 (baselines Projects) **resolvida** pelas regenerações em `683c7c9`.

---

## Evidências (Reviewer — ciclo 2)

### Produto (revalidação independente)
- Chromium Playwright (`chromium-1255`) + CDP Emulation em `:3740` — `/pt` 320/390/768/1023/1440 light; `/en` 1440 dark.
- Lovable MCP `home.tsx` + `styles.css` + `content.ts` expertise @ `ba27f721…`.
- Tech lists cruzadas Next ↔ Lovable; `grid-area` live confirma `1/1/3/8` (≥1024) e `1/1/3/7` (768–1023).

### Baselines
- `identify`: 390×844 e 1440×900 (light/dark).
- Inspeção visual das 4 PNGs: label `03 / EXPERTISE`, Mobile Engineering, stack RN/Expo/… — **não** Projects.
- Anti-tile mse@566 ≫ 0; thirds MD5 distintos.

### Limitações
- Preview Lovable público 401 (IMP-V2-001); pixel-perfect vs preview live = TASK-032.
- `clientWidth` 1440 pode ser ~1425 com scrollbar.

---

## Veredito

**DONE** — critérios obrigatórios PASS com evidência independente no ciclo 2. Prosseguir `/gcp` (docs/review/progresso; feat/baselines já commitados).
