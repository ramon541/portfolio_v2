# Review — TASK-016

**Tarefa:** Preferences (PT/EN + tema)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/components/shared/preferences.tsx` (novo — client PT/EN + Moon/Sun)
- `src/components/shared/preferences-slot.tsx` (preenchido com `Preferences`)
- `src/components/layout/header.tsx` (`PreferencesSlot locale={locale}`)
- `src/styles/header.css` (remoção do placeholder `.preferences-slot`)
- ThemeProvider/`ramon-theme` (TASK-008) + `LOCALE_STORAGE_KEY` (`ramon-locale`)
- Lovable MCP: `get_project` + `read_file` `src/components/portfolio/preferences.tsx` + CSS Preferences @ SSOT `91ca9ee99589a10381055b6a6aaf906457c3f0ae`
- Rules: `17`, `18`, `11`, `06`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | **PASS** | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Switcher PT/EN vs Lovable (LOV-UI-024 / LOV-UX-005) | **PASS** | Markup `language-switch` + `aria-label` Idioma/Language; links PT/EN; `aria-current="page"` no locale ativo |
| Persistência `ramon-locale` | **PASS** | Smoke CDP: mount `/pt` → `localStorage ramon-locale=pt`; clique EN → `/en` + `ramon-locale=en`; `document.documentElement.lang` `pt-BR`/`en` |
| Path preservado no switcher | **PASS** | Em `/pt/projects/mobile`: EN → `/en/projects/mobile` (`localeHref` + `isLocale`) |
| Redirect `/` com `ramon-locale=en` | **PASS** | Smoke: set `en` + navigate `/` → `/en` (LocaleRootRedirect TASK-014) |
| Toggle sol/lua + ThemeProvider (LOV-UX-004) | **PASS** | `useTheme`/`setTheme`; smoke: dark→light escreve `ramon-theme=light`; reload com `dark` mantém `.dark` |
| Ícones Moon (light) / Sun (dark) | **PASS** | CSS `dark:` (Moon `block dark:hidden`, Sun `hidden dark:block`); smoke confirma displays |
| Sem UI de tema “system” | **PASS** | Sem seletor/terceira opção; `themes={["light","dark"]}` no provider; system só como default interno |
| PreferencesSlot no Header | **PASS** | Slot renderiza `<Preferences locale={…} />`; CSS `.preferences` / `.language-switch` / `.control-divider` parity Lovable |
| a11y labels (`11`) | **PASS** | `aria-label` tema = `copy[locale].theme` (“Alternar tema” / “Switch theme”); `title` igual; `type="button"`; ícones `aria-hidden` |
| Arquitetura shared (`06`) | **PASS** | Client em `components/shared/`; Header só passa `locale`; sem inventar tema de marca |
| Theming (`17`) | **PASS** | Integra `ThemeProvider`/`ramon-theme`; não manipula `.dark` direto; light/dark do Lovable |
| Fidelidade visual (`18`) | **PASS** | Estrutura/CSS alinhados ao Lovable Preferences; ícones Lucide Moon/Sun; gaps responsivos header herdados |
| `yarn lint` | **PASS** | Reexecutado — exit 0 |
| `yarn build` | **PASS** | Reexecutado — Next 16.5.0; rotas `/`, `/pt`, `/en`, cases |
| DoD Reviewer independente | **PASS** | MCP + lint/build + smoke CDP (locale/tema/path/redirect/320) nesta sessão |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `src/components/portfolio/preferences.tsx` + CSS Preferences @ `91ca9ee…`.

| Aspecto | Lovable | Next |
|---|---|---|
| Layout PT / EN + divider + icon button | `.preferences` + `.language-switch` + `.control-divider` + ghost icon | Idem (CSS em `header.css`) |
| Locale storage | `localStorage.setItem("ramon-locale", locale)` + `lang` | Idem via `LOCALE_STORAGE_KEY` |
| Theme persistence | `classList` + `setItem("ramon-theme", …)` | `setTheme` → ThemeProvider (`ramon-theme`) — integração correta TASK-008 |
| Links locale | `Link to="/pt"` / `"/en"` (home only) | `localeHref` preserva path (critério explícito da TASK) |
| Ícone | `useState(dark)` pós-mount Moon/Sun | CSS `.dark` visibility (evita mismatch de hidratação; mesma aparência) |
| a11y tema | `aria-label`/`title` = `copy[locale].theme` | Idem |
| Terceira opção UI | Ausente | Ausente |

---

## Smoke CDP (Reviewer)

Servidor `yarn start --port 3020` após build.

| Cenário | Resultado |
|---|---|
| `/pt` mount | `ramon-locale=pt`; lang `pt-BR`; Preferences no Header; Moon/Sun conforme tema |
| Toggle tema | `.dark` off; `ramon-theme=light`; Moon visível |
| Clique EN | URL `/en`; `ramon-locale=en`; labels EN (“Switch theme” / “Language”) |
| Case `/pt/projects/mobile` | EN href `/en/projects/mobile`; tema `light` persiste |
| `/` + `ramon-locale=en` + `ramon-theme=dark` | Redirect `/en`; `.dark` + labels EN |
| Viewport 320 | Preferences visível (~96×42); sem overflow horizontal |

---

## Observações (não bloqueantes)

1. Lovable navega só para `/pt`\|`/en`; Next preserva path — intencional (critério de aceite).
2. Default `system`/`prefers-color-scheme` permanece no ThemeProvider sem UI — parity TASK-008 + escopo “sem terceira opção”.
3. Em `/` o switcher aponta para `/pt`\|`/en` (não permanece em `/`) — documentado pelo Developer; aceitável.
4. Sem pixel-perfect vs baselines PNG nesta TASK (escopo controles Header).
5. Metadata “Create Next App” — TASK-029.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — Preferences PT/EN + toggle sol/lua alinhados ao Lovable @ `91ca9ee…` (LOV-UI-024 / LOV-UX-004–005); persistência `ramon-locale` + ThemeProvider `ramon-theme`; PreferencesSlot preenchido; a11y OK; sem UI de tema system; lint/build e smoke CDP reexecutados com sucesso. TECH-005 → RESOLVED.
