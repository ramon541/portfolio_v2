# Review — TASK-014

**Tarefa:** Rotas i18n App Router  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/config/locale.ts` (`LOCALES`, `PROJECT_SLUGS`, `isLocale`, `isProjectSlug`, `LOCALE_STORAGE_KEY`, `getHtmlLangInitScript`)
- `src/components/shared/locale-root-redirect.tsx` (client bridge `ramon-locale` → `/en`)
- `src/app/page.tsx` (LOV-UI-001 stub PT + redirect)
- `src/app/[locale]/page.tsx` (LOV-UI-002/003 + `generateStaticParams` + `notFound`)
- `src/app/[locale]/projects/[slug]/page.tsx` (LOV-UI-004/005 + validação locale/slug)
- `src/app/layout.tsx` (`lang="pt-BR"` + script de lang no `<head>`)
- Ausência de UI completa / Preferences write / Metadata API bilíngue
- Lovable MCP: `get_project` + `read_file` `index.tsx` / `pt.tsx` / `en.tsx` / `$locale.projects.$slug.tsx` / `__root.tsx` @ SSOT `91ca9ee…`
- Rules: `04`, `01`, `19`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | PASS | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Rota `/` (LOV-UI-001) | PASS | `src/app/page.tsx` stub PT (`copy.pt`) + `LocaleRootRedirect` |
| Rotas `/pt` e `/en` (LOV-UI-002/003) | PASS | `[locale]/page.tsx` + `generateStaticParams` → `pt`/`en`; build `○ /pt`, `○ /en` |
| Cases `/[locale]/projects/[slug]` (LOV-UI-004/005) | PASS | Slugs `mobile`/`engineering`; build inclui `/pt/projects/mobile` + paths EN/engineering |
| Invalid locale/slug → `notFound()` | PASS | `isLocale` / `isProjectSlug` + `getProject`; smoke: HEAD `/fr`, `/pt/projects/foo`, `/xx/projects/mobile` → `404` + `NEXT_HTTP_ERROR_FALLBACK;404` |
| Preferência `ramon-locale` (LOV-UX-005) | PASS | Key `ramon-locale`; redirect só se `"en"` → `/en` `replace` — parity Lovable `index.tsx`; escrita fica em TASK-016 |
| Lang HTML alinhado ao Lovable | PASS | Default `pt-BR` + script `pathname[1]==='en'?'en':'pt-BR'` — parity `__root.tsx` |
| Stubs sem scope creep visual | PASS | Sem Header/seções/Preferences UI; só copy mínima + labels de rota |
| App Router / Cache Components (`04`) | PASS | Server pages; client só no leaf redirect; `params: Promise<…>` + `await`; `generateStaticParams`; sem `dynamic`/`revalidate`/`fetchCache`/`experimental_ppr` |
| Arquitetura (`01`) | PASS | Rotas em `src/app`; helpers em `src/config`; shared leaf em `components/shared`; conteúdo via `@/content` |
| `yarn lint` | PASS | Reexecutado pelo Reviewer — exit 0 |
| `yarn build` | PASS | Reexecutado — Next 16.5.0 Turbopack, Cache Components; rotas `/`, `/pt`, `/en`, cases |
| DoD: rotas + validação + preferência; sem commit Developer | PASS | Conferido independentemente; working tree pré-`/gcp` |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `src/routes/{index,pt,en,$locale.projects.$slug,__root}.tsx` @ `91ca9ee…`.

| Aspecto | Lovable | Next |
|---|---|---|
| `/` | Portfolio PT + `localStorage["ramon-locale"]==="en"` → `/en` replace | Idem via `LocaleRootRedirect` |
| `/pt` `/en` | Rotas estáticas TanStack | Dynamic `[locale]` + `generateStaticParams` (equivalente App Router) |
| Cases | `beforeLoad` valida locale ∈ {pt,en} e slug ∈ {mobile,engineering} → `notFound` | `isLocale` / `isProjectSlug` / `getProject` → `notFound()` |
| `html lang` | Script no shell + default `pt-BR` | Idem em `layout.tsx` |
| Persistência PT/EN | `preferences.tsx` `setItem("ramon-locale")` | Fora do escopo — TASK-016 |

---

## Smoke HTTP (Reviewer)

Servidor `next start --port 3014` após build:

| Path | Resultado |
|---|---|
| `/`, `/pt`, `/en` | 200; copy PT/EN correta |
| `/pt/projects/mobile`, `/en/projects/engineering` | 200; stubs Pulse/Nexus |
| `/fr`, `/pt/projects/foo`, `/xx/projects/mobile` | HEAD 404 + digest `NEXT_HTTP_ERROR_FALLBACK;404` |

---

## Observações (não bloqueantes)

1. Metadata ainda scaffold (“Create Next App”) — TASK-029.
2. Escrita de `ramon-locale` e switcher PT/EN — TASK-016.
3. UI 404 default do Next (sem `not-found.tsx` custom) — aceitável neste escopo.
4. Com Cache Components, GET após início de streaming pode reportar 200 com UI 404 (doc Next); HEAD/prerender retornam 404 — `notFound()` está correto.
5. Tipagem manual de `params` em vez de `PageProps<'/[locale]'>` — estilo opcional, não bloqueia.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — Rotas i18n App Router alinhadas a LOV-UI-001–005 / LOV-UX-005 vs Lovable @ `91ca9ee…`, validação com `notFound()`, stubs sem scope creep; lint/build e smoke HTTP reexecutados com sucesso.
