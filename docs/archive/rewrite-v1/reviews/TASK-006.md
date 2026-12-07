# Review — TASK-006

**Tarefa:** Extrair Design Tokens do Lovable  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/styles/tokens.css`, `src/styles/theme.css`, `src/styles/base.css`
- `src/app/globals.css` (entry only)
- `src/app/page.tsx` (prova mínima `bg-background text-foreground`)
- Ausência de `next/font` swap (TASK-007), ThemeProvider (TASK-008), `responsive.css` (TASK-034)
- Lovable MCP: `get_project` + `read_file` `src/styles.css` @ SSOT
- Rules: `15`, `07`, `17`, `18`, `21` (parcial), `19`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | PASS | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` (igual TASKS/auditoria) |
| Amostra light vs Lovable | PASS | `--background`, `--foreground`, `--primary`, `--border`, `--radius` idênticos a `styles.css` @ `91ca9ee…` |
| Amostra dark vs Lovable | PASS | `--background`, `--primary`, `--link` idênticos; demais semânticos dark batem |
| Motion / layout vars | PASS | `--reveal-distance: 64px`, duration/easing/stagger; `--container-max`, gutter 48px, header 88px, section 86px |
| `globals.css` só entry | PASS | Imports Tailwind/shadcn + `tokens`/`theme`/`base`; sem defs de cor/radius |
| Sem duplicação de tokens | PASS | Definições em `tokens.css`; `@theme inline` só mapeia; scaffold hex/`prefers-color-scheme` removidos |
| `@custom-variant dark` + `.dark` | PASS | `globals.css`: `@custom-variant dark (&:where(.dark, .dark *))`; tokens em `.dark` |
| `@theme inline` namespaces | PASS | `--color-*`, `--font-*`, `--radius-*`, spacing section/gutter/header |
| shadcn semantics alinhados | PASS | muted/accent/input/ring/card-foreground materializados com mesmos valores que aliases `@theme` do Lovable |
| Fora de escopo respeitado | PASS | Geist permanece no layout; sem ThemeProvider; sem `responsive.css` / media queries de seção |
| `yarn lint` | PASS | Reexecutado pelo Reviewer — exit 0 |
| `yarn build` | PASS | Reexecutado pelo Reviewer — exit 0 (Next 16.5.0 Turbopack; `○ /`, `○ /_not-found`) |
| DoD: amostra vs auditoria/CSS Lovable | PASS | LOV-TOKEN-020–030, 040+, 050, 060 conferidos independentemente |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `src/styles.css` @ `91ca9ee99589a10381055b6a6aaf906457c3f0ae`.

| Variável | Lovable | Next `tokens.css` |
|---|---|---|
| light `--background` | `oklch(0.981 0.004 258)` | igual |
| light `--foreground` | `oklch(0.208 0.042 266)` | igual |
| light `--primary` | `oklch(0.488 0.202 268)` | igual |
| light `--border` | `oklch(0.922 0.014 261)` | igual |
| `--radius` | `8px` (+ sm/md/lg/xl 4/6/8/14) | igual |
| dark `--background` | `oklch(0.17 0.025 264)` | igual |
| dark `--primary` | `oklch(0.622 0.2 265)` | igual |
| dark `--link` | `oklch(0.785 0.106 265)` | igual |
| `--reveal-distance` | `64px` | igual |

---

## Observações (não bloqueantes)

1. Lovable usa `@custom-variant dark (&:is(.dark *))`; Next usa `:where(.dark, .dark *)` conforme regra `17` — coerente com next-themes futuro.
2. Lovable aliasa muted/accent/input no `@theme`; Next materializa CSS vars equivalentes — sem inventar paleta.
3. chart/sidebar: aliases semânticos documentados (sem SSOT Lovable) — aceitável.
4. Famílias Inter/Space Grotesk/JetBrains Mono em `theme.css` como nomes CSS; carregamento `next/font` fica na TASK-007 (Geist ainda no layout).
5. Breakpoints e overrides fluidos permanecem na TASK-034.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — Design Tokens do Lovable portados para `src/styles/` com valores críticos conferidos no commit SSOT `91ca9ee…`, arquitetura de entry/`@theme`/`.dark` alinhada às rules, escopo respeitado, lint/build reexecutados com sucesso.
