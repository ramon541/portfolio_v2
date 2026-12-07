# Review — TASK-016

**Tarefa:** Header + nav ativa + skip + menu  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-06  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/components/layout/header.tsx` — Lovable `PortfolioHeader` @ `ba27f721…`
- `src/components/layout/preferences-slot.tsx` — placeholders (UI = TASK-017)
- `src/features/portfolio/hooks/use-active-section.ts`, `use-nav-collapse.ts`
- `src/styles/components/header.css` + import em `globals.css`; `scroll-padding-top` em `base.css`
- Scaffold: `scaffold-placeholder.tsx` (`main#main-content` + section stubs), `header-smoke.tsx`
- Critérios: LOV-UX-001–004; Expertise na nav
- DoD: CDP teclado/menu + visual
- Rules: `18`, `11`, `01`, `19`, `20`, `21`; LOVABLE-AUDIT UX-001–004
- SSOT Lovable: `src/components/portfolio/shell.tsx` + `src/styles.css` + `navigation.ts` @ `ba27f721…`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| LOV-UX-001 Skip → `#main-content` | PASS | `a.skip-link` “Ir para o conteúdo” `href=#main-content`; `main#main-content` `tabIndex=-1`; CDP `:3520` click → `hash=#main-content`, `activeElement=#main-content` |
| LOV-UX-002 Nav ativa (reading line) | PASS | Parity Lovable: line = headerBottom+32; CDP pós-scroll menu→`#experience`: `readingLine≈105`, `activeHit=experience`, `aria-current=location` em Experiência |
| LOV-UX-003 Menu Escape / focus / scroll | PASS | Dialog Radix + `onCloseAutoFocus` parity; CDP: Escape fecha; foco → `Abrir menu`; click Experiência → `hash=#experience`, `scrollY≈2948`, menu fechado |
| LOV-UX-004 Collapse por medida | PASS | ResizeObserver (não só MQ); 390: `data-nav-collapsed=true`, trigger visível; 1440: `false`, trigger `none`, `headerH=89`, brand ≈160px |
| Expertise na nav | PASS | 5 itens desktop + menu: Projetos, Experiência, **Expertise**, Sobre, Contato (`/pt#…`) |
| Arquitetura / tokens / Brand | PASS | `components/layout` + hooks feature; tokens `--primary`/`--accent-text`/`--overlay`; Brand combinada (não `symbolOnly`) |
| Lint/build | PASS | Reviewer: `yarn lint`/`yarn build` exit 0 (revalidado) |
| DoD visual | PASS | Sticky header, border, dark `#101010`, nav 5 + Expertise; placeholders PreferencesSlot até TASK-017 |

---

## Issues

Nenhuma.

### Observações (não bloqueantes)

- `sheet.tsx` ganhou `showClose` opcional, mas o menu usa Dialog (parity Lovable) — mudança preparatória sem impacto no DoD.
- Preferences reais = TASK-017; Header no scaffold home até TASK-019.

---

## Veredito

**DONE** — Header LOV-UX-001–004 + Expertise alinhados ao Lovable @ `ba27f721…`; PreferencesSlot reservado para TASK-017; chrome global em cases = TASK-019.

**Commits `/gcp`:** `1b51ccb` (feat), `4bb91dd` (docs review), `3c53063` (docs progresso), `a3a0ddc` (evidência CDP) — em `origin/rewrite-v2`; sem trailers de IA.
