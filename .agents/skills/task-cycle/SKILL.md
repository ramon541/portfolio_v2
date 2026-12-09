---
name: task-cycle
description: >-
  Orquestra Developer ↔ Reviewer (+ QA opcional) e $gcp no DONE, com modos
  individual/next/all/batch/status/resume. Use ao receber $task-cycle ou um
  pedido para automatizar o backlog de TASKS.md.
---

# Ciclo automático Developer ↔ Reviewer + $gcp

## Fontes oficiais

- Workflow: `.cursor/rules/19-task-workflow.mdc`
- Commits: `.cursor/rules/20-git-commits.mdc` + skill [gcp](../gcp/SKILL.md)
- Backlog (SSOT): `docs/development/TASKS.md`
- Handoff (tarefa atual): `.cursor/workflow/handoff.json`
- Run state (execução multi-tarefa): `.cursor/workflow/run-state.json`
- Agentes Codex: `.codex/agents/task-*.toml`

Use o estado compartilhado com o Cursor em apenas uma sessão por vez. No Codex, a orquestração continua no mesmo turno. Siga esta skill para delegação e execução quando a regra 19 mencionar ferramentas específicas do Cursor.

Use o modo solicitado pelo usuário. A invocação explícita de um modo de execução autoriza o ciclo completo, incluindo `$gcp` após `DONE` independente. `status` é somente leitura. Para pedidos que só mencionem o ciclo, preserve o escopo e a autorização do pedido.

A sessão que recebe `$task-cycle` atua como **Orchestrator**. Use subagentes Codex novos e separados, aguarde cada resultado e feche os concluídos para liberar vagas. Confirme que a sessão permite delegar antes de iniciar um modo de execução. Se a delegação estiver indisponível, reporte o bloqueio e preserve a revisão independente.

## Modos

Use o argumento após `$task-cycle` ou o modo equivalente pedido em texto. Sem argumento, use `next`. Valide `batch N` com inteiro positivo e `all --max N` com inteiro não negativo antes de alterar o estado.

| Invocação | Modo | Comportamento |
|---|---|---|
| `$task-cycle TASK-0XX` ou `$task-cycle 26` | `single` | Só essa tarefa (deps devem estar `DONE`) |
| `$task-cycle next` | `next` | Uma elegível (prioridade + caminho crítico) |
| `$task-cycle all` | `all` | Loop sequencial até esgotar elegíveis (default `maxTasks=0` = sem teto) |
| `$task-cycle batch N` | `batch` | Até **N** tarefas concluídas com sucesso |
| `$task-cycle status` | `status` | Relatório; **sem** alterar código/produto |
| `$task-cycle resume` | `resume` | Reconciliar handoff/run-state/TASKS/git e continuar se seguro |

Aliases de id: `24` → `TASK-024`, `TASK-024` → `TASK-024`.

### Limites padrão

| Limite | Default | Onde |
|---|---|---|
| Correções Developer↔Reviewer por tarefa | **3** (`cycle` / `maxCorrectionCycles`) | handoff + run-state |
| Tarefas por execução `all` | **0** = sem teto (`maxTasks`) | run-state |
| Tarefas por execução `batch N` | **N** (`maxTasks`) | run-state |

- `all` usa `maxTasks=0` (sem teto): processa **todas** as elegíveis em sequência até backlog esgotado, bloqueio ou abort. Ainda respeita `maxCorrectionCycles` e condições de parada.
- Teto opcional em `all`: `$task-cycle all --max 12` limita a 12 tarefas nesta execução; `--max 0` reforça “sem teto”.
- `batch N` sempre tem teto N (não confundir com `all`).
- Se a última tentativa permitida ainda exigir correções: `BLOCKED`, registrar motivo, **não** enfraquecer critérios.
- Sequencial por padrão. Paralelismo só com deps OK, arquivos sem conflito e coordenação de `TASKS.md` — **não** habilitar por padrão.

## Elegibilidade (seleção)

1. Preferir `CHANGES_REQUESTED` / handoff `awaiting_fixes` da tarefa atual.
2. Depois `PENDING` com **todas** as deps `DONE`.
3. Ordenar: prioridade `P0` antes de `P1`/`P2`; em empate, menor ID numérico (caminho crítico natural).
4. Ignorar `DONE`, `BLOCKED` (salvo resume explícito), canceladas.
5. Inicie uma nova TASK se não houver handoff anterior ou se ele estiver `idle` com `gcpDone=true`. Para fases restantes, use `resume` ou continue o ciclo corrente.

## Run state

Arquivo: `.cursor/workflow/run-state.json` (exemplo: `run-state.example.json`).

```json
{
  "active": true,
  "runId": "2026-12-05T01:30:00Z",
  "mode": "all",
  "maxTasks": 0,
  "maxCorrectionCycles": 3,
  "tasksCompletedThisRun": 0,
  "tasksAttempted": ["TASK-026"],
  "currentTaskId": "TASK-026",
  "stopReason": null,
  "startedAt": "...",
  "updatedAt": "...",
  "lastCompletedTaskId": null,
  "nextExpected": "developing",
  "notes": "all: maxTasks=0 (sem teto); batch N usaria maxTasks=N"
}
```

