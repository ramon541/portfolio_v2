# TASKS — Portfólio Ramon Dias (Next.js) · rewrite-v2

**Projeto Next:** `portfolio_v2`  
**Branch:** `rewrite-v2`  
**Referência Lovable:** _pendente — novo protótipo em criação_  
**Commit SSOT:** _a definir_  
**Auditoria:** [LOVABLE-AUDIT.md](./LOVABLE-AUDIT.md)  
**Reset:** [SSOT-RESET.md](./SSOT-RESET.md)  
**Arquivo v1:** [docs/archive/rewrite-v1/](../archive/rewrite-v1/)  
**Reviews:** [reviews/](./reviews/)  
**Workflow:** `.cursor/rules/19-task-workflow.mdc`  
**Ciclo automático:** `.cursor/skills/task-cycle/SKILL.md` · handoff `.cursor/workflow/handoff.json` · run-state `.cursor/workflow/run-state.json`

---

## Instruções de utilização

1. **Ciclo (`/task-cycle`):** Orchestrator delega Developer → `READY_FOR_REVIEW` (sem commit) → Reviewer independente → `DONE` ou `CHANGES_REQUESTED`. Max **3** ciclos de correção por tarefa.  
2. **Modos:** `TASK-0XX` \| `next` \| `all` (sem teto; todas em sequência) \| `batch N` \| `status` \| `resume` (ver skill).  
3. **Aprovação:** só o Reviewer marca `DONE`; em seguida skill `gcp`.  
4. Não reutilizar IDs; não renumerar; não enfraquecer critérios.  
5. Progresso = `DONE` / total de tarefas ativas (não canceladas).  
6. Não dispare `all`/`batch` só por existir o workflow — só sob invocação explícita.  
7. **SSOT visual:** só o novo Lovable + manual da marca. O arquivo v1 e o código UI legado **não** são referência de fidelidade.

### Papéis

| Papel | Responsabilidade |
|---|---|
| Orchestrator | Seleção de TASK, limites, handoff/run-state, delegação |
| Planner | Auditoria, backlog, dependências |
| Developer | Implementação (Task/subagent; sem commit no ciclo) |
| Reviewer | Aprovação independente + `/gcp` no `DONE` |
| QA (opcional) | Validação especializada sob demanda; não aprova |

### Status permitidos

`PENDING` · `IN_PROGRESS` · `READY_FOR_REVIEW` · `IN_REVIEW` · `CHANGES_REQUESTED` · `BLOCKED` · `DONE`

### Critérios globais de aceite

- Fidelidade ao Lovable (commit SSOT) quando a tarefa for visual/funcional.  
- Cursor Rules do projeto respeitadas (incl. `21-responsive-design` em UI).  
- Sem deps/versões sem autorização.  
- Sem inventar conteúdo/marca/assets.  
- Verificações declaradas = realmente executadas.  
- **UI responsiva:** funcionar desde 320 CSS px; adaptar intermediários; sem overflow horizontal involuntário; evidências das viewports; Reviewer independente para `DONE`.

---

## Resumo de progresso

| Métrica | Valor |
|---|---|
| Total ativas | 0 |
| PENDING | 0 |
| IN_PROGRESS | 0 |
| READY_FOR_REVIEW | 0 |
| IN_REVIEW | 0 |
| CHANGES_REQUESTED | 0 |
| BLOCKED | 0 |
| DONE | 0 |
| Conclusão | **—** |

*Preencher após a auditoria do novo protótipo.*

---

## Índice

| ID | Título | Fase | Prioridade | Deps | Status |
|---|---|---|---|---|---|
| — | _(backlog vazio — aguardando LOVABLE-AUDIT)_ | — | — | — | — |

### Caminho crítico (previsto)

`Auditoria Lovable → Assets/tokens → Layout/chrome → Seções → Qualidade/validação visual`

---

## Impedimentos

| ID | Descrição | Status |
|---|---|---|
| IMP-SSOT-001 | Novo protótipo Lovable ainda em criação; sem commit SSOT nem URL estável | Aberto |
| IMP-SSOT-002 | Manual da marca ainda não vinculado no repositório | Aberto |

---

## Decisões

| ID | Decisão | Status |
|---|---|---|
| DEC-V2-001 | Manter stack e arquitetura Feature-Based da `rewrite`; reiniciar apenas SSOT visual/UI | Aprovado (2026-12-06) |
| DEC-V2-002 | Arquivar backlog/reviews/baselines v1 em `docs/archive/rewrite-v1/` | Aprovado (2026-12-06) |

---

## Histórico

| Data | Evento |
|---|---|
| 2026-12-06 | Reset de SSOT na branch `rewrite-v2`; arquivo v1 criado; backlog zerado |
