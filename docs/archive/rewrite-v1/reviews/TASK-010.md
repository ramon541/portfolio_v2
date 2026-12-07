# Review — TASK-010

**Tarefa:** Brand e favicon  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/components/shared/brand.tsx` (API `mark` / `className`; assets oficiais)
- `src/styles/brand.css` (`.brand` / `.brand-wordmark` / `.brand-mark` + compact ≤600px)
- `src/app/globals.css` (import de `brand.css`)
- `src/app/layout.tsx` (metadata `icons` → `/favicon.svg`)
- Remoção de `src/app/favicon.ico` e `src/components/shared/.gitkeep`
- Tokens `--logo-filter`, `--brand-wordmark-width`, `--brand-mark-width` (TASK-006)
- Assets `public/brand/ramon-*.svg` + `public/favicon.svg` (TASK-002)
- Ausência de Header/Footer wiring (TASK-015/017)
- Lovable MCP: `get_project` + `read_file` `brand.tsx` / `__root.tsx` + CSS `.brand*` @ SSOT `91ca9ee…`
- Rules: `06`, `18`, `01`, `19`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | PASS | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Brand em `components/shared/` (LOV-UI-023) | PASS | `src/components/shared/brand.tsx`; pasta `shared/` só com Brand |
| API `mark` / `className` (parity Lovable) | PASS | Props idênticas ao Lovable `brand.tsx`; `cn()` para composição |
| Paths oficiais `/brand/ramon-wordmark.svg` e `/brand/ramon-monogram.svg` | PASS | Constantes no componente; arquivos em `public/brand/` (sizes 2453 / 7922; sha[:16] = TASK-002) |
| Variantes wordmark (default) e mark | PASS | `mark=false` → wordmark; `mark=true` → monogram; alts/dims iguais ao Lovable |
| `--logo-filter` aplicado (não hex/JS de tema) | PASS | `.brand { filter: var(--logo-filter) }`; light `brightness(0) saturate(100%)` / dark `none` em `tokens.css` |
| Larguras via tokens | PASS | `--brand-wordmark-width: 119px` / `--brand-mark-width: 100px`; compact `103px` @ ≤600px (parity Lovable) |
| Favicon metadata → `public/favicon.svg` | PASS | `icons.icon` = `{ url: "/favicon.svg", type: "image/svg+xml" }`; Lovable `__root.tsx` link equivalente |
| Scaffold `src/app/favicon.ico` removido | PASS | `test ! -f src/app/favicon.ico`; git diff mostra delete |
| Assets oficiais apenas (LOV-ASSET-001/002/007) | PASS | Sem SVG inventado; paths TASK-002; favicon 7924 B / sha[:16] `83deff119697d73a` |
| Sem Header/Footer scope creep | PASS | Sem componentes Header/Footer; Brand não importado fora de `shared/` |
| Arquitetura (`01` / `06`) | PASS | Molecule em `shared/`; estilos em `styles/`; tokens semânticos; sem feature coupling |
| Fidelidade (`18`) | PASS | Parity estrutural + CSS + favicon vs Lovable @ `91ca9ee…` |
| `yarn lint` | PASS | Reexecutado pelo Reviewer — exit 0 |
| `yarn build` | PASS | Reexecutado pelo Reviewer — exit 0 (Next 16.5.0 Turbopack; `○ /`, `○ /_not-found`) |
| DoD: Brand vs Lovable, logo-filter, favicon SVG, lint/build | PASS | Conferido independentemente |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `src/components/portfolio/brand.tsx`, `src/styles.css` (`.brand*`), `src/routes/__root.tsx` @ `91ca9ee99589a10381055b6a6aaf906457c3f0ae`.

| Aspecto | Lovable | Next |
|---|---|---|
| API | `mark?`, `className?` | Idem + `BrandProps` exportado |
| Assets | `@/assets/*.svg.asset.json` → CDN/`__l5e` | `/brand/ramon-*.svg` (TASK-002 / DEC-002) |
| Classes | `brand` + `brand-mark`/`brand-wordmark` | Idem via `cn()` |
| Filter | `filter: var(--logo-filter)` | Idem em `brand.css` |
| Wordmark width | `119px` (+ `103px` ≤600) | Tokens `119px` / media `103px` |
| Mark width | `100px` | Token `100px` |
| Favicon | `rel: icon` → `/favicon.svg` `image/svg+xml` | Metadata `icons.icon` equivalente |
| Overrides Footer/About/device | CSS contextual no monolito | Fora do escopo (TASK-015/017/025) |

---

## Observações (não bloqueantes)

1. Brand ainda não montado em Header/Footer — esperado; wiring = TASK-015/017.
2. Sem comparação visual pixel-perfect light/dark no browser neste ciclo (componente isolado); filtro via tokens CSS é suficiente para o DoD da tarefa.
3. `next/image` adiado a TASK-031 — decisão alinhada ao escopo e à necessidade de `filter` CSS em SVG.
4. Title/description scaffold intactos — TASK-029.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — `Brand` em `shared/` com assets oficiais e API parity Lovable @ `91ca9ee…`, `--logo-filter` light/dark via tokens, favicon SVG no metadata com scaffold `.ico` removido, sem Header/Footer; lint/build reexecutados com sucesso.