- Preserve campos que pertençam ao Cursor ao atualizar o JSON compartilhado. Na primeira execução, use os exemplos em `.cursor/workflow/` como schemas, preenchendo os valores do novo run.
- Não duplicar o backlog: status oficial só em `TASKS.md`.
- Ao encerrar uma execução, registre `stopReason`, `updatedAt` e `active=false`. Consultar `status` não altera arquivos.

## Handoff (por tarefa)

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

`cycle` = tentativa de correção (1..maxCorrectionCycles). Se `cycle > maxCorrectionCycles` → `blocked`.

## Fluxo do Orchestrator (uma tarefa)

1. Validar deps + limites do run.
2. Handoff `developing`; TASK `IN_PROGRESS`.
3. **Developer** — novo subagente `task-developer`. Proibido commit/push.
4. Se `awaiting_review` → novo subagente `task-reviewer`. Use uma sessão independente em cada rodada.
5. Se o DoD exigir QA especializado, delegue a `task-qa` após a implementação e envie seus achados ao Reviewer.
6. Reviewer:
   - `CHANGES_REQUESTED` → `awaiting_fixes`, `issues`, `cycle += 1` se nova rodada; se excedeu → `blocked`.
   - `DONE` → `approved` → o orquestrador lê e executa [gcp](../gcp/SKILL.md) → `idle` + `gcpDone=true`; incrementar `tasksCompletedThisRun`.
   - `BLOCKED` → parar run (`active=false`, `stopReason`).
7. Evidência real obrigatória (lint/build/testes/visual quando aplicável). Relato verbal ≠ evidência.

## Multi-tarefa (`next` / `batch` / `all`)

Após `idle` + `gcpDone=true`:

1. Se `mode=next` → encerrar run (`active=false`), reportar.
2. Se `batch` (ou `all` com teto) e `maxTasks > 0` e `tasksCompletedThisRun >= maxTasks` → encerrar (`stopReason=max_tasks`). Com `maxTasks=0` (default de `all`) **não** encerrar por cota.
3. Senão, selecionar próxima elegível; se nenhuma → encerrar (`stopReason=backlog_exhausted`).
4. Continuar no mesmo turno enquanto o modo solicitado permitir.

**Não** executar o backlog automaticamente só por configurar o workflow — só quando o usuário invocar o modo.

## status

Ler `TASKS.md` (tabela de progresso + pendentes elegíveis), `handoff.json`, `run-state.json`, `git status -sb`. Reportar sem editar produto. Pode sugerir o próximo `taskId`.

## resume

1. Comparar handoff ↔ TASKS ↔ git (working tree / último gcp).
2. Preserve a cota e a contagem da execução retomada. Se houver commits locais feitos antes de uma falha de push, verifique o que já foi commitado e conclua apenas a etapa pendente.
3. Se inconsistente (ex.: TASK `DONE` mas handoff `developing`): corrigir estado operacional para o mais seguro (não marcar `DONE` sem review+gcp).
4. Se mid-cycle (`awaiting_review` / `awaiting_fixes` / `approved` com `gcpDone=false`): retomar o passo correspondente.
5. Se o run retomado ainda tiver cota: continuar próxima elegível.
5. Nunca presumir sucesso de operação abortada.

## Condições de parada

Parar e reportar motivo quando:

- Sem elegíveis / backlog esgotado
- `maxTasks` atingido (somente se `maxTasks > 0`)
- `maxCorrectionCycles` atingido / `BLOCKED`
- Deps bloqueadas; refs SSOT indisponíveis; credenciais; deps não autorizadas
- Conflito git / mudanças inesperadas fora do escopo
- Decisão humana (visual/arquitetura)
- Usuário abortou
- Erro de infraestrutura

## Git

- Commits/push **somente** via skill `gcp` após `DONE` (autorização do ciclo).
- Formato regra `20`; sem `Co-authored-by` de agentes; limpar antes do push.
- Não incluir arquivos fora do escopo; não sobrescrever trabalho alheio do usuário.
- Push não é ad hoc: só pelo caminho `gcp` autorizado.

## Prompts mínimos

### Developer

Papel Developer; TASK id, objetivo, critérios, DoD, deps; atualizar TASKS+handoff; sem commit/push; retorno estruturado.

### Reviewer

Papel Reviewer; sessão limpa; diff+critérios+regras do projeto; review file; `REV-*`; devolver o veredito ao orquestrador para `gcp`; sem editar produto para “passar”.

### QA (opcional)

Somente checks especializados; retorno para o Reviewer; read-only; não marca `DONE`.

Antes de avançar ou encerrar, confira os [quality gates e motivos de parada](references/workflow.md). Mantenha segredos fora do estado e do handoff.
