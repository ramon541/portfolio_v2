# Review — TASK-019

**Tarefa:** Root layout / shell  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-07  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `SiteShell` RSC — Header + `children` (`main`) + Footer (parity Lovable `__root` `RootComponent` @ `ba27f721…`)
- Document shell em `src/app/layout.tsx` (fonts, anti-FOUC `ramon-theme`, lang script, ThemeProvider)
- Montagem em `/`, `/pt`, `/en`, cases; ausência de chrome em not-found/error
- Remoção de Header/Footer do `scaffold-placeholder` (chrome legado)
- Critérios: RSC onde possível · Anti-FOUC · Remover chrome legado conflitante
- DoD: lint/build + smoke home
- Rules: `01`, `04`, `14`, `17`, `18`, `19`, `20`
- SSOT Lovable MCP: project `cd23562f-…`, `latest_commit_sha` = `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`; `__root.tsx` confirmado

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| RSC onde possível | PASS | `site-shell.tsx` sem `"use client"`; pages/layout RSC; só `Header`/`Footer` client |
| Anti-FOUC | PASS | Inline script `ramon-theme` + `classList.toggle('dark')` + `data-theme` no root layout; CDP home `antiFoucInline=true`, `data-theme=dark` |
| Remover chrome legado conflitante | PASS | `ScaffoldPlaceholder` sem Header/Footer; CDP home/case `headers=1` `footers=1` (sem duplicata) |
| Shell parity Lovable `__root` | PASS | Ordem header→main→footer; 404/error só `main` (CDP `/pt/does-not-exist`: headers/footers=0); `#top` no Header |
| Lint/build | PASS | Reviewer: `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0) |
| Smoke home (+ locales/cases) | PASS | CDP `:3496` — ver evidências abaixo |

---

## Evidências (Reviewer)

- Lovable MCP `get_project` + `read_file` `src/routes/__root.tsx` @ SSOT: `RootComponent` = Preferences → `#top` + Header + Outlet + Footer; `notFound`/`error` = bare `main`.
- HTTP: `/` `/pt` `/en` cases → 200; `/pt/does-not-exist` → 404 sem `site-header`/`site-footer`.
- CDP `/`: order `[header.site-header, main#main-content, footer.site-footer]`; counts headers/mains/footers=1; skip=1; `#top`=1; `lang=pt-BR`; `data-scroll-behavior=smooth`; `data-smoke=shell-home`; 3 font CSS variables no `html.className`.
- CDP `/en`: `lang=en`; skip “Skip to content”; chrome 1×1.
- CDP `/pt/projects/cinemap`: `data-route=case-cinemap`; orderOk; footer `.brand-symbol` presente / `.brand-mark` ausente.
- CDP 404: `data-error=not-found`; headers=0; footers=0; mains=1.

---

## Issues

Nenhuma.

---

## Veredito

**DONE** — Shell global alinhado ao Lovable `__root` @ ba27f721…: document shell anti-FOUC/fonts/lang no root layout; `SiteShell` RSC nas rotas de conteúdo; chrome legado removido do scaffold; 404/error sem Header/Footer.
