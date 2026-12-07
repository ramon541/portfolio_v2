# Review — TASK-029

**Tarefa:** SEO metadata bilíngue  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-05  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/lib/portfolio-metadata.ts` (`createPortfolioMetadata` + `ROOT_PORTFOLIO_TITLE`)
- `src/content/metadata.ts` (`portfolioHead` SSOT)
- `src/app/page.tsx` (metadata `/`)
- `src/app/[locale]/page.tsx` (`generateMetadata` `/pt` `/en`)
- `src/app/[locale]/projects/[slug]/page.tsx` (cases + noindex)
- `src/config/site.ts` (scaffold `__root` intacto)
- Lovable MCP: `get_project` + `read_file` `metadata.ts` (+ rotas index/pt/en/case no ciclo) @ SSOT `91ca9ee99589a10381055b6a6aaf906457c3f0ae`
- Rules: `10-seo.mdc`, `04-nextjs.mdc`, `18-lovable-design-fidelity.mdc` (+ `19`/`20` workflow)

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | **PASS** | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| PT/EN descriptions corretas | **PASS** | `/pt` description = portfolioHead PT; `/en` = portfolioHead EN; literais idênticos ao Lovable `metadata.ts` |
| Cases `noindex, follow` | **PASS** | `/pt/projects/mobile` e `/en/projects/engineering`: `meta name="robots" content="noindex, follow"` |
| Titles / OG / locale parity | **PASS** | Ver smoke head abaixo; `og:locale` `pt_BR`/`en_US`; `og:type=website`; `twitter:card=summary_large_image` |
| Sem OG images inventadas | **PASS** | Sem `og:image` / `twitter:image` no HTML das rotas inspecionadas |
| Root `/` title override | **PASS** | Title `Ramon Dias — Portfólio de Engenharia Mobile` (Lovable `index.tsx`) + description portfolioHead PT |
| Arquitetura Metadata API | **PASS** | Mapper em `lib/` (sem Next em `content/`); root layout/`siteConfig` permanece scaffold `__root` |
| `yarn lint` | **PASS** | Reexecutado nesta sessão — exit 0 |
| `yarn build` | **PASS** | Reexecutado — Next 16.5.0 Turbopack; exit 0 |
| DoD Reviewer inspeciona head | **PASS** | Prod `yarn start --port 3345`; heads de `/` `/pt` `/en` + cases |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `src/content/metadata.ts` + `index.tsx` / `pt.tsx` / `en.tsx` / `$locale.projects.$slug.tsx` @ `91ca9ee…`.

| Aspecto | Lovable | Next |
|---|---|---|
| `/pt` | `portfolioHead("pt")` | `createPortfolioMetadata("pt")` |
| `/en` | `portfolioHead("en")` | `createPortfolioMetadata("en")` |
| `/` | portfolioHead PT + title override | Idem (`ROOT_PORTFOLIO_TITLE`) |
| Cases | portfolioHead(..., true) + override title/description | Idem via options |
| robots cases | `noindex, follow` | `robots: { index: false, follow: true }` → HTML equivalente |
| og:image | Não definido | Não inventado |
| twitter | só `summary_large_image` | card + title/description espelhados (Next Metadata; não inventa imagem) |

---

## Smoke head (Reviewer)

Servidor `yarn start --port 3345` após `yarn build` desta sessão.

| Rota | title | description locale | og:locale | robots |
|---|---|---|---|---|
| `/` | Portfólio de Engenharia Mobile | PT portfolioHead | pt_BR | — |
| `/pt` | Desenvolvimento Mobile e Engenharia de Software | PT portfolioHead | pt_BR | — |
| `/en` | Mobile Developer & Software Engineering | EN portfolioHead | en_US | — |
| `/pt/projects/mobile` | Pulse — Ramon Dias | Pulse PT | pt_BR | noindex, follow |
| `/en/projects/engineering` | Nexus — Ramon Dias | Nexus EN | en_US | noindex, follow |

---

## Não comparado / limitações

- sitemap.xml / robots.txt fora do escopo da TASK.
- Sem comparação HTTP vs preview Lovable autenticado (`id-preview` 401).
- Primeiro GET nesta sessão falhou com ENOENT transitório em `.next/prerender-manifest.json` (corrida de build/servidor); retries 200 OK com heads corretos.

---

## Observações (não bloqueantes)

1. `twitter:title` / `twitter:description` são preenchidos pelo mapper Next; Lovable só declara `twitter:card` — conteúdo alinhado ao OG, sem asset inventado.
2. Prefixos `Estrutura do case —` / `Case study structure —` do `portfolioHead(..., true)` são sobrescritos pelo title do projeto (parity Lovable route map).

---

## Issues

Nenhuma (REV-* vazio).

---

## Veredito

**DONE** — Metadata API parity com `portfolioHead` @ `91ca9ee…` para home PT/EN, `/` com override de título, e cases com `noindex, follow`; lint/build/head reexecutados com sucesso nesta sessão.
