# Review — TASK-010

**Tarefa:** Button editorial + Sheet/Dialog menu  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-06  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/components/ui/button.tsx` — variantes `editorial` / `editorialOutline` / `editorialGhost` / `editorialLink` + focus `--ring`
- `src/styles/components/editorial-button.css` — CSS alinhado ao Lovable `styles.css` @ `ba27f721…`
- `src/components/ui/sheet.tsx` — overlay `--overlay`, width `min(400px,100%)`, Title/Description, close `sr-only` + focus `--ring`
- `src/styles/tokens.css` — `--overlay`, `--motion-quick`, `--hero-action-height`
- Smoke: `src/components/shared/editorial-primitives-smoke.tsx` (scaffold)
- SSOT Lovable: `cd23562f-96e5-4679-b5cb-da6622de5e54` @ `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`
- Rules: `16`, `18`, `11`, `15`, `19`, `20`

---

## Verificação vs Lovable

| Item Lovable | Next | Paridade |
|---|---|---|
| `.editorial-button-*` (primary/outline/ghost/link) | `editorial-button.css` + CVA | PASS — mesmas props (`--primary`/`--primary-hover`/`--primary-active`, border/accent, link 44px) |
| Focus global `outline: 2px solid var(--ring); offset 5px` | Button + SheetClose `focus-visible:outline-[var(--ring)]` offset 5px | PASS (melhor que ring shadcn default do Lovable `button.tsx`) |
| Menu: Dialog + `.mobile-menu` width `min(400px,100%)` + `.menu-overlay` `--overlay` | Sheet (Radix Dialog) `w-[min(400px,100%)]` + `bg-[var(--overlay)]` | PASS |
| Menu a11y `Dialog.Title` + `Dialog.Description` | `SheetTitle` + `SheetDescription` no smoke | PASS |
| `.hero-actions .editorial-button` min-height 48 | `size="lg"` → `--hero-action-height: 48px` | PASS |

Nota: menu de produto completo permanece em TASK-016; este escopo entrega o primitivo.

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Tokens primary/outline/ghost | PASS | CSS Lovable portado; CDP dark: Primary `rgb(34,211,238)` / Outline border 1px / Ghost muted / Link accent-text height 44 |
| Focus ring `--ring` | PASS | Classes `focus-visible:outline-[var(--ring)]` offset 5px no Button e no SheetClose; token `--ring` presente |
| a11y Title/Description no menu | PASS | CDP Sheet open: `role=dialog` com `aria-labelledby` → H2 “Menu”; `aria-describedby` → Description; botão “Close menu” |
| DoD smoke | PASS | `[data-smoke="task-010"]` no scaffold; Primary/Outline height 48; Sheet width 400; overlay `rgba(17,17,17,0.6)` |
| DoD lint | PASS | `yarn lint` exit 0; `yarn build` exit 0 (TypeScript OK) |

### CDP (produção `localhost:3495`, dark)

- Primary: height **48**, classes `editorial-button-primary`
- Outline/Ghost/Link presentes com classes corretas
- Sheet: width **400**, overlay token, Title+Description anunciáveis

---

## Issues

Nenhuma.

---

## Veredito

**DONE** — Critérios e DoD atendidos; paridade editorial/Sheet vs Lovable v2 SSOT confirmada de forma independente. Commits já versionados no `/gcp` anterior.

**Commits (gcp):** `f05a9e8` (feat), `36e547f` / `23a50c9` / `278c43a` / `c6d4bf8` (docs)
