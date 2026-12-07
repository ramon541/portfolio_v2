# Review — TASK-027

**Tarefa:** Remover UI legada v1  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-07  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- Remoções: `src/components/shared/{scaffold-placeholder,header-smoke,preferences-smoke,graphics-smoke,layout-smoke,routes-smoke,brand-smoke,editorial-primitives-smoke}.tsx`
- `src/components/layout/footer.tsx` (`data-smoke` removido)
- `src/styles/base.css` (comentário scaffold)
- Confirmação: ausência Pulse/Nexus/AI/Skills/tokens mortos v1 em `src/`
- Rules: `01`, `18`, `19`, `20`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Sem imports mortos | PASS | `rg` imports smoke/scaffold = 0; 8 arquivos `*smoke*`/`scaffold*` inexistentes sob `src/`; `yarn build` TypeScript OK |
| Build limpo | PASS | `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0) |
| DoD Review remove + build | PASS | Diff −386 linhas (8 deletes + footer/base); rotas build = home + cases `cinemap`/`terra-valor` apenas |

---

## Evidências (Reviewer — independente)

### Remoção / ausência legada
- `git status`: 8 deletes em `src/components/shared/*smoke*` + `scaffold-placeholder.tsx`; footer sem `data-smoke="footer"`; `base.css` sem “scaffold”.
- `rg` em `src/` (`Pulse|Nexus|Skills|scaffold-smoke|*-smoke|data-smoke|ai-band`): **0 matches**.
- `find`/`Glob` `*smoke*` / `*scaffold*` sob `src/`: **0 arquivos**.
- `Stack` restante = primitive DS (`src/components/layout/stack.tsx`, TASK-013) — não seção Skills/Stack v1; copy “Full Stack” em content é conteúdo Lovable, não UI legada.
- Arquivo `docs/archive/rewrite-v1/` intocado (correto).

### Lint / build
- `yarn lint` → exit **0**
- `yarn build` → exit **0**; rotas: `/`, `/[locale]`, `/[locale]/projects/[slug]` (cinemap/terra-valor); sem rotas Pulse/Nexus.

---

## Issues

Nenhum.

---

## Limitações

- `Stack` layout ainda sem consumidor de produto (fora do escopo; DS válido).
- Histórico v1 em `docs/archive/` permanece de propósito (não-SSOT).

---

## Veredito

**DONE** — critérios obrigatórios PASS com evidência independente no ciclo 1. Prosseguir `/gcp`.

---

## Próximo estado

- Status TASKS: `DONE`
- Próxima elegível sugerida: **TASK-028** (deps 020–026)
