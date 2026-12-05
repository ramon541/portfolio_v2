# Review — TASK-028

**Tarefa:** Scroll reveal e animações hero  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-05  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/hooks/use-scroll-reveal.ts` (IntersectionObserver + reduced-motion skip)
- `src/components/layout/scroll-reveal-main.tsx` (client leaf `main#main`)
- `src/components/layout/portfolio-shell.tsx` (wiring)
- `src/styles/motion.css` + import em `src/app/globals.css`
- Comentários em hero/section CSS (sem animações inventadas)
- Lovable MCP: `get_project` + `read_file` `use-scroll-reveal.ts` + `styles.css` motion @ SSOT `91ca9ee99589a10381055b6a6aaf906457c3f0ae`
- Rules: `18`, `11`, `05` (+ `01`, `02`, `21` para offsets mobile-first)

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | **PASS** | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Reveal ao scroll (`data-reveal`) | **PASS** | Hook idêntico ao Lovable (seletores, `rootMargin: 0px 0px -64px 0px`, stagger `% 5`); CDP: 35 pending → 35 visible após scroll |
| Hero entry com delays | **PASS** | CSS sob `prefers-reduced-motion: no-preference`; CDP: `editorial-entry@0.08s`, `identity-entry@0.18s`, `orbit-entry@0.28s` |
| `prefers-reduced-motion` desliga motion | **PASS** | Hook remove attrs; `motion.css` + `base.css` `animation/transition: none`; CDP `Emulation.setEmulatedMedia(reduce)`: attrs 0; hero/orbit `animation: none`; project `opacity: 1` / `transition: none` |
| Sem animações inventadas | **PASS** | Keyframes/delays/seletores = Lovable `styles.css` @ `91ca9ee…`; só inversão mobile-first dos offsets about/timeline (regra `21`) |
| Arquitetura React (client mínimo) | **PASS** | Shell Server; client só em `ScrollRevealMain` + hook (`"use client"`); efeito sincroniza IO externo (regra `05`) |
| A11y motion + focus-within | **PASS** | Reduce desliga attrs e CSS; `[data-reveal="pending"]:focus-within` presente (parity Lovable) |
| `yarn lint` | **PASS** | Reexecutado nesta sessão — exit 0 |
| `yarn build` | **PASS** | Reexecutado — Next 16.5.0 Turbopack; exit 0 |
| DoD Reviewer independente | **PASS** | MCP + lint/build + CDP comportamental nesta sessão |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `src/hooks/use-scroll-reveal.ts` + bloco `[data-reveal]` / hero entry em `src/styles.css` @ `91ca9ee…`.

| Aspecto | Lovable | Next |
|---|---|---|
| Seletores reveal | 13 seletores (heading→contact-meta) | Idem |
| Observer | threshold 0; rootMargin `-64px` bottom | Idem |
| Skip in-view / reduce | `top < innerHeight`; `motion.matches` → return | Idem |
| Stagger delay | `index % 5` em siblings de item | Idem |
| Tokens timing | duration 850ms; easing; stagger 110ms | Idem (`tokens.css`) |
| Distance | 48px ≤600 / 64px >600 | Idem via `tokens/responsive.css` |
| About/timeline X | ±32 desktop; ±16 @ max-width 600 | ±16 base; ±32 @ min-width 601 (inversão mobile-first) |
| Hero entry | editorial / identity / orbit + delays | Idem sob `no-preference` |
| Reduce CSS | `[data-reveal]` force visible + base `animation: none !important` | Idem (`motion.css` + `base.css`) |
| Boundary | `useScrollReveal` no `main` do Portfolio | `ScrollRevealMain` client leaf |

---

## Smoke CDP / browser (Reviewer)

Servidor `yarn start --port 3328` após `yarn build` desta sessão. Emulation + `Runtime.evaluate`.

### Motion on (default)

| Métrica | Valor |
|---|---|
| `[data-reveal]` alvos | 35 (todos os seletores Lovable presentes) |
| Antes do scroll | pending 35 / visible 0 |
| Após scroll completo | pending 0 / visible 35 |
| Hero 2º child | `editorial-entry` delay `0.08s` |
| Monogram | `identity-entry` delay `0.18s` |
| Orbit | `orbit-entry` delay `0.28s` |
| Sample pending | opacity 0; transition `opacity, translate, scale` |

### `prefers-reduced-motion: reduce`

| Métrica | Valor |
|---|---|
| `matchMedia` reduce | true |
| `[data-reveal]` attrs | 0 |
| Hero / monogram / orbit | `animation: none` |
| `.project-item` | opacity 1; transition none |

---

## Não comparado / limitações

- Sem pixel-diff vs preview Lovable; evidência comportamental (attrs/computed styles), não frame-by-frame.
- Matriz completa 320–1920 não reexecutada (escopo = motion; layout já coberto em TASK-019–026).
- Focus-within reveal via teclado não exercitado nesta sessão (CSS parity confirmada).

---

## Observações (não bloqueantes)

1. Offsets about/timeline em `601px` honram o `max-width: 600px` inclusivo do Lovable (padrão já usado nas seções).
2. Um elemento pode permanecer `pending` no último frame do scroll máximo por `rootMargin -64px` até um nudge/`scrollIntoView` — mesmo contrato do Lovable; após nudge → 35 visible.

---

## Issues

Nenhuma (REV-* vazio).

---

## Veredito

**DONE** — Scroll reveal + hero entry fiéis ao Lovable @ `91ca9ee…`; reduced motion desliga attrs e animações; sem animações inventadas; lint/build OK. `/gcp` autorizado pelo workflow.
