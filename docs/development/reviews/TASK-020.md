# Review — TASK-020

**Tarefa:** Projects Section  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/features/home/components/projects.tsx` (organism Server)
- `src/styles/projects.css` + import em `src/app/globals.css`
- `src/components/layout/portfolio-shell.tsx` (Hero + Projects + stubs)
- Conteúdo: `src/content/projects.ts` + `copy[locale].projects`
- Lovable MCP: `get_project` + `read_file` `sections.tsx` / `styles.css` @ SSOT `91ca9ee99589a10381055b6a6aaf906457c3f0ae`
- Rules: `18`, `21`, `06`, `07`, `15`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | **PASS** | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Projects organism em `features/home` | **PASS** | `Projects` + `PulseDevice` / `NexusArchitecture` em `src/features/home/components/projects.tsx` |
| Grid Pulse/Nexus + ilustrações CSS+markup | **PASS** | Markup alinhado ao Lovable `Projects` (`sections.tsx`); device Pulse + nodes UI/DOMAIN/DATA; sem assets inventados |
| Links `/[locale]/projects/[slug]` (stubs) | **PASS** | hrefs `/pt\|en/projects/mobile\|engineering`; smoke `/en/projects/mobile` → stub Pulse |
| Content de `src/content` | **PASS** | `demoProjects` + `demoLabel` + `copy.projects` (PT/EN) idênticos ao Lovable |
| CSS/tokens alinhados ao Lovable | **PASS** | `projects.css` mobile-first espelha ladder Lovable; tokens `--border` / `--art-*` / `--pulse` / `--pulse-soft` / `--shadow-device` / `--muted-foreground` / `--link` |
| Wiring PortfolioShell; Hero + stubs intactos | **PASS** | `<Hero />` + `<Projects />`; stubs experience/skills/about/contact; CDP/snapshot confirmam |
| Layout via Container/Heading | **PASS** | `Container as="section" id="projects"` + shared `Heading` number 01 |
| 1 col ≤600; sem overflow; aspect preservado | **PASS** | CDP: 1 col @320/600; 2 col @601+; aspects 1.35→1.1→1.55; overflow false |
| Validar 320 / 600 / 800 / 1440 / 1920 | **PASS** | CDP Emulation nesta sessão (tabela abaixo) |
| Arquitetura (`06`/`07`/`15`) | **PASS** | Organism na feature; Server Component; CSS de seção; tokens no DS |
| `yarn lint` | **PASS** | Reexecutado nesta sessão — exit 0 |
| `yarn build` | **PASS** | Reexecutado — Next 16.5.0 Turbopack; rotas `/`, `/pt`, `/en`, cases OK |
| DoD Reviewer independente | **PASS** | MCP + lint/build + CDP/browser nesta sessão |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `Projects` em `src/components/portfolio/sections.tsx` + `.project-*` / Pulse / architecture em `src/styles.css` @ `91ca9ee…`.

| Aspecto | Lovable | Next |
|---|---|---|
| Root | `<section id="projects" className="section container">` | `<Container as="section" id="projects" className="section">` |
| Heading | 01 + label/title/description + side-note `01 — 02` | Idem via shared `Heading` |
| Cards | Pulse + Nexus (`demoProjects`) | Idem |
| Visual meta | `REACT NATIVE / EXPO` / `ARCHITECTURE / SYSTEMS` | Idem |
| Pulse UI | greeting/habits/ring bilíngues | Idem |
| Nexus | Layers/Code2/ShieldCheck → UI/DOMAIN/DATA | Idem |
| CTAs | visual link + `Ver case` / `View case` | `next/link` equivalentes |
| WebMCP | `list_displayed_projects` | Não portado (fora do escopo Next) |
| CSS strategy | Desktop-first `max-width` | Mobile-first `min-width` 601/801/1101 — bandas equivalentes |
| Scroll reveal | `data-reveal` | Adiado → TASK-028 |

---

## Smoke CDP / browser (Reviewer)

Servidor `yarn start --port 3080` após `yarn build` desta sessão. Emulation + `Runtime.evaluate`.

| Viewport | cols | gap | aspect | side-note | overflow |
|---|---|---|---|---|---|
| 320 | 1 | 35 | 1.35 | none | não |
| 600 | 1 | 35 | 1.35 | none | não |
| 601 | 2 | 20 | 1.1 | block | não |
| 800 | 2 | 20 | 1.1 | block | não |
| 1440 | 2 | 28 | 1.55 | block | não |
| 1920 | 2 | 28 | 1.55 | block | não |

EN smoke: headings “SELECTED PROJECTS” / Pulse & Nexus copy; links `/en/projects/mobile|engineering`. Case stub `/en/projects/mobile` OK.

Screenshots Reviewer: `review-projects-1920.png`, `review-projects-320.png` (browser-screenshots; métricas CDP são evidência primária de layout).

---

## Não comparado / limitações

- Sem pixel-diff lado a lado vs baselines PNG nem matriz completa 360/375/768/1100.
- Boundary 1px (`min-width` 601/801/1101 vs Lovable `max-width` inclusivo) — estratégia mobile-first (TASK-034); interiores das faixas OK.
- Scroll reveal = TASK-028; WebMCP não portado.
- Páginas de case permanecem stubs (TASK-027).
- Screenshot tool viewport ≠ Emulation ocasionalmente.

---

## Observações (não bloqueantes)

1. Gaps explícitos (35/20/28) em vez de `--grid-gap` no boundary 600 — coerente com Lovable e evita colapso para 1 col com gap errado.
2. `prefers-reduced-motion` desliga transição de hover do visual — adequado.
3. Shell filtra `projects` dos stubs via `sectionIds.filter` — Hero permanece intacto.

---

## Issues

Nenhuma (REV-* vazio).

---

## Veredito

**DONE** — Projects fiel ao Lovable @ `91ca9ee…` (grid Pulse/Nexus, copy, links de case, tokens/CSS); feature `home` + wiring no PortfolioShell; responsivo 1 col ≤600 e aspects sem overflow verificados por CDP; lint/build OK; reveal/WebMCP/cases completos deferidos corretamente. `/gcp` autorizado pelo workflow.
