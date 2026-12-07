# Review — TASK-020

**Tarefa:** Hero Section  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-07  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `HeroSection` + `PortfolioHome` (stubs `#projects`…`#contact` para CTAs/nav)
- CSS `hero.css` mobile-first + art shell em `graphics.css` (TASK-014)
- Montagem home `/` `/pt` `/en`; import em `globals.css`
- Critérios: Copy PT/EN · Compactação mobile (~390×841, início projetos visível) · Tokens/marca
- DoD: Baselines hero + CDP
- Rules: `01`, `11`, `15`, `18`, `21`
- SSOT Lovable MCP: project `cd23562f-…`, `latest_commit_sha` = `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`; `home.tsx` hero + `styles.css` confirmados

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Copy PT/EN | PASS | CDP `/pt`: eyebrow/CTAs/scroll PT; CDP `/en`: `SOFTWARE ENGINEERING · MOBILE`, `Explore my work`, `Get in touch`, `Explore the work`; content.ts alinhado ao Lovable |
| Compactação mobile (~390×841) | PASS | CDP 390×841: `projectsTop` 778.34 &lt; 841 (`projectsVisible=true`); art 128 / overflow hidden; lines 340×280; role 26px; sem overflow-x |
| Tokens/marca | PASS | Dark: bg `rgb(16,16,16)`, `--primary`/`--accent-text` `#22d3ee`; Light: bg `rgb(247,247,247)`, primary/accent-text `#0369a1`; `name-period` / role / WA usam tokens semânticos |
| Parity estrutural Lovable hero | PASS | MCP `home.tsx` @ SSOT: eyebrow+marker, `#hero-title`+period, role/specialty/description, CTAs editorial, WA/resume condicionais, EvolutionLines+signature, focus+scroll — espelhado em `hero-section.tsx` |
| Responsivo 320 / 1440 | PASS | CDP 320: art 112, role 24px, CTA full-width, scroll span `none`; CDP 1440: grid `616px 440px` (~7/5), art 460, role 28px, lines+signature visíveis |
| WhatsApp condicional | PASS | Com `NEXT_PUBLIC_WHATSAPP_E164`: link `wa.me/…`; código `{whatsAppHref ? … : null}` + `getContactHref` |
| Lint/build | PASS | Reviewer: `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0) |
| Baselines + DoD | PASS | `docs/development/baselines/{dark,light}/hero-390.png`, `light/hero-1440.png` presentes; CDP independente confirma métricas |

---

## Evidências (Reviewer)

- Lovable MCP `get_project` + `read_file` `src/components/portfolio/home.tsx` + `src/styles.css` hero @ `ba27f721…`.
- Servidor Reviewer: `NEXT_PUBLIC_WHATSAPP_E164=… yarn start --port 3521`.
- CDP 390×841 dark: projectsTop≈778, artH=128, lines 340×280, roleFs=26px, WA `wa.me`, eyebrow PT.
- CDP light tokens: bg `#f7f7f7`, primary/accent-text `#0369a1`.
- CDP 320: artH=112, roleFs=24px, ctaFullWidth=true, scrollDisplay=none.
- CDP 1440: twoColumn, artH=460, roleFs=28px, linesVisible=true.
- CDP `/en`: copy EN nos CTAs/eyebrow/specialty/description/scroll.
- Arquitetura: feature `features/portfolio/components`; RSC (sem `"use client"`); tokens via CSS vars; EvolutionLines de TASK-014.

---

## Issues

Nenhuma.

### Observações (não bloqueantes)

- Baseline `dark/hero-1440.png` ausente — cobertura desktop via CDP + baseline light 1440; regressão visual ampla fica em TASK-032.
- `PortfolioHome` co-localizado em `hero-section.tsx` com stubs de seção — pragmático até TASK-021–025.

---

## Veredito

**DONE** — Hero em parity com Lovable `PortfolioHome` @ ba27f721…: copy PT/EN, compactação mobile (projetos no viewport ~390×841), tokens light/dark da marca, Evolution Lines/CTAs/WhatsApp/scroll; lint/build e CDP/baselines OK.
