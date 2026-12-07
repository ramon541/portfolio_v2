# Review — TASK-029

**Tarefa:** SEO metadata bilíngue + robots  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-07  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/lib/portfolio-metadata.ts` — mapper Metadata API ← `portfolioMeta`
- `src/app/page.tsx`, `src/app/[locale]/page.tsx`, `src/app/[locale]/projects/[slug]/page.tsx` — metadata por rota
- `src/app/layout.tsx` — robots root via `indexingPolicy`
- `src/config/site.ts` — defaults home PT (sem inventar assets)
- Rules: `10`, `19`, `20`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| PT/EN titles/descriptions | PASS | Head Reviewer `:3931` — home PT/EN + cases CineMap/Terra Valor bilíngues |
| Cases/home robots corretos | PASS | `noindex, nofollow` em todas as rotas (mode `review` / `indexingPolicy`) |
| DoD inspeção `<head>` | PASS | Fetch independente das 7 rotas (HTTP 200) |
| Sem `og:image` inventada | PASS | `hasOgImage=false` / `hasTwitterImage=false` em todas as rotas |

---

## Evidências (Reviewer — independente)

### SSOT Lovable `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`

- MCP `get_project`: `latest_commit_sha` = SSOT.
- `portfolioMeta` + `indexingPolicy` em `src/lib/portfolio/{content,presentation}.ts` — parity com Next (`content.ts` / `presentation.ts` / `createPortfolioMetadata`).
- Tags Lovable: title, description, og:title/description/type, twitter:card=`summary_large_image`, robots via `indexingPolicy()` — **sem** `og:image` / `twitter:image`.

### Head (Reviewer)

- Build fresco + `next start -p 3931`.
- Extração de `<title>`, meta description/robots, OG/Twitter.

| Rota | title | description (resumo) | robots | og:locale | og/twitter image |
|---|---|---|---|---|---|
| `/` | Ramon Dias — Software Engineer · ramon. | PT home | noindex, nofollow | pt_BR | ausente |
| `/pt` | idem | PT home | noindex, nofollow | pt_BR | ausente |
| `/en` | idem | EN home | noindex, nofollow | en_US | ausente |
| `/pt/projects/cinemap` | CineMap — Ramon Dias · ramon. | PT case | noindex, nofollow | pt_BR | ausente |
| `/en/projects/cinemap` | CineMap — Ramon Dias · ramon. | EN case | noindex, nofollow | en_US | ausente |
| `/pt/projects/terra-valor` | Terra Valor — Ramon Dias · ramon. | PT case | noindex, nofollow | pt_BR | ausente |
| `/en/projects/terra-valor` | Terra Valor — Ramon Dias · ramon. | EN case | noindex, nofollow | en_US | ausente |

- `og:type=website`; `twitter:card=summary_large_image` (parity Lovable).

### Lint / build

- `yarn lint` → exit **0**
- `yarn build` → exit **0** (Next 16.5.0)

---

## Issues

Nenhum bloqueante.

### Observações (não-REV)

- `twitter:card=summary_large_image` sem imagem espelha o Lovable; não inventar `og:image` até asset aprovado (TASK-036 / brand).
- Modo `public` → `index, follow` não exercitado no head (default `review`); coberto por `indexingPolicy` + testes Lovable SSOT / DEC-V2-011 / TASK-035.

---

## Limitações

- Sem `sitemap.xml` / `robots.txt` de arquivo (TASK-036).
- Head via HTTP fetch do HTML SSR/PPR; não CDP DOM (suficiente para Metadata API).

---

## Veredito

**DONE** — critérios obrigatórios PASS com evidência independente no ciclo 1. Prosseguir `/gcp`.

---

## Próximo estado

- Status TASKS: `DONE`
- Próxima elegível sugerida: **TASK-030** (fila batch ativa)
