# LOV-RESP — Matriz responsiva Lovable v2

**SSOT:** Portfólio, Ramon Dias v2 · Project ID `cd23562f-96e5-4679-b5cb-da6622de5e54` · commit `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`  
**Fonte CSS:** `src/styles.css` (MCP `read_file` @ SSOT)  
**Complementos:** `docs/portfolio-handoff.md`, `src/components/portfolio/graphics.tsx`, `src/components/portfolio/shell.tsx`, `src/hooks/use-mobile.tsx`  
**Data:** 2026-12-06 · **TASK:** TASK-004  
**Não inventar valores** — apenas o que consta no commit SSOT / kit.

---

## 1. Media queries oficiais

Lovable usa **desktop-first** (`max-width`). Não há `@media (min-width: …)` estrutural no portfólio.

| ID | Query | Faixa efetiva (CSS px) | Papel |
|---|---|---|---|
| LOV-RESP-000 | *(base / sem MQ)* | ≥ 1200 | Desktop completo |
| LOV-RESP-001 | `@media (max-width: 1199px)` | ≤ 1199 | Laptop / desktop estreito |
| LOV-RESP-002 | `@media (max-width: 1023px)` | ≤ 1023 | Tablet largo |
| LOV-RESP-003 | `@media (max-width: 767px)` | ≤ 767 | Mobile / tablet estreito |
| LOV-RESP-004 | `@media (max-width: 389px)` | ≤ 389 | Mobile estreito |
| LOV-RESP-005 | `@media (prefers-reduced-motion: reduce)` | *(preferência)* | Sem animação / transition / smooth scroll |

**Hook auxiliar (não é layout SSOT):** `use-mobile.tsx` → `MOBILE_BREAKPOINT = 768` com `matchMedia('(max-width: 767px)')` — alinhado a LOV-RESP-003; usado por scaffold shadcn, **não** pelo collapse da nav do portfolio.

### Off-by-one para Next mobile-first

| Lovable (`max-width`) | Equivalente `min-width` | rem (16px root) | Tailwind default |
|---|---|---|---|
| 1199 | 1200 | 75rem | **custom** (≠ `xl` 80rem / 1280) |
| 1023 | 1024 | 64rem | ≈ `lg` |
| 767 | 768 | 48rem | ≈ `md` |
| 389 | 390 | 24.375rem | **custom** (≠ `sm` 40rem / 640) |

Documentar em TASK-009: aliases Tailwind nativos **só** onde equivalentes (`md`/`lg`); não aliasar `sm`/`xl`/`2xl` aos MQs Lovable.

### Implementação Next (TASK-009)

Arquivo: `src/styles/tokens/responsive.css` + mapeamento `@theme` em `src/styles/theme.css`.

| Token / breakpoint | Valor | Notas |
|---|---|---|
| `--breakpoint-ramon-xs` / `ramon-xs:` | 24.375rem (390) | custom — ≠ `sm` |
| `--breakpoint-md` / `md:` | 48rem (768) | ≈ Lovable 767 |
| `--breakpoint-lg` / `lg:` | 64rem (1024) | ≈ Lovable 1023 |
| `--breakpoint-ramon-xl` / `ramon-xl:` | 75rem (1200) | custom — ≠ `xl` 80rem |
| `--layout-gutter` | 16 → 20 → 32 → 48 | mobile-first steps |
| `--container-max` | 75rem | max-width 1200 |
| `--section-spacing-*` | 32/64 → 72/96 | ≥768 |
| `--header-height` | 72 → 88 | ≥768 |

Off-by-one: cada `max-width: N` Lovable vira `min-width: N+1` no Next (em px).

---

## 2. Container, gutters e max-width

Classe: `.portfolio-container`

| Faixa | `width` | Gutter por lado (derivado) | `max-width` |
|---|---|---|---|
| ≥ 1200 (base) | `calc(100% - 96px)` | **48px** | **1200px** |
| ≤ 1199 | `calc(100% - 64px)` | **32px** | 1200px |
| ≤ 767 | `calc(100% - 40px)` | **20px** | 1200px |
| ≤ 389 | `calc(100% - 32px)` | **16px** | 1200px |

Handoff: «Layout máximo 1200 px». Confirmado em CSS L219.

**Imagens (`sizes` em `graphics.tsx`):**  
`(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 50vw, 640px` — gutter mobile 40px total (= 20px/lado).

---

## 3. Grid 12 / 8 / 4

### Intenção de design (handoff)

> grid **12 / 8 / 4**, largura máxima 1200 px, espaços de 4 px

Nomenclatura de sistema (desktop / tablet / mobile). A unidade de espaço do kit/Lovable é `--space-1: 4px`.

### Implementação CSS observada

