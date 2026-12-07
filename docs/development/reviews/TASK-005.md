# Review — TASK-005

**Tarefa:** Confirmar DEC i18n (path vs `?lang=`)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-06  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- Outcome DEC-V2-010 em `docs/development/TASKS.md` (TASK-005)
- Ponte em `docs/development/LOVABLE-AUDIT.md` (§ rotas + tabela DEC)
- Comentário de bloqueio em `src/config/locale.ts`
- Critérios: DEC registrada; rotas alvo para TASK-015
- DoD: DEC aprovada pelo responsável **ou** default path documentado
- Rules: `18`, `19`, `00`, `04` + Next i18n guide

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| DEC registrada em TASKS | PASS | DEC-V2-010 → **Decidido (default path)**; outcome + rationale + tabela Lovable↔Next na TASK-005; índice DEC alinhado |
| Rotas alvo definidas para TASK-015 | PASS | Tabela `/`, `/pt`, `/en`, `/[locale]/projects/{cinemap,terra-valor}`, not-found; TASK-015 critérios atualizados |
| DoD: default path documentado | PASS | Responsável indisponível declarado; default path `/pt`/`/en` + parity de copy + hash → TASK-017 |

---

## Verificação independente vs SSOT Lovable + Next

| Claim | Resultado | Evidência Reviewer |
|---|---|---|
| SSOT SHA `ba27f721…` | PASS | MCP `get_project` → `latest_commit_sha` = `ba27f72172ee447ce09385c1d19ffcbc7da4e7be` |
| Lovable idioma = search `lang` | PASS | `settings.ts`: `validatePortfolioSearch` → só `lang==="en"`; omitido = PT; `AGENTS.md` L38 search state |
| Códigos conteúdo `pt-BR` \| `en` | PASS | `preferences.tsx` L23; `__root.tsx` `html lang` / notFound / error |
| Home EN = `/?lang=en` | PASS | Search carrier; path Lovable permanece `/` |
| Cases `/projetos/cinemap` \| `terra-valor` + search | PASS | Rotas MCP + `Link … search={{ lang: locale }}` em shell/home/case-study |
| Hash preservado no switch (LOV-UX-006) | PASS | `preferences.tsx` `changeLanguage`: `navigate({ hash: location.hash, resetScroll: false, … })` + scroll correction |
| 404 localizado via `search.lang` | PASS | `__root.tsx` `NotFoundComponent` / `ErrorComponent` |
| Next scaffold = path locale | PASS | `LOCALES=["pt","en"]`; `src/app/[locale]/page.tsx` + `generateStaticParams`; root `/` = PT |
| Path Next alinhado à doc App Router | PASS | `node_modules/next/dist/docs/app/guides/internationalization.md` — sub-path `/[lang]/…` |
| Segmento case `projects` (≠ Lovable `projetos`) | PASS | Explicitamente documentado como adaptação App Router (não espelho literal) |

---

## Diff do Developer (ciclo 1)

- `docs/development/TASKS.md` — DEC-V2-010 outcome, rotas alvo, ponte TASK-015, status READY_FOR_REVIEW
- `docs/development/LOVABLE-AUDIT.md` — rotas LOV-UI-* + DEC Decidido
- `src/config/locale.ts` — comentário referencia DEC-V2-010 (sem mudança de runtime)

Sem alteração de comportamento de produto — coerente com escopo DOCS/DEC. Comment-only em `locale.ts` aceitável.

---

## Observações (não bloqueantes)

1. Lovable `changeLanguage` escreve `lang: "pt-BR"` ao voltar para PT, mas `validatePortfolioSearch` descarta qualquer valor ≠ `"en"` — URL efetiva PT fica sem query (omitido = PT). A tabela DEC descreve corretamente o carrier público.
2. Next guide ilustra redirect de `/` → `/{locale}`; este projeto mantém `/` como PT default sem redirect — escolha documentada e compatível com o DoD (não exige mirror 1:1 do mecanismo Lovable).
3. Implementação de rotas (TASK-015) e switcher/hash (TASK-017) corretamente fora de escopo.

---

## Issues

Nenhuma (sem `REV-*`).

---

## Veredito

**DONE** — critérios e DoD PASS. DEC-V2-010 fechada com **default path** documentado; Lovable confirmado como search `?lang=`; Next path `/pt`/`/en` coerente com scaffold e guia oficial de i18n; rotas alvo suficientes para TASK-015.
