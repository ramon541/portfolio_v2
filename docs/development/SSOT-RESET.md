# Reset de SSOT — rewrite-v2

**Data:** 2026-12-06  
**Branch:** `rewrite-v2`  
**Base:** `rewrite` (v1)

## Decisão

| Mantém | Reinicia |
|---|---|
| Stack (Next 16, React 19, TS strict, Tailwind 4, shadcn técnico) | SSOT visual (Lovable + marca) |
| Arquitetura Feature-Based (`src/`) | Tokens, temas, assets de marca |
| Workflow `.cursor` (rules, skills, agents, task-cycle, gcp) | Auditoria, backlog, reviews, baselines |
| Regras de engenharia (01–14, 19–20, etc.) | Critérios amarrados ao protótipo antigo |

## Estado operacional

1. Docs v1 → `docs/archive/rewrite-v1/`
2. `TASKS.md` / `LOVABLE-AUDIT.md` / baselines → scaffolds vazios (pendentes do novo Lovable)
3. Handoff + run-state → `idle`
4. Código `src/` da UI v1 permanece temporariamente — **não é SSOT**; será substituído após auditoria do novo protótipo

## Próximos passos (Planner)

1. Vincular o novo projeto Lovable (nome, URL, commit SSOT quando estável)
2. Anexar / referenciar o manual da marca
3. Rodar auditoria → preencher `LOVABLE-AUDIT.md`
4. Criar backlog em `TASKS.md` (recomeçar IDs em TASK-001 ou série nova, ex. TASK-101)
5. Extrair tokens/assets e reimplementar seções com fidelidade ao novo SSOT

## Impedimento atual

Protótipo Lovable ainda em criação — **sem commit SSOT aprovado**. Não implementar UI definitiva até a auditoria.
