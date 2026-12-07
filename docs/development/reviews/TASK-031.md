# Review — TASK-031

**Tarefa:** Performance imagens/fontes  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-07  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/components/shared/graphics/project-media.tsx` — `next/image` + `sizes` + `preload` (case) / `loading="lazy"` (preview/evidence)
- `src/styles/components/graphics.css` — classes `__img` para `fill` + `object-fit: cover`
- `src/config/fonts.ts` — `adjustFontFallback: true` + `display: "swap"`
- `next.config.ts` — `images.formats` AVIF/WebP
- Rules: `09`, `19`, `20`
- SSOT Lovable `graphics.tsx` @ `ba27f721…` (sizes)

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| `sizes`/prioridade hero quando aplicável | PASS | `PREVIEW_SIZES` / `EVIDENCE_SIZES` = Lovable; hero = SVG Evolution Lines (sem raster LCP → prioridade N/A); case cover `preload` (Next 16; `priority` deprecado) |
| Build size sanity | PASS | Notas no `TASKS.md` revalidadas via `.next/diagnostics/route-bundle-stats.json` + artefatos `.next/static` |
| DoD notas + build | PASS | Notas presentes; `yarn lint`/`yarn build` exit 0 (Reviewer) |
| Sem claims Lighthouse sem evidência | PASS | Nenhum score Lighthouse alegado |

---

## Evidências (Reviewer — independente)

### Código / SSOT

- Lovable `ProjectMedia` sizes: `(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 50vw, 640px`; evidence: `(max-width: 767px) calc(100vw - 40px), 50vw` — parity no Next.
- Contêiner `.project-real-media` mantém `position: relative` + `aspect-ratio` (CLS) para `fill`.
- `media` dos cases = `null` (IMP-V2-003) — caminho `next/image` preparado; runtime atual usa `ProjectGraphic` SVG.
- Tipagem Next 16: `preload?: boolean`; `priority` marcado `@deprecated`.

### Lint / build

- `yarn lint` → exit **0**
- `yarn build` → exit **0** (Next **16.5.0** Turbopack)

### Build size (revalidado nesta sessão)

Fonte: `.next/diagnostics/route-bundle-stats.json` (First Load JS **uncompressed**):

| Rota | Bytes | KB |
|---|---|---|
| `/` | 628009 | 613.3 |
| `/[locale]` | 652383 | 637.1 |
| `/[locale]/projects/[slug]` | 652383 | 637.1 |
| `/_not-found` | 496655 | 485.0 |

Artefatos: `.next/static` ≈ **1012.6 KB**; CSS ≈ **61.2 KB**; woff2 **14** arquivos ≈ **189.9 KB**. Sem Lighthouse/CWV de lab.

---

## Issues

Nenhum bloqueante.

### Observações (não-REV)

- Total `.next/static` ~1.0 MB nesta máquina vs ~1.1 MB nas notas do Developer — variação aceitável de artefato; First Load JS bate 1:1.
- Lovable usava `loading="lazy"` também no case; Next aplica `preload` no cover do case (melhoria LCP futura quando houver raster) — coerente com o critério da TASK.
- `adjustFontFallback: true` é default do `next/font/google`; explícito documenta intenção anti-CLS.

---

## Limitações

- Sem mídia raster aprovada (IMP-V2-003) — otimizador/`preload` não exercitados em runtime de produção atual.
- Sem medição Lighthouse/CWV nesta review.
- First Load = bytes JS uncompressed (não transfer gzip/brotli).

---

## Veredito

**DONE** — critérios obrigatórios PASS com evidência independente no ciclo 1. Prosseguir `/gcp`.

---

## Próximo estado

- Status TASKS: `DONE`
- Próxima elegível sugerida: **TASK-032** (fila 032+)
- `/gcp` hashes: `31935e7`, `7f05ce3`, `36502f9`, `cefd134`
