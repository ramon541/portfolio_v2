# task-cycle

Orquestre o backlog em `docs/development/TASKS.md` via skill `.cursor/skills/task-cycle/SKILL.md` e regra `.cursor/rules/19-task-workflow.mdc`.

## Argumentos (texto após o comando)

Use exatamente um dos modos abaixo (o texto que o usuário digitou após `/task-cycle` é a fonte da verdade):

- `TASK-0XX` ou `NN` — executa só essa tarefa (`single`)
- `next` — próxima elegível (1 tarefa completa)
- `all` — loop sequencial até esgotar elegíveis (default **sem teto** de tarefas)
- `batch N` — até N tarefas concluídas
- `status` — progresso apenas (sem implementar)
- `resume` — reconciliar estado e retomar com segurança
- `all --max N` — como `all` com teto opcional N (`--max 0` = sem teto, o default de `all`)

Se nenhum argumento for passado, trate como `next`.

## Obrigatório

1. Ler e seguir `.cursor/skills/task-cycle/SKILL.md` por completo.
2. Atuar como Orchestrator: delegar Developer e Reviewer em Task/subagents **novos** e separados.
3. Atualizar `.cursor/workflow/handoff.json` e `.cursor/workflow/run-state.json` conforme o modo.
4. Não implementar UI/produto no Orchestrator; não autoaprovar.
5. Commits/push só via skill `gcp` após `DONE` do Reviewer.
6. Não iniciar o backlog sozinho além do modo pedido nesta invocação.
7. Ao terminar ou parar: reportar veredito, tarefas processadas, hashes, `stopReason`.
