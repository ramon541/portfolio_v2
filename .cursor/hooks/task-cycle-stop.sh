#!/usr/bin/env bash
# Continua task-cycle (mid-task e multi-tarefa) com base em handoff + run-state.
# stdin: JSON do evento stop. stdout: followup_message ou {}.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
HANDOFF="${ROOT}/.cursor/workflow/handoff.json"
RUN_STATE="${ROOT}/.cursor/workflow/run-state.json"

input="$(cat)"
loop_count="$(printf '%s' "${input}" | jq -r '.loop_count // 0')"
status="$(printf '%s' "${input}" | jq -r '.status // "completed"')"

# Usuário abortou ou erro — não auto-continuar.
if [[ "${status}" == "aborted" || "${status}" == "error" ]]; then
  printf '%s\n' '{}'
  exit 0
fi

emit_followup() {
  local msg="$1"
  if [[ -z "${msg}" ]]; then
    printf '%s\n' '{}'
  else
    jq -n --arg msg "${msg}" '{followup_message: $msg}'
  fi
  exit 0
}

if [[ ! -f "${HANDOFF}" ]] || ! jq -e . "${HANDOFF}" >/dev/null 2>&1; then
  emit_followup ""
fi

phase="$(jq -r '.phase // "idle"' "${HANDOFF}")"
task_id="$(jq -r '.taskId // empty' "${HANDOFF}")"
cycle="$(jq -r '.cycle // 1' "${HANDOFF}")"
gcp_done="$(jq -r '.gcpDone // false' "${HANDOFF}")"
review_path="$(jq -r '.reviewPath // empty' "${HANDOFF}")"
issues_json="$(jq -c '.issues // []' "${HANDOFF}")"
summary="$(jq -r '.summary // empty' "${HANDOFF}")"

max_correction=3
run_active="false"
run_mode="idle"
max_tasks=0
tasks_done=0

if [[ -f "${RUN_STATE}" ]] && jq -e . "${RUN_STATE}" >/dev/null 2>&1; then
  max_correction="$(jq -r '.maxCorrectionCycles // 3' "${RUN_STATE}")"
  run_active="$(jq -r '.active // false' "${RUN_STATE}")"
  run_mode="$(jq -r '.mode // "idle"' "${RUN_STATE}")"
  tasks_done="$(jq -r '.tasksCompletedThisRun // 0' "${RUN_STATE}")"
  # all → default sem teto (0); batch/outros → fallback 5 se maxTasks ausente
  raw_max="$(jq -r '.maxTasks' "${RUN_STATE}")"
  if [[ "${raw_max}" == "null" || -z "${raw_max}" ]]; then
    if [[ "${run_mode}" == "all" ]]; then
      max_tasks=0
    else
      max_tasks=5
    fi
  else
    max_tasks="${raw_max}"
  fi
fi

# Mid-cycle: awaiting_review / awaiting_fixes / approved
case "${phase}" in
  awaiting_review)
    if [[ -z "${task_id}" ]]; then
      emit_followup ""
    fi
    emit_followup "Ciclo automático (task-cycle): ${task_id} em READY_FOR_REVIEW (handoff awaiting_review, cycle=${cycle}). Leia .cursor/skills/task-cycle/SKILL.md e .cursor/rules/19-task-workflow.mdc. Lance Task/subagent NOVO no papel Reviewer (agente task-reviewer ou generalPurpose; nunca resume do Developer). Grave docs/development/reviews/${task_id}.md. CHANGES_REQUESTED → handoff awaiting_fixes + issues REV-* + cycle+=1 se nova rodada (maxCorrectionCycles=${max_correction}). DONE → handoff approved gcpDone=false, execute skill .cursor/skills/gcp/SKILL.md, depois idle+gcpDone=true e atualize run-state. BLOCKED → handoff blocked, run-state active=false."
    ;;
  awaiting_fixes)
    if [[ -z "${task_id}" ]]; then
      emit_followup ""
    fi
    if [[ "${cycle}" -gt "${max_correction}" ]]; then
      emit_followup "Ciclo automático (task-cycle): ${task_id} excedeu maxCorrectionCycles=${max_correction}. Marque BLOCKED em TASKS.md, handoff phase=blocked, run-state active=false com stopReason=max_correction_cycles. Reporte issues ao usuário. Issues: ${issues_json}"
    fi
    emit_followup "Ciclo automático (task-cycle): ${task_id} em CHANGES_REQUESTED (awaiting_fixes, cycle=${cycle}/${max_correction}). Lance Task/subagent NOVO Developer (task-developer ou generalPurpose). Corrija só o review (${review_path}). Issues: ${issues_json}. Resumo: ${summary}. Proibido commit/push. Ao concluir: READY_FOR_REVIEW + handoff awaiting_review. Se impossível: BLOCKED + run-state active=false."
    ;;
  approved)
    if [[ "${gcp_done}" == "true" ]]; then
      : # cair para lógica multi-tarefa abaixo
    else
      emit_followup "Ciclo automático (task-cycle): ${task_id} DONE mas gcpDone=false. Execute .cursor/skills/gcp/SKILL.md (commits atômicos + push do escopo). Limpe Co-authored-by antes do push. Depois handoff idle+gcpDone=true; atualize run-state (tasksCompletedThisRun++); registre hashes em TASKS.md."
    fi
    ;;
  developing)
    # Não auto-continuar mid-develop (aguarda o Orchestrator/Developer terminar o turno).
    emit_followup ""
    ;;
  blocked)
    emit_followup ""
    ;;
esac

# Multi-tarefa: após tarefa fechada (idle ou approved já com gcp), continuar se run ativo
if [[ "${gcp_done}" == "true" && "${run_active}" == "true" && ( "${phase}" == "idle" || "${phase}" == "approved" ) ]]; then
  if [[ "${run_mode}" == "next" || "${run_mode}" == "single" ]]; then
    emit_followup ""
  fi
  # maxTasks<=0 → sem teto de tarefas
  if [[ "${max_tasks}" -gt 0 && "${tasks_done}" -ge "${max_tasks}" ]]; then
    emit_followup "Ciclo automático (task-cycle): limite maxTasks=${max_tasks} atingido (completed=${tasks_done}). Atualize run-state active=false stopReason=max_tasks e reporte o resumo da execução ao usuário. Não inicie nova TASK."
  fi
  if [[ "${max_tasks}" -gt 0 ]]; then
    quota_label="${tasks_done}/${max_tasks}"
  else
    quota_label="${tasks_done}/∞"
  fi
  emit_followup "Ciclo automático (task-cycle): run ativo (mode=${run_mode}, completed=${quota_label}). Handoff idle+gcpDone. Leia .cursor/skills/task-cycle/SKILL.md, selecione a próxima TASK elegível em docs/development/TASKS.md, atualize run-state/handoff e execute o ciclo Developer→Reviewer→gcp. Se não houver elegível: active=false stopReason=backlog_exhausted e reporte. Se bloqueio/decisão humana: pare e reporte."
fi

emit_followup ""
