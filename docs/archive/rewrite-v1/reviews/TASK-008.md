# Review — TASK-008

**Tarefa:** ThemeProvider light/dark + anti-FOUC  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/components/providers/theme-config.ts` (key `ramon-theme` + script anti-FOUC)
- `src/components/providers/theme-provider.tsx` (client boundary `next-themes`)
- `src/app/layout.tsx` (Server Component + script no `<head>` + `ThemeProvider` wrapping `children`)
- Ausência de Preferences UI / toggle sol-lua (TASK-016)
- Tokens `.dark` + `@custom-variant dark` (pré-condição TASK-006)
- Lovable MCP: `get_project` + `read_file` `src/routes/__root.tsx` + `src/components/portfolio/preferences.tsx` @ SSOT `91ca9ee…`
- Rules: `17`, `18`, `05`, `04`, `01`, `19`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | PASS | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| LOV-UX-004: classe `.dark` | PASS | `attribute="class"` no `ThemeProvider`; tokens `.dark` em `tokens.css`; `@custom-variant dark (&:where(.dark, .dark *))` |
| LOV-UX-004: `localStorage` `ramon-theme` | PASS | `THEME_STORAGE_KEY = "ramon-theme"`; `storageKey` no provider; Lovable `__root`/`preferences` usam a mesma key |
| LOV-UX-004: anti-FOUC + `prefers-color-scheme` | PASS | Script blocking no `<head>` via `getThemeInitScript`; núcleo idêntico ao Lovable; extensão `t==='system'` para parity com `defaultTheme="system"` |
| Layout raiz Server Component | PASS | `layout.tsx` sem `"use client"`; só importa provider client |
| Client boundary só no provider | PASS | `"use client"` exclusivo em `theme-provider.tsx` |
| `suppressHydrationWarning` só no `<html>` | PASS | Única ocorrência em `src/` está no `<html>` do root layout (igual Lovable `RootShell`) |
| Sem Preferences UI | PASS | Sem Moon/Sun/toggle/Preferences em `src/`; API `useTheme`/`setTheme` exportada para TASK-016 |
| Sem terceiro tema de marca como opção de UI | PASS | `themes={["light","dark"]}`; `enableSystem` = fallback de ausência (comportamento Lovable), não seletor “system” na UI |
| Arquitetura (`01` / `04` / `17`) | PASS | Provider em `components/providers/`; config server-safe separada; RSC preservado |
| React (`05`) | PASS | Componente funcional; tema via Context (`next-themes`) transversal legítimo |
| Escopo respeitado | PASS | Sem UI de preferências; sem inventar identidade; lang do script Lovable deferido (TASK-018) |
| `yarn lint` | PASS | Reexecutado pelo Reviewer — exit 0 |
| `yarn build` | PASS | Reexecutado pelo Reviewer — exit 0 (Next 16.5.0 Turbopack; `○ /`, `○ /_not-found`) |
| DoD: parity key + `.dark` + anti-FOUC, layout server, sem toggle | PASS | Conferido independentemente vs Lovable SSOT |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `__root.tsx` + `preferences.tsx` @ `91ca9ee99589a10381055b6a6aaf906457c3f0ae`.

| Aspecto | Lovable | Next |
|---|---|---|
| Storage key | `ramon-theme` | `THEME_STORAGE_KEY` = `ramon-theme` |
| Aplicação dark | `classList.toggle('dark', …)` no `<html>` | Idem via script + `next-themes` `attribute="class"` |
| Anti-FOUC | Script síncrono no `<head>` de `RootShell` | Script síncrono no `<head>` do root layout |
| Fallback sem preferência | `!t && matchMedia('(prefers-color-scheme: dark)')` | Idem + `t==='system'` (default `next-themes`) |
| Persistência no toggle | `setItem("ramon-theme", "dark"\|"light")` | API pronta (`setTheme`); UI = TASK-016 |
| `suppressHydrationWarning` | No `<html>` | No `<html>` |
| Temas de marca | light / dark (toggle binário) | `themes={["light","dark"]}` |
| Provider | Manual (sem next-themes) | `next-themes@0.4.6` (autorizado TASK-001) — arquitetura superior, comportamento alinhado |

Script Next (núcleo tema):

```text
t==='dark'||((!t||t==='system')&&matchMedia('(prefers-color-scheme: dark)').matches)
```

Script Lovable (núcleo tema):

```text
t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)
```

Diferença documentada e aceitável: tratamento de `"system"` para hidratação com `defaultTheme="system"` / `enableSystem`. Parte `lang` do script Lovable permanece fora do escopo (TASK-018).

---

## Observações (não bloqueantes)

1. `next-themes` pode adicionar classe `light` além de toggle `.dark` — compatível com tokens `:root` / `.dark` (já notado pelo Developer).
2. `enableColorScheme` atualiza `color-scheme` — alinhado a `color-scheme: dark` nos tokens `.dark`.
3. Toggle visual Preferences (LOV-UX-004 UI) permanece em TASK-016; TECH-005 continua PARTIAL até lá.
4. Sem claim pixel-perfect de seções light/dark neste ciclo.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — ThemeProvider com `next-themes` (storage `ramon-theme`, classe `.dark`, fallback system/`prefers-color-scheme`), script anti-FOUC no `<head>` em parity com Lovable `__root.tsx` @ `91ca9ee…`, root layout Server Component com client boundary só no provider, `suppressHydrationWarning` apenas no `<html>`, sem Preferences UI nem terceiro tema de marca; lint/build reexecutados com sucesso.
