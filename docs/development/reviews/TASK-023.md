# Review — TASK-023

**Tarefa:** Expertise Section  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-07  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/features/portfolio/components/expertise-section.tsx`
- `src/styles/components/expertise.css`
- Wire em `PortfolioHome` (`hero-section.tsx`) + import `globals.css`
- Baselines `docs/development/baselines/{light,dark}/expertise-{390,1440}.png`
- Content SSOT: `src/features/portfolio/content.ts` (`expertise` + `expertiseMeta`)
- SSOT Lovable: `src/components/portfolio/home.tsx` + `.expertise-*` em `src/styles.css` @ `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`
- Rules: `01`, `02`, `15`, `18`, `19`, `20`, `21`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Tech lists Lovable (não inventar) | PASS | Live 22 techs idênticos a `content.ts` / Lovable `content.ts` @ SSOT: RN/Expo/TS/React/Zustand/Zod + Node/Nest/Next/Express/PostGIS/Prisma/Keycloak/Socket.IO + Docker/Dokploy/Linux/Traefik/Git/EAS/Sentry/Cursor |
| Ícones/composição parity | PASS | Smartphone / Network / Code2 (`iconCount=3`); core `expertise-core` border primary + bg secondary; ícone core `accent-text`; headings Mobile / Full Stack / Infra |
| Stub `#expertise` removido | PASS | `stub=false`; `#expertise` + `data-section=expertise`; about stub permanece (TASK-024) |
| Ordem Lovable | PASS | `hero → projects → experience → expertise → about → contact` |
| Layout 390 | PASS | 1-col `350px`, pad 64, meta `none`, `overflowX=false` |
| Layout 1023 (tablet spans) | PASS | 12-col; core≈460 / apoio≈460 (`1/7`+`7/13`); meta `none` |
| Layout 1440 | PASS | 12-col; core≈634 / apoio≈446 (~7/5); pad 96; meta `block` |
| PT/EN | PASS | PT título/meta/grupos; EN «Mobile specialization…» + meta `01 / CORE · 02 / SYSTEMS · 03 / OPERATIONS` |
| Tokens light/dark | PASS | light bg `#f7f7f7` primary/accent `rgb(3,105,161)`; dark bg `#101010` primary/accent `rgb(34,211,238)` |
| Lint / build | PASS | `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0) |
| Baselines DoD visual | PASS | `light|dark/expertise-1440.png` **1440×900** anti-tile mse@566 **1716.5** / **1050.3**; `expertise-390.png` **390×844**; thirds MD5 distintos |

---

## Issues

Nenhum aberto.

---

## Evidências (Reviewer)

### Produto (revalidação independente)
- Chromium headless + CDP Emulation `:3720` — `/pt` 390 light, `/pt` 1440 light, `/en` 1440 dark, `/pt` 1023 (spans tablet).
- Lovable MCP `home.tsx` expertise markup + ícones Smartphone/Network/Code2 @ `ba27f721…`.
- Tech lists cruzadas com `src/features/portfolio/content.ts` e Lovable `src/lib/portfolio/content.ts`.

### Baselines
- `light|dark/expertise-1440.png` 1440×900; `light|dark/expertise-390.png` 390×844.
- Anti-tile confirmado (mse@566 ≫ 0).

### Limitações
- Preview Lovable público 401 (IMP-V2-001); pixel-perfect vs preview live = TASK-032.
- `clientWidth` 1440 pode ser ~1425 com scrollbar.

---

## Veredito

**DONE** — critérios obrigatórios PASS com evidência independente. Prosseguir `/gcp`.
