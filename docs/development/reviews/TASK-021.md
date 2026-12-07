# Review — TASK-021

**Tarefa:** Projects Section (CineMap / Terra Valor)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-07  
**Tentativa:** 2  
**Resultado:** DONE

---

## Escopo revisado

- Correção ciclo 2 / REV-001: `docs/development/baselines/light/projects-1440.png` e `dark/projects-1440.png`
- Revalidação DoD baselines + smoke critérios já PASS na tentativa 1 (sem diff de produto no ciclo 2)
- Baselines mobile: `light/projects-390.png` (566×834)
- Rules: `01`, `15`, `18`, `19`, `21`
- SSOT Lovable: project `cd23562f-…`, commit `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Sem Pulse/Nexus | PASS | Mantido ciclo 1; CDP `:3560` texto seção sem Pulse/Nexus; `grep` src sem matches |
| Nota corporativa só em review | PASS | CDP private note visível; ciclo 1 PASS |
| Lista CineMap / Terra Valor alternada | PASS | CDP 1440: cine copyLeft 161 / figLeft 631; terra figLeft 161 / copyLeft 819; grid 12×70px |
| Status honesto | PASS | CDP: “Estado de implementação a confirmar” |
| Navegação cases | PASS | Links `/pt/projects/{cinemap,terra-valor}` no DOM; ciclo 1 HTTP 200 |
| Tokens light/dark | PASS | CDP light bg `#f7f7f7` / primary `#0369a1`; dark bg `#101010` / `#22d3ee` |
| Responsivo 320 / 390 | PASS | Mantido ciclo 1; `projects-390.png` 566×834 |
| Lint/build | PASS | Ciclo 1 Reviewer: `yarn lint`/`yarn build` exit 0; ciclo 2 sem alteração de produto |
| Baselines DoD (visual desktop) / **REV-001** | PASS | `file`/`identify`: light+dark `projects-1440.png` = **1440×900** (antes 566×834); thirds MD5 distintos (não tile mobile); `projects-390` 566×834 |

---

## Evidências (Reviewer — tentativa 2)

- Disco: `file`/`identify` → `light/projects-1440.png` e `dark/projects-1440.png` PNG **1440×900** RGB; `light/projects-390.png` **566×834**.
- Análise de pixels: left–right MSE alto (~1600); hashes dos terços horizontais distintos (`a2dc…` / `89a7…` / `ead6…`) — não é captura mobile tiled.
- Produção: `http://localhost:3560` (build existente).
- CDP Emulation 1440×900: `#projects` 2 entries; grid `70px`×12; CineMap copy←fig; Terra Valor fig←copy; padding `72px 48px 96px`; sem Pulse/Nexus; status + private note.
- Tokens: dark `#101010` / `#22d3ee`; light `#f7f7f7` / `#0369a1`.

---

## Issues

Nenhuma aberta. **REV-001** resolvida (baselines desktop 1440×900 válidas).

### Histórico — REV-001 (ciclo 1, fechada)

Baselines `*-projects-1440.png` eram **566×834** (banda mobile). Developer regenerou via CDP `Emulation.setDeviceMetricsOverride` + `Page.captureScreenshot`.

---

## Veredito

**DONE** — REV-001 corrigida; DoD de baselines Projects atendido; critérios obrigatórios PASS com evidência. Prosseguir `/gcp` (feat + baselines + docs/review/TASKS/workflow).
