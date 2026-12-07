# Review — TASK-035

**Tarefa:** Presentation review vs public (se DEC-V2-011)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente — não resume Developer)  
**Data:** 2026-12-07  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/features/portfolio/presentation.ts` — API review/public + comentário DEC-V2-011
- `src/features/portfolio/presentation.test.ts` — testes de regra (default, `isReview`, `indexingPolicy`, `approvedHttps`)
- `docs/development/TASKS.md` — outcome DEC-V2-011 + registro Developer
- `docs/development/LOVABLE-AUDIT.md` — DEC-V2-011 Decidido (default review)
- Consumers existentes: Metadata API / layout robots / avisos `isReview` (Projects, Experience, Contact, About, Footer, Case)
- Rules: `10`, `12`, `13`, `19`, `20`

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| DEC-V2-011 fechada | PASS | TASKS tabela DECs + outcome documentado (default `review`); LOVABLE-AUDIT `Decidido (default review · TASK-035)` — deixou de ser `Pendente` |
| Parity Lovable `presentation.ts` | PASS | MCP Lovable @ `ba27f721…` ≡ Next: `PresentationMode`, `portfolioPresentation.mode: "review"`, `isReview`, `indexingPolicy` (`noindex, nofollow` / `index, follow`), `approvedHttps` |
| DoD testes de regra + smoke | PASS | Reviewer: Vitest + smoke HTTP abaixo |

---

## Evidências (Reviewer — independente)

### Parity Lovable (MCP)

`src/lib/portfolio/presentation.ts` @ `ba27f72172ee447ce09385c1d19ffcbc7da4e7be` — mesma API e default `review` que `src/features/portfolio/presentation.ts`.

### Runner / build

```text
yarn test  → 20/20 passed (exit 0); presentation.test.ts incluído
yarn lint  → exit 0
yarn build → exit 0 (Next 16.5.0)
```

### Smoke (`next start` `:5036`)

| Rota | HTTP | robots |
|---|---|---|
| `/` | 200 | `noindex, nofollow` |
| `/pt` | 200 | `noindex, nofollow` |
| `/en` | 200 | `noindex, nofollow` |
| `/pt/projects/cinemap` | 200 | `noindex, nofollow` |

Avisos review:

- PT: `.private-note` (2), `.pending-note` (2), footer “Protótipo em revisão”
- EN: `.private-note` (2), footer “Prototype under review”

---

## Issues

Nenhum bloqueante (`REV-*`).

### Observações (não-REV)

- Modo `public` → `index, follow` coberto por Vitest; HTML runtime permanece em `review` (DEC + ponte TASK-036).
- Flip produção = mudança explícita de `portfolioPresentation.mode` + autorização publish (fora do escopo).

---

## Limitações

- Sem `robots.txt`/sitemap físico (TASK-036).
- Smoke não monta site em `public` (default documentado).

---

## Veredito

**DONE** — DEC fechada, parity Lovable confirmada, DoD (Vitest + smoke) atendido com evidência independente.