| Contexto | Desktop (base) | ≤ 1023 | ≤ 767 |
|---|---|---|---|
| `.project-entry` | `repeat(12, minmax(0, 1fr))` + spans assimétricos | spans ajustados (ainda 12) | `1fr` (stack) |
| `.expertise-grid` | 12 cols; core `1 / 8`, apoio `8 / 13` | core `1 / 7`, apoios `7 / 13` empilhados | `1fr` |
| `.section-heading` | `7fr 5fr` | gap ↓ | `display: block` |
| `.hero-layout` | `7fr / 5fr` (minmax) | `3fr / 2fr` | `1fr` |
| Cases (`.case-hero`, `.case-section`, …) | 12-col / splits | spans | `1fr` / `display: block` |

**Não há** `repeat(8, …)` nem `repeat(4, …)` no CSS do commit SSOT. O “8/4” é intenção de sistema; a implementação concreta é **12-col com spans** → colapso para **1 coluna** em LOV-RESP-003. TASK-009/013 devem reproduzir o comportamento CSS, não inventar grids 8/4 literais sem evidência.

---

## 4. Comportamentos por breakpoint (matriz)

### LOV-RESP-000 — Desktop ≥ 1200

| Área | Comportamento |
|---|---|
| Container | gutter 48px; max 1200 |
| Hero | 2 colunas 7/5; `min-height: 520px`; art `height: 460px`; Evolution Lines full |
| Projects | 12-col; CineMap copy `1/6` + figure `6/13`; Terra Valor invertido figure `1/8` + copy `8/13` |
| Expertise | core 7 cols + apoio 5 cols |
| Header | nav desktop; brand full |
| Nav collapse | **não** por MQ — `ResizeObserver` em `shell.tsx` (espaço real) |

### LOV-RESP-001 — ≤ 1199

| Área | Comportamento |
|---|---|
| Container | gutter 32px |
| Hero | cols `6fr / 5fr`; gap 32px; signature `44px` |
| Projects | Terra Valor: copy `7/13`, figure `1/7` |
| Section / contact / experience / about | gaps 48px |
| Expertise heading | `.technical` oculto |
| Case hero | spans h1 `1/6`, h2/p `6/13` |

### LOV-RESP-002 — ≤ 1023

| Área | Comportamento |
|---|---|
| Hero | cols `3fr / 2fr`; art `380px`; signature `40px` |
| Projects | CineMap: copy `1/6`, figure `6/13`; subtitle `20px` |
| Expertise | core `1/7`; colunas 2 e 3 `7/13` |
| Knowledge row | `24px 1fr` (texto na col 2) |
| Case section | gap 40px |
| Art overlays | insets 16px |

### LOV-RESP-003 — ≤ 767 (mobile principal)

| Área | Comportamento |
|---|---|
| Container | gutter 20px |
| Header | `min-height: 72px`; brand-mark `140px` |
| **Hero compacto** | 1 col; `min-height: 0`; `padding-top: var(--space-8)`; role `26px`; gaps/margins reduzidos |
| **Evolution Lines reduzido** | `.hero-art { height: 128px; overflow: hidden }`; `.evolution-lines { 340×280; right: -24px; top: -64px }` — grafismo permanece, composição cortada/periférica |
| Signature | `bottom: 16px`; `font-size: 32px` |
| Projects / expertise / experience / about / contact / cases | stack 1 col; paddings/gaps mobile (ver CSS) |
| Footer | wrap; meta `order: 3` |
| Section heading | bloco; descrição `max-width: 540px` |

Handoff (Iter. 02/03): Evolution Lines **permanece no mobile em composição reduzida**; abertura mobile reduzida para mostrar início dos projetos (~320/390 × 841).

### LOV-RESP-004 — ≤ 389

| Área | Comportamento |
|---|---|
| Container | gutter 16px |
| Header tools | gap 0; botões tool `40px`; divider sem margem |
| Hero | role `24px`; CTAs **width 100%**; `hero-scroll span` oculto; art `112px` |
| Media aspect | project/case art `1.2` |
| Experience item | `28px 1fr` |
| Next case name | `26px` |

### LOV-RESP-005 — reduced motion

- `html { scroll-behavior: auto }`
- `*`, `::before`, `::after`: `animation: none !important`; `transition: none !important`

---

## 5. Matriz QA Lovable (referência para TASK-032)

Handoff Iteration 02/03 — **156 cenários**: 3 páginas × 2 temas × 2 idiomas × **13 larguras**:

`320, 360, 375, 390, 430, 640, 768, 900, 1024, 1280, 1440, 1920, 2560`

Critérios reportados no Lovable: sem overflow horizontal; tipografia visível ≥ 12px; Axe sem violações automáticas (não é certificação).

**Checkpoints mínimos sugeridos para TASK-032 (Next vs SSOT):**

