# Review — TASK-009

**Tarefa:** Primitivos Button e Sheet  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/components/ui/button.tsx` (CVA + Slot/`asChild`)
- `src/components/ui/sheet.tsx` (Dialog Radix: Content/Trigger/Title/Description/Close/Overlay/Portal/Header/Footer)
- Remoção de `src/components/ui/.gitkeep`
- Ausência de PendingButton / Header / Preferences (fora do escopo)
- Deps: sem meta-pacotes `cn` / `radix-ui`; uso de `@/lib/utils` + `@radix-ui/react-slot` / `@radix-ui/react-dialog`
- Tokens: `--hero-action-height`, `--radius-md`
- Lovable MCP: `get_project` + `read_file` `button.tsx` / `sheet.tsx` + CSS `.hero-actions` / `.contact-actions` @ SSOT `91ca9ee…`
- Rules: `16`, `06`, `18`, `11`, `15`, `19`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | PASS | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Button sob `src/components/ui/` com CVA + `asChild` (Slot) | PASS | `button.tsx`; `Slot` de `@radix-ui/react-slot`; `asChild` tipado |
| Variantes default / outline / ghost (+ API parity secondary/destructive/link) | PASS | CVA com as 6 variantes do Lovable; uso portfolio = default/outline/ghost |
| Sizes default / sm / lg / icon | PASS | Presentes; `icon` = `h-9 w-9` (parity Lovable) |
| `size="lg"` ≈ CTA 48px | PASS | `h-[var(--hero-action-height)]` + `px-[23px]` + `text-[13px]` + `shadow-none`; token `--hero-action-height: 48px` em `tokens.css` |
| Radius `rounded-md` = 6px | PASS | Classe `rounded-md` + `--radius-md: 6px` em `theme.css` (LOV-TOKEN-050) |
| Sheet Content/Trigger/Title/Description (+ Close/Overlay/Portal/Header/Footer) | PASS | Exports e composição iguais ao Lovable `sheet.tsx` |
| Sheet visual: `bg-background`, overlay `bg-black/80`, `p-6`, slide sides | PASS | Classes idênticas ao Lovable @ `91ca9ee…` |
| `cn()` via `@/lib/utils` | PASS | Imports em ambos os arquivos; `utils.ts` = clsx + tailwind-merge |
| Sem deps `cn` / `radix-ui` unificadas | PASS | `package.json` só `@radix-ui/react-dialog` + `@radix-ui/react-slot`; sem pacotes `cn`/`radix-ui` |
| a11y: focus ring, Slot, Dialog Sheet, sr-only Fechar | PASS | `focus-visible:ring-*` no Button; Sheet = Dialog Radix (focus trap/Escape); close com `<span className="sr-only">Fechar</span>` |
| Sem PendingButton / Header / catálogo shadcn completo | PASS | Só `button.tsx` + `sheet.tsx` em `ui/`; sem wiring em layout/shared/features |
| Tokens semânticos (não hex/zinc ad hoc) | PASS | `bg-primary`, `text-primary-foreground`, `bg-background`, `border-input`, `ring-ring`, etc. |
| Arquitetura (`06` / `16`) | PASS | Atoms em `components/ui/`; estética adaptada ao Lovable, não default shadcn CTA |
| Fidelidade (`18`) | PASS | Parity estrutural + CTA metrics do CSS Lovable embutidos em `lg` |
| `yarn lint` | PASS | Reexecutado pelo Reviewer — exit 0 |
| `yarn build` | PASS | Reexecutado pelo Reviewer — exit 0 (Next 16.5.0 Turbopack; `○ /`, `○ /_not-found`) |
| DoD: fontes vs Lovable, tokens/radius/altura CTA, a11y Dialog, lint/build, sem Header | PASS | Conferido independentemente |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `src/components/ui/button.tsx`, `sheet.tsx`, `src/styles.css` (`.hero-actions` / `.contact-actions`) @ `91ca9ee99589a10381055b6a6aaf906457c3f0ae`.

| Aspecto | Lovable | Next |
|---|---|---|
| Button base + Slot/CVA | shadcn new-york + Slot | Idêntico (base classes) |
| Variants usadas | default / outline / ghost / icon | Idem + secondary/destructive/link (parity API) |
| `size="lg"` no componente | `h-10 px-8` (override via CSS de seção) | `h-[var(--hero-action-height)] px-[23px] text-[13px] shadow-none` (métricas do CSS Lovable) |
| CTA altura / padding / font / radius | CSS: 48px / 23px / 13px / 6px | Token + classes no `lg` |
| Sheet overlay / content | `bg-black/80` / `bg-background p-6` + sides | Idêntico |
| Close sr-only | `Close` (EN) | `Fechar` (pt-BR — regra UI) |
| Destructive text | `text-destructive-foreground` (token não mapeado no @theme Lovable) | `text-primary-foreground` (par visual seguro; variante não usada no portfolio) |

---

## Observações (não bloqueantes)

1. Embutir métricas de CTA em `size="lg"` é desvio consciente e preferível ao `h-10` do Lovable button puro — reproduz o resultado visual das seções Hero/Contact sem depender das classes CSS de seção ainda não portadas (TASK-015/019/026).
2. Altura 46px em ≤600px e paddings de nav/mobile permanecem nas tarefas de layout/seções (documentado pelo Developer).
3. Sem demo visual na página — aceitável para primitivo; wiring = TASK-015+.
4. `destructive` com `text-primary-foreground` diverge do texto Lovable mas o Lovable não expõe `--destructive-foreground` no `@theme`; sem uso no portfolio.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — Button e Sheet sob `src/components/ui/` alinhados ao Lovable @ `91ca9ee…` (variantes default/outline/ghost + icon; Sheet Dialog completo), CTA `lg` com `--hero-action-height` (48px) e radius md (6px), `cn()` + Radix packages autorizados (sem meta `cn`/`radix-ui`), a11y Slot/Dialog preservada, sem PendingButton/Header; lint/build reexecutados com sucesso.
