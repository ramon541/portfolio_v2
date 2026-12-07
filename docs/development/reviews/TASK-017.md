# Review — TASK-017

**Tarefa:** Preferences (idioma + tema)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-06  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `Preferences` + `PreferencesSlot` no Header
- `switchLocalePath` (DEC-V2-010)
- ThemeProvider `setTheme` light/dark (LOV-UX-005)
- Critérios: hash/posição ao trocar idioma; sem UI System
- DoD: smoke locale/tema
- Rules: `17`, `18`, `11`, `08` N/A, `19`, `20`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Hash/posição ao trocar idioma (LOV-UX-006) | PASS | CDP: `/pt#experience` → `/en#experience`; `scrollY` estável (3276); `ramon-locale=en`; copy EN |
| Sem UI System indevida (LOV-UX-005) | PASS | Só light/dark no toggle; `themes={["light","dark"]}` no provider; CDP sem labels System/Sistema; `ramon-theme=light` após toggle |
| Labels a11y | PASS | EN: “Switch to Portuguese”; theme “Light · Switch to Dark”; `aria-pressed` no tema |
| Persistência | PASS | `localStorage` `ramon-theme` + `ramon-locale`; anti-FOUC já em TASK-008 |
| Lint/build | PASS | `yarn lint` exit 0; build prévio OK; `/en` HTTP 200 |

---

## Issues

Nenhuma.

---

## Veredito

**DONE** — Preferences LOV-UX-005/006 alinhados ao Lovable @ ba27f721… com path locale (DEC-V2-010); sem UI System; smoke CDP OK.
