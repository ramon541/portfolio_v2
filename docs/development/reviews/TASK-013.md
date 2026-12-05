# Review — TASK-013

**Tarefa:** PendingButton compartilhado  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/components/shared/pending-button.tsx` (Client Component; toggle + `role="status"`)
- `src/styles/pending-button.css` (`.pending-control` / `.pending-message`)
- Import em `src/app/globals.css`
- Ausência de wiring Hero/About/Contact (fora do escopo)
- Ausência de URLs inventadas (DEC-004); `profile.github|linkedin|resume` permanecem `null`
- Lovable MCP: `get_project` + `read_file` `sections.tsx` + CSS `.pending-*` @ SSOT `91ca9ee…`
- Rules: `06`, `11`, `16`, `18`, `19`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | PASS | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| `PendingButton` em `src/components/shared/` | PASS | `pending-button.tsx` exporta `PendingButton` |
| Construído sobre `ui/Button` (`variant="ghost"`) | PASS | Import `@/components/ui/button`; `variant="ghost"` |
| Toggle mensagem com `role="status"` | PASS | Condicional `visible` → `<span className="pending-message" role="status">` |
| API `label` / `message` / `icon?` parity Lovable | PASS | Mesmas props; default `FileText`; `icon?: LucideIcon` (equivalente ao `typeof FileText` Lovable) |
| Classes/estilos `.pending-control` / `.pending-message` | PASS | CSS idêntico ao Lovable `styles.css` L332–349 (tokens `--card` / `--muted-foreground` / `--border` / `--shadow-soft`; radius 6px) |
| Tokens semânticos (não hex ad hoc) | PASS | Só CSS vars do DS; `--shadow-soft` em `tokens.css` |
| Sem URLs inventadas (DEC-004) | PASS | Componente sem `href`/links; `portfolio.ts` mantém github/linkedin/resume `null` |
| Sem wiring de seções | PASS | Grep: uso só no próprio módulo; Hero/About/Contact não importam |
| a11y do toggle/status | PASS | `role="status"` (parity Lovable); `type="button"`; `aria-expanded`; ícones `aria-hidden`; foco via Button shadcn (`focus-visible:ring-*`) |
| Arquitetura (`06` / `16`) | PASS | Molecule em `shared/` sobre atom `ui/Button`; `cn()` para `className` |
| Fidelidade (`18`) | PASS | Markup/comportamento/CSS intrínseco = Lovable; overrides de contexto deferidos (escopo) |
| Client mínimo (`useState`) | PASS | `"use client"` só pelo toggle |
| `yarn lint` | PASS | Reexecutado pelo Reviewer — exit 0 |
| `yarn build` | PASS | Reexecutado pelo Reviewer — exit 0 (Next 16.5.0 Turbopack; `/`, `/pt`, `/en`, cases OK) |
| DoD: fonte vs Lovable, a11y status, tokens, lint/build, sem links inventados | PASS | Conferido independentemente |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `PendingButton` em `src/components/portfolio/sections.tsx` + `.pending-control` / `.pending-message` em `src/styles.css` @ `91ca9ee99589a10381055b6a6aaf906457c3f0ae`.

| Aspecto | Lovable | Next |
|---|---|---|
| Wrapper | `<span className="pending-control">` | Idem + `cn(..., className)` |
| Trigger | `Button variant="ghost"` | Idem + `type="button"` + `aria-expanded` |
| Ícones | `<Icon />` + `<ArrowUpRight />` | Idem + `aria-hidden` |
| Mensagem | `role="status"` condicional | Idêntico |
| CSS intrínseco | relative/inline-flex; message absolute top+6px; 180–240px; pad 10/14; 12px; card/border/shadow-soft; radius 6px | Byte-a-byte equivalente |
| Overrides hero/about | `.hero-actions` / `.hero-social` / `.about-text` | Fora do escopo (TASK-019/025/026) — correto |

---

## Observações (não bloqueantes)

1. `aria-expanded` e `aria-hidden` nos ícones são melhorias a11y sem impacto visual (regra `11`); Lovable não as tinha.
2. Prop `className` via `cn` facilita composição nas features futuras sem alterar o default visual.
3. Sem demo na página — aceitável; wiring = TASK-019/025/026.
4. Overrides de contexto (altura/padding/font do hero CTA, social muted, about margin) permanecem nas tasks de seção, como previsto.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — `PendingButton` em `shared/` sobre `ui/Button` ghost, toggle com `role="status"`, CSS intrínseco idêntico ao Lovable @ `91ca9ee…`, tokens semânticos, a11y do status/teclado OK, sem URLs inventadas nem wiring de seções; lint/build reexecutados com sucesso.
