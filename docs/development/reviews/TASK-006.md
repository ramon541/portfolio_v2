# Review — TASK-006

**Tarefa:** Extrair Design Tokens (kit + Lovable → `src/styles`)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-06  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/styles/tokens.css` — primitivos + semânticos light/dark (kit HEX)
- `src/styles/theme.css` — `@theme inline` + `@custom-variant dark`
- `src/app/globals.css` — imports DS (tokens → theme → base)
- `docs/development/LOVABLE-AUDIT.md` — drift OKLCH documentado
- Critérios: semânticos light/dark = kit; `accent-text`, `brand`, `logo`, primary hover/active; sem paleta genérica shadcn como identidade
- DoD: smoke visual tokens; lint/build
- Rules: `15`, `07`, `17`, `18`, `19`, `20`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Semânticos light/dark = kit | PASS | Diff normalizado kit `ramon.tokens.css` ↔ `src/styles/tokens.css`: 0 only-kit / 0 only-next / 0 value diffs (root + dark) |
| `accent-text`, `brand`, `logo`, primary hover/active | PASS | Presentes em tokens + mapeados em `theme.css` (`--color-accent-text` / `--color-brand` / `--color-logo` / `--color-primary-hover` / `--color-primary-active`); parity 1:1 com `ramon.tailwind.css` |
| Sem paleta genérica shadcn como identidade | PASS | Sem `zinc-`/`slate-`/`oklch(`/`hsl(` em `tokens.css`/`theme.css`; identidade = cyan/sky + semânticos do kit |
| DoD: smoke visual tokens | PASS | CDP `Runtime.evaluate` em `http://localhost:3000/` — light e dark (ver abaixo) |
| DoD: lint/build | PASS | `yarn lint` exit 0; `yarn build` exit 0 (Next 16.5.0) |

---

## Verificação independente vs SSOT kit + Lovable

| Claim | Resultado | Evidência Reviewer |
|---|---|---|
| SSOT SHA `ba27f721…` | PASS | MCP `get_project` → `latest_commit_sha` = `ba27f72172ee447ce09385c1d19ffcbc7da4e7be` |
| Comentário “Color-equivalent…” | PASS | Lovable `src/styles.css` L6 @ SSOT |
| Light `--background` OKLCH | PASS | `oklch(0.976138784 0.000000036 0)` L47 = tabela AUDIT |
| Light `--accent-text` / primary OKLCH | PASS | `oklch(0.49998238 0.119289785 242.74902)` L53/L63 |
| Light `--brand` OKLCH | PASS | `oklch(0.797115823 0.133887533 211.530189)` L67 |
| Dark `--background` / `--logo` OKLCH | PASS | L112 / L133 batem com AUDIT |
| Design-reference HEX = kit | PASS | Lovable `src/design-reference/ramon.tokens.css` `--accent-text: var(--sky-700)` / dark `var(--cyan-400)` |
| Decisão Next = HEX kit | PASS | `tokens.css` header + AUDIT § Drift; sem OKLCH inventado |
| Dark selectors kit | PASS | `.dark, [data-theme="dark"]` (kit + Next); Lovable runtime só `.dark` — Next mantém parity kit |
| `globals.css` sem tokens duplicados | PASS | Só importa `tokens` → `theme` → `base` (não importa kit path direto) |

### CDP smoke (Reviewer)

**Light** (`.dark` removido):

| Token | Valor | Computed |
|---|---|---|
| `--background` | `#f7f7f7` | body `rgb(247, 247, 247)` |
| `--primary` / `--accent-text` | `#0369a1` | probe `rgb(3, 105, 161)` |
| `--brand` | `#22d3ee` | probe `rgb(34, 211, 238)` |
| `--logo` | `#111` | — |
| `--primary-hover` | `#075985` | — |
| `--primary-active` | `#0c4a6e` | — |

**Dark** (`data-theme="dark"`; também `.dark` nativo do html):

| Token | Valor | Computed |
|---|---|---|
| `--background` | `#101010` | body `rgb(16, 16, 16)` |
| `--primary` / `--accent-text` / `--brand` | `#22d3ee` | util `text-accent-text` → `rgb(34, 211, 238)` |
| `--logo` | `#f5f5f5` | — |
| `--primary-hover` | `#67e8f9` | — |
| `--primary-active` | `#06b6d4` | — |

`bg-background` + `text-accent-text` resolvem via `@theme` (classes presentes no scaffold).

---

## Diff do Developer (ciclo 1)

- `src/styles/tokens.css` — novo (cópia adaptada do kit)
- `src/styles/theme.css` — novo (parity `ramon.tailwind.css`)
- `src/app/globals.css` — troca imports kit → `src/styles/*`
- `docs/development/LOVABLE-AUDIT.md` — seção Drift OKLCH
- `docs/development/TASKS.md` / handoff — registro Developer

`base.css` pré-existente; sem mudanças necessárias neste ciclo.

---

## Observações (não bloqueantes)

1. `--overlay` / motion Lovable não portados — fora dos critérios; cabem em chrome/motion (TASK-008/028).
2. Utilitários `text-brand` / `text-logo` / `text-primary-hover` ainda não aparecem no source scanner (scaffold só usa `text-accent-text`); namespaces `@theme` estão corretos para consumo futuro.
3. Escala `zinc-*` default do Tailwind pode existir via `shadcn/tailwind.css` — não é identidade do projeto; semânticos oficiais vêm do kit.

---

## Issues

Nenhuma (sem `REV-*`).

---

## Veredito

**DONE** — critérios e DoD PASS. Tokens HEX do kit idênticos (normalizados); `@theme` com `accent-text`/`brand`/`logo`/primary hover/active; drift OKLCH Lovable verificado via MCP e documentado; lint/build e CDP light/dark OK.
