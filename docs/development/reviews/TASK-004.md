# Review — TASK-004

**Tarefa:** Migrar estrutura Feature-Based `src/`  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- Árvore `src/` (App Router + pastas-alvo Feature-Based)
- Remoção de `app/` na raiz
- `tsconfig.json` (`paths.@/*`)
- Scaffold em `src/app/{layout,page,globals.css,favicon.ico}`
- Ausência de scope creep (shadcn / UI Lovable / upgrades)
- Registro em `docs/development/TASKS.md` + handoff
- Rules: `00`, `01`, `04`, `19`, `20`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| App Router em `src/app`; raiz `app/` removida | PASS | `find src` lista `src/app/{layout,page,globals.css,favicon.ico}`; `test ! -d app` → ABSENT |
| Pastas-alvo da arquitetura (`01`) | PASS | `components/{ui,shared,layout,providers}`, `features`, `styles`, `config`, `lib`, `hooks`, `types` — todas presentes (`.gitkeep` mínimo; YAGNI) |
| Alias `@/*` → `./src/*` | PASS | `tsconfig.json` `compilerOptions.paths["@/*"]` = `["./src/*"]` |
| Scaffold funcional preservado | PASS | `layout.tsx` / `page.tsx` scaffold Create Next App intactos; rotas `/` e `/_not-found` no build |
| Sem upgrade não autorizado Next/React/TW | PASS | `next@16.5.0`, `react@19.3.1`, `react-dom@19.3.1`, `tailwindcss@4.3.3` (package.json inalterado nesta TASK) |
| Sem scope creep (shadcn init / UI Lovable / tokens) | PASS | Sem `components.json`; `components/ui` só `.gitkeep`; sem features UI; `styles/` vazio; `globals.css` permanece entry em `src/app` |
| `yarn lint` | PASS | Reexecutado pelo Reviewer — exit 0 |
| `yarn build` | PASS | Reexecutado pelo Reviewer — exit 0 (Next 16.5.0 Turbopack; `○ /`, `○ /_not-found`) |
| DoD: Reviewer valida estrutura + build | PASS | Estrutura alinhada a `01-architecture`; lint/build OK |

---

## Estrutura verificada

```text
src/
├── app/           layout.tsx, page.tsx, globals.css, favicon.ico
├── components/
│   ├── ui/        .gitkeep
│   ├── shared/    .gitkeep
│   ├── layout/    .gitkeep
│   └── providers/ .gitkeep
├── features/      .gitkeep
├── styles/        .gitkeep
├── config/        .gitkeep
├── hooks/         .gitkeep
├── lib/           .gitkeep
└── types/         .gitkeep
```

`next.config.ts` / `public/` / configs de raiz inalterados — coerente com docs Next `src-folder`.

---

## Observações (não bloqueantes)

1. Rules `00`/`01`/`03` ainda descrevem estado pré-migração (`app/` na raiz / alias `./*`) — documentação de regras fora do escopo desta TASK; atualizar em chore/docs dedicado se desejado.
2. Nenhum import `@/` no scaffold ainda — alias pronto para TASK-005+; não exigido pelos critérios.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — estrutura Feature-Based alinhada às rules, alias `@/` → `src`, scaffold preservado, lint/build reexecutados com sucesso, sem scope creep.
