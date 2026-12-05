# Review — TASK-012

**Tarefa:** Container, Section, Heading  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/components/layout/container.tsx` (novo)
- `src/components/layout/section.tsx` (novo)
- `src/components/shared/heading.tsx` (novo)
- `src/styles/layout.css` (novo)
- `src/app/globals.css` (import `layout.css`)
- `src/app/page.tsx`, `src/app/[locale]/page.tsx` (stubs smoke)
- Remoção de `src/components/layout/.gitkeep`
- Tokens TASK-034: `--container-max`, `--layout-gutter`, `--section-spacing`
- Lovable MCP: `get_project` + `read_file`/`grep_files` `src/styles.css` + `sections.tsx` @ SSOT `91ca9ee…`
- Rules: `06`, `07`, `15`, `21`, `18`, `19`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | **PASS** | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Parity `.container` (LOV-TOKEN-051) | **PASS** | `.layout-container` = `min(var(--container-max), calc(100% - 2 * var(--layout-gutter)))`; nome evita colisão com utility Tailwind `container` |
| Parity `.section` (LOV-TOKEN-053) | **PASS** | `.section { padding-block: var(--section-spacing); scroll-margin-top: 0 }` — sem paddings ad hoc no primitivo |
| Parity Heading / `.section-heading` / `.eyebrow` (LOV-UI-025) | **PASS** | Markup idêntico ao Lovable `Heading`; CSS tipográfico mobile-first alinhado às faixas 600/800 |
| Consome tokens TASK-034 (gutter, max-width, section) | **PASS** | Primitivos só referenciam CSS vars; ladder em `tokens/responsive.css` |
| Arquitetura layout/ vs shared Heading | **PASS** | `Container`/`Section` em `components/layout/`; `Heading` em `components/shared/` (LOV-UI-025 / regra `06`) |
| Sem scope creep de seções de produto | **PASS** | Diff só primitivos + CSS layout + stubs de página; sem Hero/Projects/etc. |
| Responsivo: fluido + spacing compartilhado | **PASS** | Container fluido; section padding único via token |
| Overflow 320 / 600 / 800 / 1440 / 1920 | **PASS** | CDP Reviewer: `scrollWidth === clientWidth` em todas |
| `yarn lint` / `yarn build` | **PASS** | Reexecutados — exit 0 (Next 16.5.0 Turbopack) |
| DoD Reviewer independente | **PASS** | Lovable MCP + lint/build + CDP smoke refeitos nesta sessão |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `src/styles.css` + `src/components/portfolio/sections.tsx` @ `91ca9ee…`.

| Aspecto | Lovable | Next |
|---|---|---|
| Container desktop | `min(1200px, calc(100% - 96px))` | `min(var(--container-max), calc(100% - 2 * var(--layout-gutter)))` |
| Container ≤800 / ≤600 / ≤360 | `100%-48` / `100%-40` / `100%-36` | Via `--layout-gutter` 48/24/20/18 (ladder TASK-034) |
| Section padding | 86 → ≤800: 64 → ≤600: 55 | `--section-spacing` 55 → ≥sm 64 → ≥md 86 |
| Heading markup | `.section-heading` > `.eyebrow` + `h2` + opcional `.section-description` | Idêntico |
| Eyebrow / h2 / description | 11/38/15 desktop; ≤800 h2 30 desc 14; ≤600 eyebrow 9 h2 29 mt 15 | Mobile-first equivalente (base 9/29/14 → ≥600 11/30 → ≥800 38/15) |
| Classe container | `.container` | `.layout-container` (colisão Tailwind documentada) |

---

## Reexecução independente (Reviewer)

| Check | Resultado |
|---|---|
| Lovable MCP CSS + Heading | Confirmado @ `91ca9ee…` |
| `yarn lint` | exit 0 |
| `yarn build` | exit 0; rotas `/`, `/pt`, `/en`, cases OK |
| CDP 320 | overflow=false; gutter 18; section 55; container 284; h2 29; eyebrow 9 |
| CDP 600 | overflow=false; gutter 24; section 64; container 552; h2 30; eyebrow 11 |
| CDP 800 | overflow=false; gutter 48; section 86; container 704; h2 38; desc 15 |
| CDP 1440 | overflow=false; container 1200; section 86; h2 38 |
| CDP 1920 | overflow=false; container 1200; small-line 23; eyebrow 11 |

### Viewports efetivamente testadas (Reviewer)

| Viewport (CSS px) | Orientação | Tema | Checks |
|---|---|---|---|
| 320 | portrait | light | overflow + tokens + tipografia |
| 600 | portrait | light | overflow + tokens + tipografia |
| 800 | landscape-ish | light | overflow + tokens + tipografia |
| 1440 | landscape | light | overflow + container max |
| 1920 | landscape | light | overflow + tokens desktop |

Servidor: `yarn build` + `yarn start --port 3012`; página `/pt`.

---

## Observações (não bloqueantes)

1. Boundary off-by-one 600/800 (`min-width` TASK-034 vs Lovable `max-width`) — herdado e já aceito em TASK-034; mid-bands batem.
2. Regra Lovable `.split-section .section-heading h2` (36px) fora do escopo — fica para features split.
3. Stubs usam `mt-4` só no rótulo diagnóstico de smoke — não entra nos primitivos.
4. Pixel-perfect vs baselines PNG das seções de produto fica para TASK-019+ / TASK-032.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — Primitivos Container / Section / Heading fiéis ao Lovable @ `91ca9ee…`, consumindo tokens responsivos TASK-034, arquitetura layout/shared correta, sem scope creep; lint/build e smoke CDP 320–1920 reexecutados com sucesso.
