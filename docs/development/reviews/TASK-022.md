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
- SSOT Lovable: `src/components/portfolio/home.tsx` + `.experience-band` em `src/styles.css` @ `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`
- Rules: `01`, `15`, `18`, `19`, `20`, `21` · IMP-V2-004

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Sem inventar empresa/datas | PASS | `professionalExperience = []`; live `verifiedH3=[]`; `companyMentions=[]` (sem empresa/`YYYY-MM`) |
| Contribuições do content | PASS | Path/items de `getContent(locale).experience`; PT «Estágio → Desenvolvimento Mobile Pleno» + 3 items; EN «Internship → Mid-level Mobile Development» + 3 items |
| Pending note se sem verified | PASS | `.pending-note` com `isReview()` (default `mode: "review"`); copy PT/EN de `experience.pending` |
| Stub `#experience` removido | PASS | Live: `data-section-stub=experience` ausente; `#experience.experience-band` + `data-section=experience` |
| Layout responsivo live | PASS | Chromium `:3680` 1440: grid `426.656px 597.344px` (~5/7), pad 96; 390: 1-col `350px`, pad 64; `overflowX=false` |
| Tokens light/dark | PASS | light primary/accent `rgb(3,105,161)` / band `rgb(237,237,237)`; dark `rgb(34,211,238)` / `rgb(36,36,36)` |
| Lint / build | PASS | `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0) |
| Baselines DoD visual | PASS | `identify` light+dark `experience-1440.png` **1440×900**; `experience-390.png` **390×844**; anti-tile mse@566 light **578.4** / dark **491.3** (thirds MD5 distintos); visual/OCR: EXPERIÊNCIA + path + 01–03 + pending (não tile mobile) |
| Paridade Lovable | PASS | Markup/CSS alinhados ao SSOT (band secondary, grid 5/7, path+contributions, pending só review) |

---

## Issues

Nenhum aberto.

---

## Evidências (Reviewer)

### Produto (revalidação independente)
- Chromium headless + viewport Emulation `:3680` `/pt` `/en` light/dark (stash de WIP TASK-023 para build limpo do HEAD).
- Qualitativa: path + 3 contributions; `verifiedH3=[]`; stub experience removido.
- Expertise/about stubs mantidos no HEAD revisado.

### Baselines
- `light|dark/experience-1440.png` 1440×900; `light|dark/experience-390.png` 390×844.
- Anti-tile confirmado (mse@566 ≫ 0; layout desktop 2 colunas visível).

### Fora de escopo (não commitados neste gcp)
- Leftovers não relacionados: `dark/contact-390.png`, `dark/hero-1440.png`, `dark/projects-390.png`.
- WIP TASK-023 (expertise) não faz parte deste veredito.

### /gcp
- Já executado e pushed: `a492f00` (feat), `2551227` (baselines), `e1bf5a3` (review), `899864b` (progresso), `5b432fb` (run-state), `0a1c487`/`89b334a` (hashes), `5ff90b4` (revalidação). Mensagens sem `Co-authored-by` em `origin/rewrite-v2`.

---

## Veredito

**DONE** — critérios obrigatórios PASS com evidência independente. `/gcp` do escopo TASK-022 já concluído no remote.