| Viewport | Foco |
|---|---|
| 320 | LOV-RESP-004 + gutters 16; CTAs full-width; art 112 |
| 375 / 390 | LOV-RESP-003; Evolution Lines reduzido; hero compacto |
| 640 | Ainda ≤767 — stack mobile |
| 768 | Fronteira LOV-RESP-003 / 002 (off-by-one) |
| 900 / 1024 | LOV-RESP-002 / 001 |
| 1200 / 1280 / 1440 | Desktop + max-width 1200 |
| 1920 / 2560 | Conteúdo não estica além de 1200 |

---

## 6. Gaps vs tokens / layout Next (`rewrite-v2`)

Estado inspecionado no repo Next (sem inventar tokens futuros).

| # | Item Lovable | Estado Next | Gap / ação |
|---|---|---|---|
| G1 | MQs 1199 / 1023 / 767 / 389 | `--breakpoint-*` + `ramon-xs`/`md`/`lg`/`ramon-xl` | **RESOLVED (TASK-009)** |
| G2 | Gutters 48 / 32 / 20 / 16 | `--layout-gutter` stepped + `Container` `px-layout-gutter` | **RESOLVED (TASK-009)** — Section wiring TASK-013 |
| G3 | `max-width: 1200px` | `--container-max` / `max-w-container` | **RESOLVED (TASK-009)** |
| G4 | Grid 12 + spans / stack | Sem primitivos de grid de produto | **TASK-013** / features — reproduzir spans, não 8/4 inventado |
| G5 | Section paddings stepped (ex. projects 72/96 → mobile space-8/16) | `--section-spacing-*` tokens | **RESOLVED (TASK-009)** — aplicar em Section TASK-013 |
| G6 | Hero / Evolution Lines mobile | UI produto ainda não portada | **TASK-014**, **TASK-020** — critérios desta matriz |
| G7 | Nav por `ResizeObserver` | Não implementado no shell v2 | **TASK-016** (não só MQ) |
| G8 | LOV-RESP-005 completo | Wipe global `animation`/`transition` + scroll auto em `base.css` | **RESOLVED (TASK-028)** |
| G9 | Brand kit | `--space-*`, tipo, radius — **sem** breakpoints/gutters | Kit não substitui LOV-RESP; TASK-009 deriva do Lovable |
| G10 | Breakpoints arquivo v1 (360/600/800/1100/1600) | Legado em `docs/archive` | **Não reutilizar** — regra `21` |

### Tokens presentes no kit (úteis, não responsivos)

`ramon-brand-kit-v1/tokens/ramon.tokens.css`: `--space-0…32` (base 4px), tipografia, radius. Adequados como primitivos de espaço. Tokens semânticos responsivos vivem em `src/styles/tokens/responsive.css` (TASK-009), não no kit.

### Arquivos Next relevantes (snapshot pós-TASK-009)

- `src/styles/tokens/responsive.css` — breakpoints rem + gutters/section/header stepped
- `src/styles/theme.css` — `@theme` `md`/`lg`/`ramon-xs`/`ramon-xl` + spacing/max-width
- `src/app/globals.css` — importa `tokens/responsive.css` após `tokens.css`
- `src/components/layout/container.tsx` — `max-w-container` + `px-layout-gutter`
- `src/styles/base.css` — reduced-motion wipe global (G8 resolvido em TASK-028)
- `ramon-brand-kit-v1/tokens/ramon.tailwind.css` — cores/fontes/radius; sem breakpoints

---

## 7. Evidências de inspeção

| Evidência | Detalhe |
|---|---|
| MCP `get_project` | `latest_commit_sha` = `ba27f72172ee447ce09385c1d19ffcbc7da4e7be` (= SSOT) |
| MCP `grep_files` `max-width:` | Hits em `src/styles.css` L1477 / 1514 / 1559 / 1780 + container L219 |
| MCP `read_file` `src/styles.css` | Blocos MQ + `.portfolio-container` + hero/evolution mobile |
| MCP `read_file` `docs/portfolio-handoff.md` | 1200 / grid 12/8/4 / Evolution Lines mobile / matriz 156 |
| MCP `read_file` `graphics.tsx` | `EvolutionLines` + `sizes` 767/1199 |
| MCP `read_file` `shell.tsx` | `ResizeObserver` nav |
| MCP `read_file` `use-mobile.tsx` | breakpoint 768 / max-width 767 |
| Repo Next | `Container`, `base.css`, kit tokens — gaps G1–G10 |

---

## 8. Alimentação de tarefas dependentes

| Tarefa | Como esta matriz alimenta |
|---|---|
| **TASK-009** | SSOT de MQs, gutters, max-width, off-by-one, proibição de breakpoints v1 |
| **TASK-013** | Contrato Container/Section/grid spans |
| **TASK-014 / 020** | Evolution Lines reduzido + hero compacto (LOV-RESP-003/004) |
| **TASK-016** | Nav por espaço real + header 72px mobile |
| **TASK-032** | Larguras QA + checkpoints + critérios overflow/fidelidade |
