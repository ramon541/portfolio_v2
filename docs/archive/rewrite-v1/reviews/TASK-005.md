# Review — TASK-005

**Tarefa:** Inicializar shadcn/ui (CSS variables)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `components.json`
- `src/lib/utils.ts` (`cn`)
- `src/app/globals.css` (prep CSS / vars temporárias)
- `package.json` / `yarn.lock` (deps de init)
- Ausência de catálogo prematuro em `src/components/ui/`
- Registro em `docs/development/TASKS.md` + handoff
- Rules: `16`, `07`, `04`, `01`, `19`, `20`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| `components.json` App Router / RSC / TW4 | PASS | `rsc: true`, `tsx: true`, `tailwind.cssVariables: true`, `css: src/app/globals.css`, `config: ""` (CSS-first TW4); `npx shadcn info` → Next.js (next-app) 16.5.0, TW v4, `srcDirectory` Yes |
| Style preferencialmente new-york | PASS | `style: "new-york"`; CLI confirma `style new-york`, `base radix`, `iconLibrary lucide` |
| Paths / aliases sob `src/` | PASS | Aliases `@/components`, `@/lib/utils`, `@/components/ui`, `@/lib`, `@/hooks`; resolved paths apontam para `/…/src/…`; `tsconfig` `@/*` → `./src/*` |
| `cn()` disponível | PASS | `src/lib/utils.ts` exporta `cn(...inputs: ClassValue[])` via `clsx` + `tailwind-merge` |
| Prep CSS (defaults temporários OK) | PASS | `globals.css` importa `tailwindcss`, `tw-animate-css`, `shadcn/tailwind.css`; scaffold `:root`/`.dark` + `@theme inline` + `@custom-variant dark`; comentário explícito de tokens temporários até TASK-006 |
| Sem dezenas de UI / sem Button+Sheet prematuros | PASS | `shadcn info` → “No components installed”; `src/components/ui/` só `.gitkeep` |
| Sem upgrade não autorizado Next/React/TW | PASS | `next@16.5.0`, `react@19.3.1`, `react-dom@19.3.1`, `tailwindcss@4.3.3` inalterados; só `shadcn` + `tw-animate-css` em `devDependencies` |
| `yarn lint` | PASS | Reexecutado pelo Reviewer — exit 0 |
| `yarn build` | PASS | Reexecutado pelo Reviewer — exit 0 (Next 16.5.0 Turbopack; `○ /`, `○ /_not-found`) |
| DoD: init + `cn` + build | PASS | Critérios de aceite TASK-005 todos PASS |

---

## Configuração verificada

```text
components.json
  style: new-york
  rsc: true
  cssVariables: true
  css: src/app/globals.css
  aliases → src/ via @/*

src/lib/utils.ts → export function cn(...)
src/components/ui/ → apenas .gitkeep (TASK-009)
```

Deps de init: `shadcn@^4.24.1`, `tw-animate-css@^1.4.0` (devDependencies).

---

## Observações (não bloqueantes)

1. Tokens/oklch neutral do scaffold shadcn são temporários — esperado; substituição na TASK-006.
2. Dark via classe `.dark` sem ThemeProvider ainda — TASK-008.
3. Init manual (CLI interativo força presets) documentado pelo Developer — coerente com resultado final alinhado às rules.
4. Regra `16` ainda diz “Ainda não inicializado” no texto da rule — docs de regra fora do escopo desta TASK.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — shadcn/ui inicializado com App Router/RSC/CSS variables/TW4/new-york, `cn()` disponível, CSS preparado sem catálogo prematuro, lint/build reexecutados com sucesso, stack pinada preservada.
