# Review — TASK-028

**Tarefa:** Motion / reduced-motion  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-07  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/styles/tokens.css` — `--motion-ease`
- `src/styles/base.css` — wipe global `prefers-reduced-motion` (LOV-RESP-005 / LOV-UX-008)
- `src/styles/components/{projects,contact,hero}.css` — fallbacks/tokens alinhados; remoção de overrides locais redundantes/`transform: none` extra
- `docs/development/baselines/evidence/task-028-motion-cdp.json`
- `docs/development/LOVABLE-RESP.md` (G8 RESOLVED)
- Rules: `18`, `19`, `21` (LOV-RESP-005), `11` (reduced-motion)

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Sem animações extras (parity Lovable) | PASS | Lovable @ `ba27f721…`: **0** `@keyframes`; só transitions discretas + wipe. Next: sem `@keyframes` em `src/`; diff não adiciona animações novas; `--motion-ease` + durations batem o SSOT |
| Evidência reduce on/off | PASS | CDP Reviewer independente `allPass: true` (normal vs reduce) |
| DoD CDP motion | PASS | `Emulation.setEmulatedMedia` + `Runtime.evaluate` em `http://127.0.0.1:3928/pt` |

---

## Evidências (Reviewer — independente)

### SSOT Lovable `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`

- MCP `get_project`: `latest_commit_sha` = SSOT.
- `grep_files` `@keyframes` → **0** matches.
- `src/styles.css`: `--motion-quick: 180ms`; `--motion-ease: cubic-bezier(0.2, 0.8, 0.2, 1)`.
- Wipe idêntico ao Next:

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
  }
}
```

### Diff Next

- Token `--motion-ease` portado; transitions usam tokens (orbit `300ms` + ease; editorial/nav/hero `motion-quick`).
- Wipe global em `base.css`; overrides locais de reduce removidos (evita `transform: none` além do SSOT).
- Remoção de fallbacks inline `cubic-bezier(...)` em favor do token.

### CDP (Reviewer)

- Servidor: `next start -p 3928` pós-`yarn build`.
- Método: Playwright CDPSession `Emulation.setEmulatedMedia(prefers-reduced-motion)` + `Runtime.evaluate`.
- Artefato: `/tmp/task-028-reviewer-motion-cdp.json` (espelha assertions do Developer em `baselines/evidence/task-028-motion-cdp.json`).

| Modo | Achados |
|---|---|
| `no-preference` | `matchMedia(reduce)=false`; `scroll-behavior: smooth`; `--motion-quick`/ease presentes; editorial `0.18s`; hero-scroll `0.18s`; orbit `0.3s`; nav `::after` `0.18s` |
| `reduce` | `matchMedia=true`; `scroll-behavior: auto`; amostras editorial/nav/hero/orbit/project `transitionProperty: none` / `0s`; probe `animate-in` → `animationName: none` |

`assertions.allPass: true`

### Lint / build

- `yarn lint` → exit **0**
- `yarn build` → exit **0** (Next 16.5.0)

---

## Issues

Nenhum bloqueante.

### Observações (não-REV)

- `.project-copy h3 svg` no Next usa `var(--motion-ease)`; Lovable usa só `var(--motion-quick)`. Mesma duração/efeito hover — não é animação extra.
- Probe `animate-in` sob `no-preference` resolve `enter`/`0.15s` (tw-animate / Sheet pré-existente TASK-010). Wipe em reduce cobre (LOV-RESP-005). Lovable também importa `tw-animate-css`.
- `.next-case > svg` / `.contact-channels a` ausentes na home sem env/canais — wipe global cobre quando presentes.

---

## Limitações

- CDP na home `/pt` (1440×900); case page não amostrada nesta review (transitions `next-case` já no CSS + wipe global).
- Preview Lovable público 401 — SSOT via MCP `read_file`/`grep_files` no commit pinado.

---

## Veredito

**DONE** — critérios obrigatórios PASS com evidência independente no ciclo 1. Prosseguir `/gcp`.

---

## Próximo estado

- Status TASKS: `DONE`
- Próxima elegível sugerida: **TASK-029** (fila batch ativa)
