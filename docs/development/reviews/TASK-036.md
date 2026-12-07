# Review — TASK-036

**Tarefa:** Publicação / domínio / sitemap (quando autorizado)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente — não resume Developer 10433b11)  
**Data:** 2026-12-07  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/config/site.ts` + `src/config/site.test.ts` — `parseSiteUrl` / `getSiteUrl` / `absoluteUrl`; rejeição Lovable preview
- `src/app/sitemap.ts` + `src/app/robots.ts` — App Router discovery
- `src/app/layout.tsx` + `src/lib/portfolio-metadata.ts` — `metadataBase`, canonical, hreflang
- `.env.example` — `NEXT_PUBLIC_SITE_URL` (vazio; placeholder não-canônico)
- `docs/development/PUBLISH.md` — gap live + URLs locais preparadas
- `docs/development/LOVABLE-AUDIT.md` — ponte IMP-V2-001 / checklist publish
- Rules: `10`, `12`, `19`, `20`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Autorização explícita (fila) | PASS | `run-state.json` mode `batch`, `taskQueue` inclui `TASK-036`; handoff `awaiting_review` ciclo 1; fila `/task-cycle` = autorização do workflow |
| Sem vazar preview como domínio definitivo | PASS | `parseSiteUrl` rejeita `*.lovable.app` / `*.lovable.dev` / `id-preview`; Vitest cobre preview; smoke robots/sitemap/canonical só `localhost:3000`; PUBLISH marca preview como não canônico |
| DoD — URLs live documentadas ou gap honesto | PASS | [PUBLISH.md](../PUBLISH.md): domínio live **Gap**; deploy/publish **Não**; URLs locais/preparadas documentadas |

---

## Evidências (Reviewer — independente)

### Runner / build

```text
yarn test  → 28/28 passed (exit 0); site.test.ts incluído
yarn lint  → exit 0
yarn build → exit 0 (Next 16.5.0); rotas ○ /robots.txt · ○ /sitemap.xml
```

### Smoke (`next start` `:5036`, bake sem `NEXT_PUBLIC_SITE_URL`)

| Rota | HTTP | Observação |
|---|---|---|
| `/robots.txt` | 200 | `Disallow: /` + `Sitemap: http://localhost:3000/sitemap.xml` |
| `/sitemap.xml` | 200 | `/`, `/pt/projects/cinemap`, `/pt/projects/terra-valor` + xhtml alternates EN |
| `/` | 200 | canonical `http://localhost:3000`; hreflang pt-BR/en/x-default; `noindex, nofollow` |
| `/en` | 200 | canonical `/en`; mesmos hreflang; `noindex, nofollow` |
| `/pt/projects/cinemap` | 200 | canonical case + alternates EN; `noindex, nofollow` |

Leak check (`lovable.app|lovable.dev|id-preview`) em HTML/robots/sitemap: **ausente**.

### Autorização / gap

- Sem inventar domínio de produção; fallback `LOCAL_SITE_URL` documentado.
- Presentation permanece `review` (DEC-V2-011) — robots disallow alinhado.
- Sem deploy live neste ciclo (honesto).

---

## Issues

Nenhum bloqueante (`REV-*`).

### Observações (não-REV)

- Canonical HTML sem trailing slash (`http://localhost:3000`) vs sitemap `http://localhost:3000/` — normalização Next vs entry explícita; não inventa domínio nem afeta critério.
- Porta smoke `5036` ≠ origem bakeada `3000` — esperado sem env no build (documentado no Developer).

---

## Limitações

- Domínio live / hosting / publish Lovable ainda pendentes (IMP-V2-001 + gap PUBLISH).
- Flip `public` fora do escopo desta preparação.

---

## Veredito

**DONE** — autorização de fila ok; preview rejeitado; sitemap/robots/canonical preparados; gap de URL live documentado com evidência independente.
