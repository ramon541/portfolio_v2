---
name: task-cycle
description: >-
  Orquestra o ciclo automático Developer ↔ Reviewer via Task/subagents e, no
  DONE, a skill gcp (commit+push). Use when the user types /task-cycle, attaches
  this skill, or asks to implementar/revisar uma TASK com ciclo automático no
  portfolio_v2.
---

# Ciclo automático Developer ↔ Reviewer + /gcp

## Fontes oficiais

- Workflow: `.cursor/rules/19-task-workflow.mdc`
- Commits: `.cursor/rules/20-git-commits.mdc` + skill `.cursor/skills/gcp/SKILL.md`
- Backlog: `docs/development/TASKS.md`
- Handoff: `.cursor/workflow/handoff.json`
- Hook de continuidade: `.cursor/hooks/task-cycle-stop.sh` (`stop`, `loop_limit: 5`)

**Invocar esta skill = autorização para orquestrar o ciclo** da tarefa indicada (ou a próxima elegível). Não equivale a `/gcp` por si só — o `/gcp` ocorre só após `DONE` do Reviewer.

## Limites

- Uma TASK por ciclo.
- `maxCycles = 5` (campo `cycle` no handoff; alinhado ao `loop_limit` do hook).
- Se `cycle > 5` ou status `BLOCKED`: parar, atualizar handoff/`TASKS.md`, reportar ao usuário.
- Developer **nunca** marca `DONE`. Reviewer **nunca** altera código de produto.
- Developer **não** commitá nem dá push no ciclo. Commits + push = skill `gcp` após `DONE`.

## Handoff

Criar/atualizar `.cursor/workflow/handoff.json`:

```json
{
  "taskId": "TASK-001",
  "phase": "idle",
  "cycle": 1,
  "reviewPath": "docs/development/reviews/TASK-001.md",
  "summary": "",
  "issues": [],
  "gcpDone": false
}
```

Phases: `idle` | `developing` | `awaiting_review` | `awaiting_fixes` | `approved` | `blocked`.

## Fluxo do orquestrador

1. Ler `TASKS.md` + handoff (se existir).
2. Resolver `taskId`: a pedida pelo usuário, ou a elegível (`PENDING` / `CHANGES_REQUESTED`, deps `DONE`).
3. Se `phase` já for `awaiting_review` / `awaiting_fixes` / `approved`, retomar do passo correspondente (não reiniciar do zero sem necessidade).
4. **Developer (Task `generalPurpose`, nova):** prompt com escopo da TASK, regras listadas, auditoria/Lovable, proibição de commit/push, obrigação de atualizar `TASKS.md` + handoff (`developing` → `awaiting_review` ou `blocked`).
5. Ao retornar com `awaiting_review` / `READY_FOR_REVIEW`: incrementar consciência de ciclo; lançar **Reviewer** (Task `generalPurpose` **nova**, nunca resume do Developer).
6. **Reviewer:** validação independente; gravar `docs/development/reviews/TASK-XXX.md`; atualizar `TASKS.md` + handoff.
   - `CHANGES_REQUESTED` → `phase=awaiting_fixes`, preencher `issues` com `REV-*`, `cycle += 1` se for nova rodada de correção; se `cycle > 5` → `blocked`.
   - `DONE` → `phase=approved`, `gcpDone=false`; **ler e executar** skill `gcp` no escopo da tarefa (código + review/docs); depois `phase=idle`, `gcpDone=true`, registrar hashes no `TASKS.md` se ainda faltarem.
   - `BLOCKED` → `phase=blocked`; parar.
7. Se `awaiting_fixes` e `cycle <= 5`: relançar Developer com a lista `issues` / review path.
8. Repetir até `idle`+`gcpDone`, `blocked`, ou limite.
9. Relatar ao usuário: veredito, ciclos usados, hashes do `/gcp` (se houver), bloqueios.

## Prompts mínimos aos subagents

### Developer

- Papel: Developer Agent (regra `19`).
- TASK id, objetivo, critérios, DoD, deps.
- Atualizar handoff e `TASKS.md`; **não** git commit/push.
- Retorno estruturado: status final, arquivos tocados, evidências, limitações.

### Reviewer

- Papel: Reviewer Agent (regra `19`); sessão limpa; não assumir correção.
- Diff + critérios + Lovable + rules (`21` se UI).
- Escrever review; `REV-*` com severidade.
- Em `DONE`: executar skill `gcp` e fechar handoff.
- Em `CHANGES_REQUESTED`: só documentar e handoff; não corrigir código.
- Retorno estruturado: veredito, issues, se `/gcp` rodou, hashes.

## Segurança

- Não incluir segredos no handoff.
- `/gcp` respeita exclusão de `.env`/credenciais (skill `gcp` + regra `20`).
- Não enfraquecer critérios de aceite para aprovar.
