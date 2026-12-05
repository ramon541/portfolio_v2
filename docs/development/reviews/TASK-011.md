# Review — TASK-011

**Tarefa:** Camada de conteúdo bilíngue  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-04  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/content/portfolio.ts` (`Locale`, `profile`, `coreStack`, `complementary`, `tools`, `copy` PT/EN, `getLocale`)
- `src/content/projects.ts` (Pulse/`mobile` + Nexus/`engineering`, `demo: true`, `getProject`, `demoLabel`)
- `src/content/metadata.ts` (`portfolioHead` SEO SSOT)
- Ausência de UI / rotas i18n / Zod / deps novas
- Lovable MCP: `get_project` + `read_file` dos três módulos @ SSOT `91ca9ee…`
- Rules: `01`, `03`, `18`, `19`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | PASS | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Camada tipada sob `src/content/` | PASS | Três módulos novos; `Locale` union; tipagem strict; sem `any`/`as` |
| Helpers `getLocale` / `getProject` / `demoLabel` / `portfolioHead` | PASS | Exportados nos módulos previstos |
| Projetos demo Pulse + Nexus (`demo: true`) | PASS | `slug: "mobile"` / `"engineering"`; ambos `demo: true` |
| Copy PT/EN idêntica ao Lovable @ `91ca9ee…` | PASS | Literais: portfolio 294/294, projects 74/74, metadata 18/18 — 0 diffs; código whitespace-normalized idêntico |
| `profile.github` / `linkedin` / `resume` = `null` (LOV-FUNC-003) | PASS | Mesmos `null` do Lovable; email SSOT preservado |
| Apostrophe tipográfica / `résumé` | PASS | U+2019 em `I’m`/`Let’s`; `résumé`/`Résumé` preservados |
| Sem hardcode inventado fora da SSOT | PASS | Multiset de strings = Lovable; sem links profissionais inventados |
| Sem UI / rotas i18n / Zod / deps | PASS | Sem consumers fora de `src/content/`; sem `[locale]`; Zod adiado; `package.json` intacto |
| Arquitetura (`01`) | PASS | Conteúdo em `src/content/` (SSOT de dados); sem acoplamento a features/UI |
| TypeScript (`03`) | PASS | `import type` em projects; union `Locale`; helpers tipados; Zod não forçado |
| Fidelidade (`18`) | PASS | Textos portados sem reescrita de marketing |
| `yarn lint` | PASS | Reexecutado pelo Reviewer — exit 0 |
| `yarn build` | PASS | Reexecutado pelo Reviewer — exit 0 (Next 16.5.0 Turbopack; `○ /`, `○ /_not-found`) |
| DoD: parity strings + lint/build; sem commit Developer | PASS | Conferido independentemente; working tree pré-`/gcp` |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `src/content/{portfolio,projects,metadata}.ts` @ `91ca9ee99589a10381055b6a6aaf906457c3f0ae`.

| Aspecto | Lovable | Next |
|---|---|---|
| `profile` links | `github`/`linkedin`/`resume` = `null` | Idem |
| `copy.pt.hello` / `en.hello` | Strings SSOT (+ U+2019 no EN) | Idem |
| Demos | Pulse + Nexus, `demo: true` | Idem |
| `portfolioHead` | Title/description/OG + `noindex` em case | Idem (consumo Next Metadata → TASK-029) |
| Formatação | Menos blank lines | Blank lines estilo local; tokens/strings idênticos |

---

## Observações (não bloqueantes)

1. Wiring UI/rotas i18n fica em TASK-014+ — esperado.
2. `portfolioHead` ainda não consumido pela Metadata API — TASK-029.
3. Diferença apenas de blank lines vs Lovable; conteúdo normalizado idêntico.
4. TECH-007 na auditoria → RESOLVED com este DONE.

---

## Issues (REV-*)

Nenhuma.

---

## Veredito

**DONE** — Camada bilíngue em `src/content/` com parity de strings PT/EN vs Lovable @ `91ca9ee…`, helpers no escopo, links profissionais `null`, sem UI/i18n/Zod; lint/build reexecutados com sucesso.
