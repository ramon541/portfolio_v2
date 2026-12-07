# Review — TASK-016

**Tarefa:** Header + nav ativa + skip + menu  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-06  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `Header` — Lovable `PortfolioHeader` @ ba27f721…
- Hooks `use-active-section`, `use-nav-collapse`
- `PreferencesSlot` (placeholders; UI = TASK-017)
- `header.css` + scaffold stubs
- Critérios: LOV-UX-001–004; Expertise na nav
- DoD: CDP teclado/menu + visual
- Rules: `18`, `11`, `01`, `19`, `20`; LOVABLE-AUDIT UX-001–004

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| LOV-UX-001 Skip → `#main-content` | PASS | Link “Ir para o conteúdo” `href=#main-content`; `main#main-content` no scaffold |
| LOV-UX-002 Nav ativa (reading line) | PASS | CDP: scroll `#experience` → `aria-current=location` em Experiência; line ≈ headerBottom+32 |
| LOV-UX-003 Menu Escape / focus / scroll | PASS | Dialog open: 5 links + Fechar; Escape fecha; foco retorna a “Abrir menu”; `onCloseAutoFocus` + `scrollIntoView` parity Lovable |
| LOV-UX-004 Collapse por medida | PASS | 390: `data-nav-collapsed=true`, trigger flex; 1440: `false`, trigger none, nav visível (não só MQ) |
| Expertise na nav | PASS | Desktop + menu: Projetos, Experiência, **Expertise**, Sobre, Contato |
| Arquitetura / tokens | PASS | `components/layout` + hooks feature; CSS tokens `--primary`/`--accent-text`/`--overlay`; Brand combinada |
| Lint/build | PASS | `yarn lint`/`yarn build` exit 0 (revalidado) |

---

## Issues

Nenhuma.

---

## Veredito

**DONE** — Header LOV-UX-001–004 + Expertise alinhados ao Lovable @ ba27f721…; PreferencesSlot reservado para TASK-017; chrome global em cases = TASK-019.
