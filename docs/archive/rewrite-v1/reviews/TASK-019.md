# Review — TASK-019

**Tarefa:** Hero Section  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/features/home/components/hero.tsx` (organism Server)
- `src/features/home/components/hero-social.tsx` (client boundary social PendingButtons)
- `src/components/shared/social-icons.tsx` (Github/Linkedin Lucide 0.x paths)
- `src/components/shared/pending-button.tsx` (`icon` tipado `ComponentType<SVGProps>`)
- `src/styles/hero.css` + import em `src/app/globals.css`
- `src/components/layout/portfolio-shell.tsx` (Hero + stubs)
- Lovable MCP: `get_project` + `read_file` `sections.tsx` / `styles.css` @ SSOT `91ca9ee99589a10381055b6a6aaf906457c3f0ae`
- Preview público: `bilingual-work-and-wonder.lovable.app/pt` (copy/CTAs/social parity)
- Rules: `18`, `21`, `06`, `07`, `15`, `05`, `04`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | **PASS** | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Hero organism em `features/home` | **PASS** | `Hero` + `HeroSocial` sob `src/features/home/components/` |
| Copy / CTAs / social pending / identity-scene / hero-bottom | **PASS** | Markup alinhado ao Lovable `Hero` (`sections.tsx` L77–140); copy via `copy[locale]`; Pending CTAs; Brand `mark`; bottom foot+principles+scroll |
| CSS/tokens alinhados ao Lovable | **PASS** | `hero.css` mobile-first espelha ladder Lovable (≤360 / ≥360 / ≥600 / ≥800 / ≥1100 / ≥1600); tokens `--muted-foreground` / `--primary` / `--grid-line` / `--scene-blue` / `--border` / `--hero-action-height` / `--font-mono` |
| Wiring PortfolioShell; stubs intactos | **PASS** | `<Hero />` antes de `sectionIds` stubs TASK-015; snapshot: projects/experience/skills/about/contact stubs |
| PendingButton + Brand reuso | **PASS** | Resume + GitHub/LinkedIn PendingButton; Brand monogram; smoke `role=status` → “Currículo ainda não disponibilizado.” |
| Animações adiadas (TASK-028) | **PASS** | Sem `editorial-entry` / `identity-entry` / `orbit-entry`; paridade estática preservada |
| Sem overflow/corte tipografia/CTAs em 320 | **PASS** | CDP @320: `docOverflow=false`, `ctaCut=false`, `h1Overflow=false`, h1 38px, scene 150px, stack `block` |
| Reorg colunas ≤600 / ≥1600 | **PASS** | @599 `display:block`; @600 `1.2fr 0.8fr`; @1600 pad 90 / gap 50 / h1 72 / scene 460 / bottom MT 70 |
| Identity-scene / hero-bottom sem overlap indevido | **PASS** | CDP overlap=false em 320/599/600/800/1100/1440/1600; scene inView + monogram `/brand/ramon-monogram.svg` @1600 |
| Arquitetura (`06`/`04`/`05`) | **PASS** | Organism na feature; Server Component; client só `HeroSocial` + PendingButton; Container `as="section"` |
| `yarn lint` | **PASS** | Reexecutado nesta sessão — exit 0 |
| `yarn build` | **PASS** | Reexecutado — Next 16.5.0 Turbopack; rotas `/`, `/pt`, `/en`, cases OK |
| DoD Reviewer independente | **PASS** | MCP + lint/build + CDP/browser nesta sessão |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `Hero` em `src/components/portfolio/sections.tsx` + `.hero*` / `.identity-scene*` em `src/styles.css` @ `91ca9ee…`.

| Aspecto | Lovable | Next |
|---|---|---|
| Root | `<section className="hero container">` | `<Container as="section" className="hero">` → `layout-container` + `.hero` |
| Eyebrow / hello / h1 / intro | Idênticos (copy + markup) | Idem; `produto.` / 3ª linha em `<span>` primary |
| CTAs | Button lg `#projects` + PendingButton currículo | Idem (`ArrowUpRight` + `aria-hidden`) |
| Social | PendingButton GitHub/LinkedIn + lucide brand icons | Idem; ícones em `social-icons.tsx` (lucide 1.x removeu brands) |
| Identity-scene | RD/001, axes, plus, orbit, Brand mark, platforms, caption, 23°/46° | Idem |
| Hero-bottom | foot[0] / principles / scroll+ArrowDown | Idem; principles ocultos &lt;1100 |
| CSS strategy | Desktop-first `max-width` | Mobile-first `min-width` (regra `21` / TASK-034) — bandas equivalentes; boundary 1px nos exatos 600/800/1100/1600 |
| Animações entrada | editorial/identity/orbit | Adiadas → TASK-028 |

---

## Smoke CDP / browser (Reviewer)

Servidor `yarn start --port 3055` após `yarn build` desta sessão. Emulation + `Runtime.evaluate`.

| Viewport | grid | h1 | scene | principles | overflow | overlap scene↔bottom |
|---|---|---|---|---|---|---|
| 320 | block | 38 | 150 | none | não | não |
| 599 | block | 43 | 150 | none | não | não |
| 600 | 1.2/0.8 | 44 | 340 | none | não | não |
| 800 | 1.25/1 + gap 26 | 52 | 420 | none | não | não |
| 1100 | desktop | 64 | 420 | visível | não | não |
| 1440 | desktop | 64 | 420 | visível | não | não |
| 1600 | gap 50 | 72 | 460 | visível | não | não |

Pendências de UI: PendingButton currículo → `role=status` com copy Lovable. Light/dark smoke via theme toggle. Preview Lovable `/pt`: mesma headline/CTAs/social pending.

Screenshots Reviewer: `review-hero-320.png`, `review-hero-1600.png`, `review-hero-1440-light.png` (browser-screenshots).

---

## Não comparado / limitações

- Sem pixel-diff lado a lado vs baselines PNG 375/768/1440 nem matriz completa 360/375/768/1920.
- Boundary 1px (`min-width` vs Lovable `max-width`) nos exatamente 600/800/1100/1600 — herdado da estratégia mobile-first (TASK-034); interiores das faixas OK.
- Animações hero = TASK-028.
- Screenshot tool viewport ≠ Emulation ocasionalmente; métricas CDP são a evidência primária de layout.

---

## Observações (não bloqueantes)

1. `HeroSocial` isola o client boundary para passar ícones a PendingButton (Server Components não passam function components) — correto (`04`/`05`).
2. `main` com `overflow-x-clip` no shell = parity Lovable (`styles.css` base `main`).
3. Stack/AI ausentes do shell — coerente com `sectionIds`/nav atuais (stubs só seções navegáveis).

---

## Issues

Nenhuma (REV-* vazio).

---

## Veredito

**DONE** — Hero pixel-faithful estático ao Lovable @ `91ca9ee…` (copy, CTAs, social pending, identity-scene, hero-bottom); feature `home` + tokens/CSS; responsivo 320/stack/hero-large e sem overlap verificados por CDP; lint/build OK; animações deferidas corretamente. `/gcp` autorizado pelo workflow.
