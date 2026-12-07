# Publicação / domínio / sitemap (TASK-036)

Estado preparado no Next App Router. **Domínio live ainda não informado** — sem deploy de produção neste ciclo.

## Origem canônica

| Fonte | Valor |
|---|---|
| Env | `NEXT_PUBLIC_SITE_URL` (ver `.env.example`) |
| Fallback local | `http://localhost:3000` (`LOCAL_SITE_URL`) |
| Preview Lovable | **Proibido** como domínio definitivo — `parseSiteUrl` rejeita `*.lovable.app` / `*.lovable.dev` / `id-preview` |

Helpers: `src/config/site.ts` (`getSiteUrl`, `isSiteUrlConfigured`, `parseSiteUrl`, `absoluteUrl`).

## Artefatos Next

| Artefato | Path | Comportamento |
|---|---|---|
| `metadataBase` + canonical / hreflang | `src/app/layout.tsx`, `src/lib/portfolio-metadata.ts` | Relativos resolvidos via `metadataBase` |
| `sitemap.xml` | `src/app/sitemap.ts` | `/`, cases PT (`x-default`) + alternates EN |
| `robots.txt` | `src/app/robots.ts` | Alinhado a DEC-V2-011 / `presentation.ts` |

### Presentation (DEC-V2-011)

- Default **`review`**: meta `noindex, nofollow` + `robots.txt` `Disallow: /` (Sitemap ainda anunciado para smoke/prep).
- Flip para **`public`**: alteração explícita em `portfolioPresentation.mode` **somente** com autorização de produção — fora do escopo automático desta preparação.

## URLs documentadas

### Live / produção

| Item | Status |
|---|---|
| Domínio Next de produção | **Gap** — não informado pelo responsável |
| Publish Lovable | **Não** (`is_published: false`; preview 401 — IMP-V2-001) |
| Deploy hosting (Vercel/etc.) | **Não executado** — requer URL/domínio explícito |

### Locais / preparados (smoke)

Com `yarn build && yarn start` (porta padrão `3000`, sem `NEXT_PUBLIC_SITE_URL`):

| URL | Esperado |
|---|---|
| `http://localhost:3000/sitemap.xml` | XML com `/`, `/pt/projects/cinemap`, `/pt/projects/terra-valor` + xhtml alternates |
| `http://localhost:3000/robots.txt` | `Disallow: /` + `Sitemap: http://localhost:3000/sitemap.xml` (mode `review`) |
| `http://localhost:3000/` (head) | `link rel="canonical"` → `http://localhost:3000/` · hreflang pt-BR/en/x-default |

Com origem configurada (exemplo de formato — **não** é domínio real do projeto):

```bash
NEXT_PUBLIC_SITE_URL=https://example.com yarn build && yarn start
```

Canonical / sitemap / robots passam a usar `https://example.com`.

## Checklist quando houver domínio live

1. Definir `NEXT_PUBLIC_SITE_URL=https://<domínio-autorizado>` em `.env.local` / hosting.
2. Confirmar que o host **não** é preview Lovable.
3. Autorizar flip `portfolioPresentation.mode = "public"` (e revalidar meta robots + `robots.txt`).
4. Deploy Next no hosting escolhido; opcionalmente publish Lovable se ainda for referência.
5. Atualizar esta tabela com URLs live reais + evidência HTTP.

## Referências

- Lovable SSOT commit: `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`
- Preview (não canônico): `https://id-preview--cd23562f-96e5-4679-b5cb-da6622de5e54.lovable.app`
- Editor: https://lovable.dev/projects/cd23562f-96e5-4679-b5cb-da6622de5e54
