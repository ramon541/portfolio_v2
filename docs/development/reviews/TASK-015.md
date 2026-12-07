# Review — TASK-015

**Tarefa:** Rotas App Router (home + cases + 404)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-06  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/app/page.tsx` — `/` home PT
- `src/app/[locale]/page.tsx` — `/pt` `/en`
- `src/app/[locale]/projects/[slug]/page.tsx` — cases + `generateStaticParams` + `notFound` fora de `{cinemap,terra-valor}`
- `src/features/projects/components/case-route-scaffold.tsx` — scaffold localizado (TASK-026 = UI completa)
- `src/app/not-found.tsx`, `[locale]/not-found.tsx`, `error.tsx`, `[locale]/error.tsx`
- `src/config/locale.ts` — `homePath` / `projectPath`
- Smoke `routes-smoke.tsx`
- Critérios DEC-V2-010; sem Pulse/Nexus
- Rules: `01`, `05`/`10` leve, `19`, `20`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Rotas estáveis | PASS | Build lista `/`, `/pt`, `/en`, `/pt\|en/projects/cinemap\|terra-valor`; HTTP 200 smoke |
| Idioma via path | PASS | Locale em segmento; copy EN em `/en`; sem `?lang=`; helpers `homePath`/`projectPath` |
| Sem Pulse/Nexus | PASS | Slugs só `projectIds`; `/pt/projects/pulse` e `/en/projects/nexus` → HTTP 404 + `data-error="not-found"` |
| 404/error localizados | PASS | `LocalizedError` + `content.errors`; root PT; locale not-found/error |
| DoD build + smoke | PASS | `yarn lint`/`yarn build` exit 0; fetch smoke routes 200/404 |

---

## Issues

Nenhuma.

---

## Veredito

**DONE** — Rotas DEC-V2-010 estáveis; cases tipados; 404 localizado; sem legado Pulse/Nexus. Case UI completa = TASK-026.
