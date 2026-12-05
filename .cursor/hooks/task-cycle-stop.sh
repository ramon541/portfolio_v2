#!/usr/bin/env bash
# Continua o ciclo Developer ↔ Reviewer + /gcp com base no handoff.
# stdin: JSON do evento stop (inclui loop_count). stdout: followup_message ou {}.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
HANDOFF="${ROOT}/.cursor/workflow/handoff.json"
MAX_CYCLES=5

input="$(cat)"
loop_count="$(printf '%s' "${input}" | jq -r '.loop_count // 0')"

if [[ ! -f "${HANDOFF}" ]]; then
  printf '%s\n' '{}'
  exit 0
fi

if ! jq -e . "${HANDOFF}" >/dev/null 2>&1; then
  printf '%s\n' '{}'
  exit 0
fi

phase="$(jq -r '.phase // "idle"' "${HANDOFF}")"
task_id="$(jq -r '.taskId // empty' "${HANDOFF}")"
cycle="$(jq -r '.cycle // 1' "${HANDOFF}")"
gcp_done="$(jq -r '.gcpDone // false' "${HANDOFF}")"
review_path="$(jq -r '.reviewPath // empty' "${HANDOFF}")"
issues_json="$(jq -c '.issues // []' "${HANDOFF}")"
summary="$(jq -r '.summary // empty' "${HANDOFF}")"

if [[ -z "${task_id}" ]]; then
  printf '%s\n' '{}'
  exit 0
fi

# Cap de follow-ups do hook (além do maxCycles do handoff).
if [[ "${loop_count}" -ge "${MAX_CYCLES}" ]]; then
  printf '%s\n' '{}'
  exit 0
fi

followup=""

case "${phase}" in
  awaiting_review)
    followup="Ciclo automático (task-cycle): a tarefa ${task_id} está em READY_FOR_REVIEW (handoff awaiting_review, cycle=${cycle}). Lance um Task/subagent generalPurpose NOVO no papel Reviewer (nunca resume do Developer). Leia .cursor/rules/19-task-workflow.mdc, docs/development/TASKS.md e o escopo de ${task_id}. Grave docs/development/reviews/${task_id}.md. Se CHANGES_REQUESTED: atualize handoff para awaiting_fixes com issues REV-*, incremente cycle se for nova rodada, e pare. Se DONE: atualize TASKS + handoff phase=approved gcpDone=false, depois leia e execute a skill .cursor/skills/gcp/SKILL.md (commit+push do escopo), então handoff phase=idle gcpDone=true. Se BLOCKED: handoff blocked e pare. Max ciclos=${MAX_CYCLES}."
    ;;
  awaiting_fixes)
    if [[ "${cycle}" -gt "${MAX_CYCLES}" ]]; then
      followup="Ciclo automático (task-cycle): ${task_id} excedeu maxCycles=${MAX_CYCLES}. Marque BLOCKED em TASKS.md, handoff phase=blocked, e reporte os issues pendentes ao usuário sem continuar o ciclo. Issues: ${issues_json}"
    else
      followup="Ciclo automático (task-cycle): a tarefa ${task_id} está em CHANGES_REQUESTED (handoff awaiting_fixes, cycle=${cycle}). Lance um Task/subagent generalPurpose NOVO no papel Developer. Corrija apenas os problemas do review (${review_path}). Issues: ${issues_json}. Resumo: ${summary}. Proibido commit/push. Ao concluir: READY_FOR_REVIEW, handoff awaiting_review. Se impossível: BLOCKED + handoff blocked. Leia .cursor/rules/19-task-workflow.mdc e .cursor/skills/task-cycle/SKILL.md."
    fi
    ;;
  approved)
    if [[ "${gcp_done}" == "true" ]]; then
      followup=""
    else
      followup="Ciclo automático (task-cycle): ${task_id} foi aprovada (DONE) mas gcpDone=false. Leia e execute a skill .cursor/skills/gcp/SKILL.md para commit(s) atômicos + push do escopo (código + review/docs). Depois atualize handoff para phase=idle e gcpDone=true, registre hashes em docs/development/TASKS.md se faltarem, e reporte o resultado."
    fi
    ;;
  *)
    followup=""
    ;;
esac

if [[ -z "${followup}" ]]; then
  printf '%s\n' '{}'
  exit 0
fi

jq -n --arg msg "${followup}" '{followup_message: $msg}'
exit 0
