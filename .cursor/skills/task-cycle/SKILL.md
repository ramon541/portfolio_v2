---
name: task-cycle
description: >-
  Orquestra Developer ↔ Reviewer (+ QA opcional) e /gcp no DONE, com modos
  individual/next/all/batch/status/resume. Use when the user types /task-cycle,
  attaches this skill, or asks to automatizar o backlog de TASKS.md.
---

# Ciclo automático Developer ↔ Reviewer + /gcp

## Fontes oficiais

- Workflow: `.cursor/rules/19-task-workflow.mdc`
- Commits: `.cursor/rules/20-git-commits.mdc` + skill `.cursor/skills/gcp/SKILL.md`
- Backlog (SSOT): `docs/development/TASKS.md`
- Handoff (tarefa atual): `.cursor/workflow/handoff.json`
- Run state (execução multi-tarefa): `.cursor/workflow/run-state.json`
- Hook: `.cursor/hooks/task-cycle-stop.sh` (`stop`)
- Agentes: `.cursor/agents/task-*.md`
- Comando: `.cursor/commands/task-cycle.md`

**Invocar esta skill = autorização para orquestrar** o modo pedido. `/gcp` só após `DONE` do Reviewer (skill `gcp`).

O agente que recebe `/task-cycle` atua como **Orchestrator** (não implementa produto; não autoaprova).

## Modos

Parse o texto após `/task-cycle` (ou o pedido equivalente):

| Invocação | Modo | Comportamento |
|---|---|---|
| `/task-cycle TASK-0XX` ou `/task-cycle 26` | `single` | Só essa tarefa (deps devem estar `DONE`) |
| `/task-cycle next` | `next` | Uma elegível (prioridade + caminho crítico) |
| `/task-cycle all` | `all` | Loop sequencial até esgotar elegíveis (default `maxTasks=0` = sem teto) |
| `/task-cycle batch N` | `batch` | Até **N** tarefas concluídas com sucesso |
| `/task-cycle status` | `status` | Relatório; **sem** alterar código/produto |
| `/task-cycle resume` | `resume` | Reconciliar handoff/run-state/TASKS/git e continuar se seguro |

Aliases de id: `24` → `TASK-024`, `TASK-024` → `TASK-024`.

### Limites padrão

| Limite | Default | Onde |
|---|---|---|
| Correções Developer↔Reviewer por tarefa | **3** (`cycle` / `maxCorrectionCycles`) | handoff + run-state |
| Tarefas por execução `all` | **0** = sem teto (`maxTasks`) | run-state |
| Tarefas por execução `batch N` | **N** (`maxTasks`) | run-state |
| Follow-ups do hook `stop` | ver `hooks.json` `loop_limit` | não confundir com ciclos de correção |

- `all` usa `maxTasks=0` (sem teto): processa **todas** as elegíveis em sequência até backlog esgotado, bloqueio ou abort. Ainda respeita `maxCorrectionCycles` e condições de parada.
- Teto opcional em `all`: `/task-cycle all --max 12` limita a 12 tarefas nesta execução; `--max 0` reforça “sem teto”.
- `batch N` sempre tem teto N (não confundir com `all`).
- Ao atingir `maxCorrectionCycles`: `BLOCKED`, registrar motivo, **não** enfraquecer critérios.
- Sequencial por padrão. Paralelismo só com deps OK, arquivos sem conflito e coordenação de `TASKS.md` — **não** habilitar por padrão.

## Elegibilidade (seleção)

1. Preferir `CHANGES_REQUESTED` / handoff `awaiting_fixes` da tarefa atual.
2. Depois `PENDING` com **todas** as deps `DONE`.
3. Ordenar: prioridade `P0` antes de `P1`/`P2`; em empate, menor ID numérico (caminho crítico natural).
4. Ignorar `DONE`, `BLOCKED` (salvo resume explícito), canceladas.
5. Não iniciar nova TASK se handoff não estiver `idle` com `gcpDone=true` (exceto `resume` / continuidade mid-cycle).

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

