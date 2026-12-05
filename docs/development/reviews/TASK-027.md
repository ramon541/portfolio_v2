# Review — TASK-027

**Tarefa:** Páginas de case study  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-05  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/app/[locale]/projects/[slug]/page.tsx` (generateStaticParams, generateMetadata noindex, Suspense + notFound)
- `src/features/projects/components/case-study.tsx` (organism Server: Header casePage, back, Heading, tech-tags, role, 10 seções, Footer)
- `src/styles/case-study.css` + import em `src/app/globals.css`
- Comentário em `src/features/home/components/projects.tsx` (referência TASK-027)
- Conteúdo: `src/content/projects` + `copy[locale].caseBack` / `caseSections`
- Lovable MCP: `get_project` + `read_file` `$locale.projects.$slug.tsx` + `styles.css` @ SSOT `91ca9ee99589a10381055b6a6aaf906457c3f0ae`
- Rules: `04`, `10`, `18`, `21` (+ `00`–`02`, `06`, `14`, `19`)

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | **PASS** | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Conteúdo bilíngue fiel | **PASS** | PT Pulse + EN Nexus: 10 seções, stack tags, disclaimer inline, role; textos = `projects.ts` / Lovable route |
| Header mode `casePage` | **PASS** | `<Header casePage />`; nav hrefs `/{locale}#…` (CDP PT/EN) |
| robots noindex nos cases | **PASS** | `generateMetadata` → `robots: { index: false, follow: true }`; HTML `meta name="robots" content="noindex, follow"` |
| Tipografia/conteúdo legíveis 320–1920; sem overflow em tags/stack | **PASS** | CDP Emulation 320/601/1440/1920: pad 30→60, cols 40→70, h2 22→25; `docOverflow`/`mainOverflow`/`tagsOverflow` false; tags `flex-wrap` |
| 404 slug inválido | **PASS** | `GET /pt/projects/invalid-slug` → HTTP 404 |
| Sem galeria inventada | **PASS** | Seção 10 só copy textual (fora de escopo); sem `<img>` de produto |
| Tokens semânticos; arquitetura | **PASS** | CSS vars `--border` / `--muted-foreground`; organism `features/projects`; `Container`/`Heading`/`Header`/`Footer` |
| `yarn lint` | **PASS** | Reexecutado nesta sessão — exit 0 |
| `yarn build` | **PASS** | Reexecutado — Next 16.5.0 Turbopack; rotas case estáticas OK |
| DoD Reviewer independente (PT/EN) | **PASS** | MCP + lint/build + CDP/browser nesta sessão |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `src/routes/$locale.projects.$slug.tsx` + `.case-page` / `.case-sections` em `src/styles.css` @ `91ca9ee…`.

| Aspecto | Lovable | Next |
|---|---|---|
| Root | `Header casePage` + `<main className="container case-page">` + Footer | Idem via `Container as="main"` + `layout-container case-page` |
| Back | `Link` + ArrowLeft + `t.caseBack` → `/{locale}#projects` | Idem (`next/link` `/pt#projects` / `/en#projects`) |
| Heading | 01 + demoLabel + name — tagline + disclaimer inline | Idem |
| Stack | `.tech-tags` map `project.stack` | Idem (Pulse RN/Expo/…; Nexus NestJS/PG/…) |
| Role | `.section-description` | Idem |
| Seções | 10× `t.caseSections` + `content.sections[i]` | Idem |
| CSS desktop | pad 60; cols 70px 1fr; h2 25 | Idem ≥601 (`minmax(0,1fr)` defensivo) |
| CSS ≤600 | pad 30; cols 40px 1fr; h2 22 | Idem ≤600 (mobile-first invertido) |
| Metadata | `portfolioHead(..., true)` + override title/description | `generateMetadata` title/description + `noindex, follow` |
| WebMCP | `useWebMCP` read_displayed_case | Omitido (shell Next — documentado) |
| Galeria imagens | Copy textual | Idem (sem assets inventados) |

---

## Smoke CDP / browser (Reviewer)

Servidor `yarn start --port 3315` após `yarn build` desta sessão. Emulation + `Runtime.evaluate`.

| Viewport | pad | cols (eyebrow + content) | h2 | tags wrap / overflow | doc/main overflow |
|---|---|---|---|---|---|
| 320 | 30 | 40px + fr | 22 | wrap / não | não |
| 601 | 60 | 70px + fr | 25 | — / não | não |
| 1440 | 60 | 70px + fr; container 1200 | 25 | — / não | não |
| 1920 | 60 | container 1200 | — | — / não | não |

- PT Pulse: title `Pulse — Ramon Dias`; back `/pt#projects`; 10 seções; tags React Native…Zod; `robots=noindex, follow`
- EN Nexus: title `Nexus — Ramon Dias`; back `/en#projects`; nav `/en#…`; tags NestJS…TypeScript; `robots=noindex, follow`
- 404: `/pt/projects/invalid-slug` → 404
- Header casePage: nav aponta para home+hash (não âncoras locais da case)

---

## Não comparado / limitações

- Sem pixel-diff vs baselines PNG Lovable.
- SEO bilíngue completo (prefixo `portfolioHead` / OG image / sitemap) = TASK-029; noindex exigido aqui já PASS.
- WebMCP omitido de propósito.
- Screenshot tool viewport ocasionalmente ≠ Emulation (CDP = evidência primária).

---

## Observações (não bloqueantes)

1. Mobile-first inversion das MQs Lovable (≤600 → base; ≥601 → desktop) — bandas equivalentes; `minmax(0,1fr)` + `overflow-wrap` reforçam regra `21` sem redesign.
2. `ArrowLeft` com `aria-hidden` — melhoria a11y sem regressão visual.
3. Instant Nav: `params` atrás de `Suspense` + `"use cache"` em `generateMetadata` alinhado a Next 16 / Cache Components.

---

## Issues

Nenhuma (REV-* vazio).

---

## Veredito

**DONE** — Cases Pulse/Nexus fiéis ao Lovable @ `91ca9ee…` (seções bilíngues, stack tags, voltar, Header `casePage`, Footer, `robots noindex,follow`); tipografia/overflow OK 320–1920; 404 para slug inválido; galeria real fora de escopo. `/gcp` autorizado pelo workflow.
