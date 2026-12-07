# Review — TASK-022

**Tarefa:** Experience Section  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-07  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/features/portfolio/components/experience-section.tsx`
- `src/styles/components/experience.css`
- Wire em `PortfolioHome` (`hero-section.tsx`) + import `globals.css`
- Baselines `docs/development/baselines/{light,dark}/experience-{390,1440}.png`
- Modelo `src/features/portfolio/experience.ts` (sem popular entradas)
- SSOT Lovable: experience-band @ `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`
- Rules: `01`, `18`, `19`, `20`, `21`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Sem inventar empresa/datas | PASS | `professionalExperience = []`; `verifiedExperience()` → []; UI qualitativa sem `h3` de cargo verificado; company só no branch verified (não renderizado) |
| Contribuições do content | PASS | Path/items/pending de `getContent(locale).experience`; live PT path «Estágio → Desenvolvimento Mobile Pleno»; EN «Internship → Mid-level Mobile Development»; 3× `.experience-item` |
| Pending note se sem verified | PASS | `.pending-note` presente com `isReview()` (modo review ativo); copy PT/EN de `experience.pending` |
| Stub `#experience` removido | PASS | Live: `data-section-stub=experience` ausente; `#experience.experience-band` presente |
| Layout responsivo live | PASS | CDP `:3670` 1440: grid `426.656px 597.344px` (~5/7), pad 96; 390: 1-col `350px`, pad 64; `overflowX=false` |
| Tokens light/dark | PASS | light primary `#0369a1` / band `rgb(237,237,237)`; dark `#22d3ee` / `rgb(36,36,36)` |
| Lint / build | PASS | `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0) |
| Baselines DoD visual | PASS | `identify` light+dark `experience-1440.png` **1440×900**; `experience-390.png` **390×844**; anti-tile mse@566 ≈1105 / 937; thirds MD5 distintos; OCR EXPERIÊNCIA + path + contribuições |

---

## Issues

Nenhum aberto.

---

## Evidências (Reviewer)

### Produto
- Chromium Playwright + CDP `:3670` `/pt` `/en` light/dark.
- Qualitativa: path + 3 contributions; `verifiedH3=[]`.
- Stub experience removido; expertise/about stubs mantidos.

### Baselines
- `light|dark/experience-1440.png` 1440×900; `light|dark/experience-390.png` 390×844.
- Hero/projects/contact `*-1440` intactos (dims conferidas).

### Fora de escopo (não commitados neste gcp)
- Untracked pré-existentes: `dark/contact-390.png`, `dark/hero-1440.png`, `dark/projects-390.png` — fora do escopo TASK-022.

---

## Veredito

**DONE** — critérios obrigatórios PASS com evidência independente. Autorizado `/gcp` do escopo TASK-022.