- `active=false` / `mode=idle` → hook **não** encadeia próxima tarefa **nem** mid-cycle.
- `lastHookFollowupKey` — chave `taskId:phase:cycle:kind` gravada pelo hook `stop` para não reemitir o mesmo follow-up.
- Não duplicar o backlog: status oficial só em `TASKS.md`.
- `status` e interrupções devem atualizar `stopReason` + `active=false` quando a execução termina.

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
3. **Developer** — Task/subagent **nova** (`generalPurpose` ou agente `task-developer` se disponível). Proibido commit/push.
4. Se `awaiting_review` → **Reviewer** nova (`task-reviewer` / `generalPurpose`). Nunca resume do Developer.
5. Reviewer:
   - `CHANGES_REQUESTED` → `awaiting_fixes`, `issues`, `cycle += 1` se nova rodada; se excedeu → `blocked`.
   - `DONE` → `approved` → skill **gcp** → `idle` + `gcpDone=true`; incrementar `tasksCompletedThisRun`.
   - `BLOCKED` → parar run (`active=false`, `stopReason`).
6. QA (`task-qa`) só se o DoD da tarefa exigir validação especializada extra; QA **não** marca `DONE`.
7. Evidência real obrigatória (lint/build/testes/visual quando aplicável). Relato verbal ≠ evidência.

## Multi-tarefa (`next` / `batch` / `all`)

Após `idle` + `gcpDone=true`:

1. Se `mode=next` → encerrar run (`active=false`), reportar.
2. Se `batch` (ou `all` com teto) e `maxTasks > 0` e `tasksCompletedThisRun >= maxTasks` → encerrar (`stopReason=max_tasks`). Com `maxTasks=0` (default de `all`) **não** encerrar por cota.
3. Senão, selecionar próxima elegível; se nenhuma → encerrar (`stopReason=backlog_exhausted`).
4. Continuar no mesmo turno **ou** deixar o hook `stop` emitir follow-up (quando `active=true`).

**Não** executar o backlog automaticamente só por configurar o workflow — só quando o usuário invocar o modo.

## status

Ler `TASKS.md` (tabela de progresso + pendentes elegíveis), `handoff.json`, `run-state.json`, `git status -sb`. Reportar sem editar produto. Pode sugerir o próximo `taskId`.

## resume

1. Comparar handoff ↔ TASKS ↔ git (working tree / último gcp).
2. Se inconsistente (ex.: TASK `DONE` mas handoff `developing`): corrigir estado operacional para o mais seguro (não marcar `DONE` sem review+gcp).
3. Se mid-cycle (`awaiting_review` / `awaiting_fixes` / `approved` com `gcpDone=false`): retomar o passo correspondente.
4. Se `run-state.active` e ainda há cota: continuar próxima elegível.
5. Nunca presumir sucesso de operação abortada.

## Condições de parada

Parar e reportar motivo quando:

- Sem elegíveis / backlog esgotado
- `maxTasks` atingido (somente se `maxTasks > 0`)
- `maxCorrectionCycles` atingido / `BLOCKED`
- Deps bloqueadas; refs SSOT indisponíveis; credenciais; deps não autorizadas
- Conflito git / mudanças inesperadas fora do escopo
- Decisão humana (visual/arquitetura)
- Usuário abortou (`stop` com `status=aborted` → hook não continua)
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

Papel Reviewer; sessão limpa; diff+critérios+regras do projeto; review file; `REV-*`; em `DONE` executar `gcp`; sem editar produto para “passar”.

### QA (opcional)

Somente checks especializados; retorno para o Reviewer; read-only; não marca `DONE`.

## Hook `stop` — quando emite follow-up

O script `.cursor/hooks/task-cycle-stop.sh` **só** emite `followup_message` se **todas** forem verdadeiras:

1. `run-state.active === true`
2. Último prompt do usuário no transcript é intenção de ciclo: auto `"Ciclo automático (task-cycle):…"` **ou** comando `/task-cycle` (não basta citar “task-cycle” numa pergunta)
3. Não é reenvio do **mesmo** passo (`lastHookFollowupKey` / auto-followup já correspondente ao `kind` atual) — evita spam em Ask mode ou recusa sem progresso
4. Handoff em fase que precisa de continuação (`awaiting_review` / `awaiting_fixes` / `approved` sem gcp / multi-tarefa pós-`gcpDone`)

Pergunta avulsa com run ativo → hook emite `{}` (não sequestra o chat). Retomar: `/task-cycle resume` (ou `/task-cycle …`).

## Segurança

- Sem segredos no handoff/run-state.
- Hook não continua se `active=false`, abort, erro, bloqueio, limite, prompt avulso ou follow-up duplicado.
- Não contornar confirmações do Cursor via hooks.
- Não enfraquecer critérios de aceite.
