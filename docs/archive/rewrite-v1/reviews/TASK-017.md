# Review — TASK-017

**Tarefa:** Footer  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/components/layout/footer.tsx` (novo — Brand + copyright/rights + CTA topo)
- `src/styles/footer.css` (parity Lovable + wrap mobile-first ≤600)
- `src/components/layout/portfolio-shell.tsx` (Footer wired)
- `src/app/[locale]/projects/[slug]/page.tsx` (Footer nas cases)
- `src/app/globals.css` (`@import` footer.css)
- Content `copy[locale].rights` / `copy[locale].top` (`src/content/portfolio.ts`)
- Lovable MCP: `get_project` + `read_file` `portfolio.tsx` Footer + CSS `.footer` @ SSOT `91ca9ee99589a10381055b6a6aaf906457c3f0ae`
- Rules: `06`, `18`, `21`, `11`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | **PASS** | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Markup Footer vs Lovable (LOV-UI-022) | **PASS** | `Container as="footer"` + Brand + subtítulo EN hardcoded + `span` copyright/rights + `Button outline icon` → `a#main`; parity `portfolio.tsx` Footer |
| Back-to-top `#main` (LOV-UX-012) | **PASS** | `href="#main"`; smoke CDP `/en` → `location.hash === "#main"`; `main#main` presente no shell e nas cases |
| Copy bilíngue `rights` / `top` | **PASS** | PT: “Feito com intenção…” / “Voltar ao topo”; EN: “Made with intention…” / “Back to top” — content SSOT, sem inventar |
| Subtítulo “Mobile Developer / Software Engineering” | **PASS** | Hardcoded EN idêntico ao Lovable (não locale content) |
| Wrap ≤600: copyright `order:3` full-width | **PASS** | CDP 320/599: `flex-wrap:wrap`, `order:3`, `width` full; CTA `margin-left: auto` |
| Desktop ≥600: nowrap + gaps | **PASS** | CDP 600/1440: `nowrap`, gap `24px`, pad `36px`, brand `99px`, `margin-right: 35px` no span |
| Wired em shell + cases | **PASS** | `PortfolioShell` (`/` + `/[locale]`); case page importa `Footer` |
| a11y CTA (`11`) | **PASS** | Link nativo `a` via `asChild`; `aria-label` + `title` = `copy[locale].top`; ícone Lucide `ArrowUp` |
| Arquitetura layout (`06`) | **PASS** | Footer em `components/layout/`; Server Component; reusa Brand/Button/Container |
| Fidelidade visual (`18`) | **PASS** | CSS tokens `--muted-foreground` / `--font-mono`; brand 99px; tipografia 9/10px parity Lovable |
| Responsivo (`21`) | **PASS** | Mobile-first; sem overflow 320–1440; boundary 1px @600 documentado (ladder TASK-034) |
| Cache Components year workaround | **PASS** (não bloqueante) | `getCopyrightYear` + `"use cache"` / `cacheLife("max")`; build OK; ano 2026 renderizado |
| `yarn lint` | **PASS** | Reexecutado — exit 0 |
| `yarn build` | **PASS** | Reexecutado — Next 16.5.0; rotas `/`, `/pt`, `/en`, cases |
| DoD Reviewer independente | **PASS** | MCP + lint/build + smoke CDP nesta sessão |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `Footer` em `src/components/portfolio/portfolio.tsx` + `.footer` em `src/styles.css` @ `91ca9ee…`.

| Aspecto | Lovable | Next |
|---|---|---|
| Root | `<footer className="container footer">` | `<Container as="footer" className="footer">` (`layout-container`) |
| Brand + subtítulo | Brand + `<p>Mobile Developer / Software Engineering</p>` | Idem |
| Copyright | `© {new Date().getFullYear()} Ramon Dias` + `rights` | Idem via `getCopyrightYear` (Cache Components) |
| CTA | `Button outline icon` + `a href="#main"` + `aria-label`/`title` = `top` | Idem |
| Desktop CSS | gap 24 / pad 36 / brand 99 / span margin auto+35 | Idem em `@media (min-width: 37.5rem)` |
| ≤600 | wrap; gap 25; pad 30; span `order:3` width 100%; `a` margin-left auto | Base mobile-first = mesmas regras |

---

## Smoke CDP (Reviewer)

Servidor `yarn start --port 3021` após build.

| Viewport / cenário | Resultado |
|---|---|
| 320 | wrap; order 3; brand 99; pad 30; gap 25; overflow=false |
| 599 | wrap; order 3; overflow=false |
| 600 | nowrap; order 0; gap 24; pad 36; span MR 35; overflow=false |
| 1440 | nowrap; brand 99; span ML auto (~644) / MR 35; overflow=false |
| `/pt` | “Voltar ao topo”; rights PT |
| `/en` | “Back to top”; rights EN; click → `#main` |
| `/pt/projects/mobile` | Footer + CTA presentes com case Header |

---

## Observações (não bloqueantes)

1. Boundary 1px @600: Lovable `max-width:600` ainda wrap; Next `min-width:37.5rem` já desktop — herdado do ladder mobile-first TASK-034 (igual Header/Container).
2. Ano via `"use cache"` + `cacheLife("max")` — workaround necessário com Cache Components; build OK e documentado.
3. Sem pixel-perfect vs baselines PNG nesta TASK (escopo shell Footer).
4. Metadata “Create Next App” — TASK-029.
5. Polish root layout (composição global) — TASK-018.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — Footer alinhado ao Lovable @ `91ca9ee…` (LOV-UI-022 / LOV-UX-012): Brand, copy bilíngue, back-to-top `#main`, wrap ≤600, wiring shell/cases, a11y do CTA; lint/build e smoke CDP reexecutados com sucesso. Workaround de ano Cache Components aceito (não fail).
