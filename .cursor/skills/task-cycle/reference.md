# task-cycle — referência rápida

## Seleção de elegíveis

```text
CHANGES_REQUESTED / awaiting_fixes (retomar)
  → PENDING com deps todas DONE
    → ordenar P0 > P1 > P2, depois menor ID
```

## Quality gates (antes de avançar)

- Critérios da TASK PASS com evidência real
- Review independente gravada
- lint / types / testes / build quando aplicáveis
- Sem alterações fora de escopo
- Handoff coerente com TASKS
- `/gcp` limpo (sem Co-authored-by) quando DONE

## Parada

`backlog_exhausted` · `max_tasks` · `max_correction_cycles` · `blocked` · `human_decision` · `aborted` · `infra_error` · `git_conflict`

## Reuso em outros projetos

A skill/hook/agentes são genéricos. Cada repo define backlog (`TASKS.md`), rules de domínio e SSOT visual nas próprias rules — a orquestração não embute referências de um protótipo específico.
