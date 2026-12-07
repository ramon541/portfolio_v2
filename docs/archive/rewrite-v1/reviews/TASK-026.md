# Review — TASK-026

**Tarefa:** Contact Section (mailto)  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-05  
**Tentativa:** 1  
**Resultado:** DONE

---

## Escopo revisado

- `src/features/home/components/contact.tsx` (organism Server)
- `src/features/home/components/contact-pending.tsx` (client leaf para ícones brand)
- `src/styles/contact.css` + import em `src/app/globals.css`
- `src/components/layout/portfolio-shell.tsx` (Hero → … → About → Contact; stub `#contact` removido)
- Conteúdo: `copy[locale].contact` + `profile.email` + `linksPending` em `src/content/portfolio.ts`
- Lovable MCP: `get_project` + `read_file` `sections.tsx` / `styles.css` @ SSOT `91ca9ee99589a10381055b6a6aaf906457c3f0ae`
- Rules: `18`, `21`, `12`, `08` (sem form — DEC-005 / TECH-014)

---

## Verificação dos critérios

| Critério | Resultado | Evidência |
|---|---|---|
| Commit SSOT Lovable confirmado | **PASS** | `get_project` → `latest_commit_sha` = `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| mailto = `profile.email` | **PASS** | CTA + `.contact-email` → `mailto:ramondiasmonteiro@gmail.com` (= `profile.email`); CDP + snapshot |
| Visual contact-band | **PASS** | `border-block` 1px `--border`; `background: var(--card)`; light lab~100 / dark lab~8; h2 29→33→38→46 |
| Sem formulário inventado | **PASS** | Markup sem `<form>`; `document.forms.length === 0`; regra `08` N/A (DEC-005); sem Zod/Server Action de envio |
| CTA e e-mail usáveis em 320+ | **PASS** | CTA h=48; wrap ≤600; `overflow-wrap: anywhere` no e-mail; sem overflow CDP 320–1440 |
| Pending LinkedIn / GitHub | **PASS** | 2× `.pending-control`; EN “View LinkedIn” → `role=status` “Link not provided yet”; sem URLs inventadas |
| Wire PortfolioShell após About | **PASS** | Ordem Hero → Projects → Experience → Stack → AI → Skills → About → Contact; stub contact ausente |
| Prior sections intactas | **PASS** | ids `projects`/`experience`/`stack`/`ai`/`skills`/`about` presentes no snapshot/CDP |
| Tokens semânticos; sem hex locais | **PASS** | `contact.css` usa vars; sem hex ad hoc |
| Arquitetura (`01`/`06`/`07`/`12`) | **PASS** | Organism `features/home`; Server + client leaf; CSS de seção; `Container`/`Heading`/`Button`/`PendingButton`; mailto estático (sem superfície de input) |
| Sem redesign / inventar copy | **PASS** | Markup e textos = Lovable `Contact` / `portfolio.ts` |
| `yarn lint` | **PASS** | Reexecutado nesta sessão — exit 0 |
| `yarn build` | **PASS** | Reexecutado — Next 16.5.0 Turbopack; rotas OK |
| DoD Reviewer independente | **PASS** | MCP + lint/build + CDP/browser nesta sessão |

---

## Comparação amostral (Lovable → Next)

Fonte Lovable: `Contact` em `src/components/portfolio/sections.tsx` + `.contact-band` / `.contact-actions` / `.contact-meta` / `.contact-email` em `src/styles.css` @ `91ca9ee…`.

| Aspecto | Lovable | Next |
|---|---|---|
| Root | `<section id="contact" className="contact-band">` + `section container` | Idem + shared `Container className="section"` |
| Heading | 07 + label/title/description | Idem via shared `Heading` |
| CTA | `Button lg` + `mailto:${profile.email}` + Mail + ArrowUpRight | Idem |
| LinkedIn | `PendingButton` + `t.contact.linkedin` | `ContactLinkedInPending` |
| Meta | e-mail mailto + `PendingButton` GitHub | Idem (`ContactGitHubPending`) |
| Form | Ausente | Ausente (DEC-005) |
| CSS strategy | Desktop-first `max-width` 800/600/360 | Mobile-first `min-width` 601/801 + `max-width` 360 — bandas equivalentes |
| Desktop h2 | 46px | Idem (≥801) |
| ≤800 h2 | 38px | Idem (601–800) |
| ≤600 | wrap gap 12; h2 33; meta 11px | Idem (≤600) |
| ≤360 h2 | 29px | Idem |
| CTA `> a` | h 48 / pad 23 / 13px / radius 6 | Idem |
| Scroll reveal | `use-scroll-reveal` selectors | Adiado → TASK-028 |

---

## Smoke CDP / browser (Reviewer)

Servidor `yarn start --port 3230` (depois 3235) após `yarn build` desta sessão. Emulation + `Runtime.evaluate`.

| Viewport | h2 | actions wrap / gap | meta wrap / gap / font | overflow |
|---|---|---|---|---|
| 320 | 29 | wrap / 12 | wrap / 12 / 11 | não |
| 360 | 29 | wrap / 12 | wrap / 12 / 11 | não |
| 600 | 33 | wrap / 12 | wrap / 12 / 11 | não |
| 601 | 38 | nowrap / 20 | nowrap / 35 / 12 | não |
| 800 | 38 | nowrap / 20 | nowrap / 35 / 12 | não |
| 801 | 46 | — | — | não |
| 1440 | 46 | — | — | não |

- mailto CTA + e-mail: `mailto:ramondiasmonteiro@gmail.com`; CTA height 48; forms=0; pending=2  
- Light bandBg lab~100; dark lab~8  
- PT: `07 / CONTATO`, “Entrar em contato”  
- EN: `07 / CONTACT`, “Get in touch” / “View LinkedIn” + status “Link not provided yet”  
- Seções anteriores intactas; stub `#contact` ausente  

---

## Não comparado / limitações

- Sem pixel-diff lado a lado vs baselines PNG nem matriz completa 360/375/768.
- Scroll reveal = TASK-028.
- Classe Lovable `.contact-pending` existe no CSS SSOT mas não é usada no markup Contact (Lovable nem Next).

---

## Observações (não bloqueantes)

1. Client leaf `contact-pending.tsx` — correto (ícones brand não serializam Server→Client); padrão alinhado ao HeroSocial.
2. Mobile-first inversion das media queries Lovable — bandas 320–360 / ≤600 / 601–800 / ≥801 fiéis.
3. `emailPending` no copy permanece unused (também não usado no Contact Lovable — e-mail real via `profile.email`).

---

## Issues

Nenhuma (REV-* vazio).

---

## Veredito

**DONE** — Contact Section fiel ao Lovable @ `91ca9ee…` (heading 07, contact-band, mailto CTA + e-mail visível, PendingButton LinkedIn/GitHub, sem form); feature `home` + wiring após About; seções anteriores intactas; lint/build OK; reveal deferido corretamente. `/gcp` autorizado pelo workflow.
