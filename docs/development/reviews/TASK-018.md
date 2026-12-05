# Review — TASK-018

**Tarefa:** Root Layout composição global  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/app/layout.tsx` (metadata scaffold + document shell polish)
- `src/config/site.ts` (novo — strings do `__root` head)
- `src/components/layout/portfolio-shell.tsx` (comentário de responsabilidade)
- `docs/development/TASKS.md` / `.cursor/workflow/handoff.json`
- Lovable MCP: `get_project` + `read_file` `src/routes/__root.tsx` @ SSOT `91ca9ee99589a10381055b6a6aaf906457c3f0ae`
- Pages: `src/app/page.tsx`, `src/app/[locale]/page.tsx`, `src/app/[locale]/projects/[slug]/page.tsx` (composição Header/main/Footer; Instant Navigations)
- Rules: `00`, `01`, `02`, `04`, `14`, `17`, `18`, `19`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | **PASS** | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Layout Server Component; client só ThemeProvider | **PASS** | `layout.tsx` sem `"use client"`; único boundary client = `ThemeProvider` wrapping `children` |
| Document shell alinhado ao Lovable `__root` | **PASS** | `lang="pt-BR"` + scripts theme/`ramon-theme` + lang path; `suppressHydrationWarning`; fontes via `fontVariables` (TASK-007); favicon `/favicon.svg` |
| Metadata scaffold do `__root` head (sem inventar SEO / sem `portfolioHead`) | **PASS** | `siteConfig` = title/description/author idênticos ao Lovable; OG title/description/type + twitter `summary_large_image`; sem og:image; sem SEO bilíngue por rota |
| Estrutura pronta `/`, `/pt`, `/en` + cases com Header/main#main/Footer | **PASS** | `PortfolioShell` em `/` e `/[locale]`; case page Header+main#main+Footer; body `flex min-h-full flex-col` |
| Instant Navigations preservados | **PASS** | Sem `await params` no root; Suspense+params em locale/case pages; `data-scroll-behavior="smooth"` no `<html>` |
| Sem seções Fase 5 | **PASS** | Shell mantém stubs TASK-015; sem features Hero/Projects/etc. |
| `yarn lint` | **PASS** | Reexecutado nesta sessão — exit 0 |
| `yarn build` | **PASS** | Reexecutado — Next 16.5.0 Turbopack; rotas `/`, `/pt`, `/en`, cases OK |
| DoD Reviewer independente | **PASS** | MCP + lint/build + smoke CDP/HTTP nesta sessão |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `src/routes/__root.tsx` @ `91ca9ee…`.

| Aspecto | Lovable | Next |
|---|---|---|
| title / description / author | Ramon Dias — Mobile Developer / Engenharia mobile… / Ramon Dias | Idem via `siteConfig` |
| og:title / og:description / og:type | Idem + website | Idem Metadata API |
| twitter:card | summary_large_image | Idem |
| favicon | `/favicon.svg` svg+xml | Idem |
| html lang default | `pt-BR` | Idem |
| lang script | path `[1]==='en'?'en':'pt-BR'` | `getHtmlLangInitScript()` |
| theme anti-FOUC | `ramon-theme` + prefers-color-scheme | `getThemeInitScript(THEME_STORAGE_KEY)` (+ trata `system`) |
| Header/Footer no root | Não (Outlet/routes) | Não (PortfolioShell / case page) |
| Fontes | Google Fonts CDN | `next/font` (`fontVariables`) — TASK-007 |
| `data-scroll-behavior` | N/A (SPA) | `smooth` (Next Instant Navigations) |
| body flex column | plain `<body>` | `flex min-h-full flex-col` (slots Header/main/Footer) |

---

## Smoke CDP / HTTP (Reviewer)

Servidor `yarn start --port 3038` após build desta sessão.

| Cenário | Resultado |
|---|---|
| HTTP `/` `/pt` `/en` `/pt/projects/mobile` | 200 |
| `/en` CDP | `lang=en`; `data-scroll-behavior=smooth`; Header+main#main+Footer; title/description/author/og/twitter/favicon = Lovable; font vars + `.dark` + ThemeProvider |
| `/pt` CDP | `lang=pt-BR`; scroll smooth; Header+main+Footer |
| `/pt/projects/mobile` CDP | Header+main#main+Footer; case stub Pulse |
| SSR HTML `/en` | scripts theme+lang; body flex; metas scaffold |

Viewports UI pixel: N/A (tarefa de document shell; sem mudança visual de seções).

---

## Observações (não bloqueantes)

1. SEO bilíngue por rota (`portfolioHead`) permanece TASK-029 — correto fora do escopo.
2. `body` flex e `data-scroll-behavior` são adaptações Next documentadas no escopo; não divergem da identidade Lovable.
3. 404 custom / `notFoundComponent` Lovable = fora do escopo.

---

## Issues

Nenhuma (REV-* vazio).

---

## Veredito

**DONE** — critérios obrigatórios PASS; `/gcp` autorizado pelo workflow.
