# Auditoria — Portfólio, Ramon Dias v2 (Lovable)

**Data:** 2026-12-06  
**Auditor:** Planner (Cursor)  
**Escopo:** Leitura do código Lovable v2 + brand kit local + estado do Next `portfolio_v2` (`rewrite-v2`). Sem alterações no Lovable.

---

## 1. Identificação do projeto Lovable

| Campo | Valor |
|---|---|
| Nome | **Portfólio, Ramon Dias v2** |
| Project ID | `cd23562f-96e5-4679-b5cb-da6622de5e54` |
| Editor | https://lovable.dev/projects/cd23562f-96e5-4679-b5cb-da6622de5e54 |
| Preview | https://id-preview--cd23562f-96e5-4679-b5cb-da6622de5e54.lovable.app |
| Publicado | **Não** (`is_published: false`) |
| Commit SSOT | `8007420390ecb94b0067935e03f07e6dde00b5e9` (foto profissional na Sobre; base visual anterior `ba27f721…`) |
| Screenshot MCP | disponível via `latest_screenshot_url` |
| Stack Lovable | TanStack Start + Vite + React 19 + Tailwind 4 + shadcn |
| Handoff interno | `docs/portfolio-handoff.md` (Iterations 02–03) |
| Marca | **ramon.** · Hidden Identity / Cyber Cyan · kit `ramon-brand-kit-v1/` |

**Descrição oficial:** portfólio bilíngue, dois temas, cases CineMap/Terra Valor; contato WhatsApp autorizado; demais canais/evidências pendentes.

---

## 2. Fontes acessadas

| Fonte | Status |
|---|---|
| MCP `get_project` / `list_files` / `read_file` / `grep_files` @ SSOT | OK |
| `docs/portfolio-handoff.md`, `content.ts`, `home.tsx`, `shell.tsx`, `__root.tsx`, `navigation.ts`, north-star | OK |
| Brand kit `ramon-brand-kit-v1/` (LEIA-ME, tokens CSS/JSON, logos, manual PDF) | OK |
| Preview HTML `id-preview` | Provável auth — capturar baselines quando possível |
| URL pública | **Ausente** — projeto não publicado |
| Arquivo v1 | `docs/archive/rewrite-v1/` — **não** é SSOT |

---

## 3. Rotas e páginas

| ID | Rota Lovable | Equivalente Next (DEC-V2-010) | Conteúdo |
|---|---|---|---|
| LOV-UI-001 | `/` + `?lang=en` (omitido = PT) | `/` (PT) · `/pt` · `/en` | Home completa |
| LOV-UI-002 | `/projetos/cinemap` (+ search) | `/[locale]/projects/cinemap` | Case CineMap |
| LOV-UI-003 | `/projetos/terra-valor` (+ search) | `/[locale]/projects/terra-valor` | Case Terra Valor |
| LOV-UI-004 | 404 / error | `not-found` + error UI localizados | Localizados |

**DEC-V2-010 (TASK-005):** Lovable usa search `lang`; Next usa **path locale** (`pt`/`en`) com parity de copy e preservação de hash no switcher (TASK-017). Detalhe e tabela de rotas alvo em `TASKS.md` → TASK-005.

### Seções da home (ordem)

| ID | Âncora | Seção |
|---|---|---|
| LOV-UI-010 | hero | Hero + Evolution Lines |
| LOV-UI-011 | `#projects` | Projetos (CineMap, Terra Valor) |
| LOV-UI-012 | `#experience` | Experiência (timeline qualitativa) |
| LOV-UI-013 | `#expertise` | Expertise (Mobile / Full Stack / Infra) |
| LOV-UI-014 | `#about` | Sobre & abordagem |
| LOV-UI-015 | `#contact` | Contato (WhatsApp primário) |
| LOV-UI-016 | footer | Footer (símbolo RD + meta) |

**Nav (5):** Projetos, Experiência, Expertise, Sobre, Contato.

**Removido vs v1:** seções Stack / AI / Skills isoladas; cases Pulse/Nexus; PendingButton genérico como padrão de CTA.

---

## 4. Componentes (feature)

| ID | Componente Lovable | Papel Next |
|---|---|---|
| LOV-UI-020 | `PortfolioHome` | `features/home` |
| LOV-UI-021 | `PortfolioHeader` + menu Dialog | `components/layout` |
| LOV-UI-022 | `PortfolioFooter` | layout |
| LOV-UI-023 | `Brand` (combinada / symbolOnly) | `components/shared` |
| LOV-UI-024 | `PortfolioPreferences` | shared/client |
| LOV-UI-025 | `EvolutionLines` / `ProjectMedia` | graphics |
| LOV-UI-026 | Case study page | `features/projects` |
| LOV-UI-027 | Button `editorial*` | `components/ui` |

shadcn usados de fato: Button, Dialog (menu). Demais UI kit Lovable = ruído scaffold — **não** portar em massa.

---

## 5. Tokens e tipografia

### Brand kit (SSOT de marca)

Ver `docs/brand/README.md` + `ramon-brand-kit-v1/tokens/*`.  
Next (TASK-006): `src/styles/tokens.css` + `theme.css` — **HEX/sRGB do kit**.

| Família | Uso |
|---|---|
| Space Grotesk | Display / identificação hero |
| Geist | Corpo |
| Geist Mono | Labels técnicos |

### Drift OKLCH (Lovable runtime vs kit)

Lovable `src/styles.css` @ `ba27f721…` declara: *“Color-equivalent integration of the official sRGB tokens; originals stay in design-reference.”*  
Runtime usa OKLCH; `src/design-reference/ramon.tokens.css` = kit HEX (idêntico ao kit no repo).

| Semântico (light) | Kit HEX | Lovable OKLCH (equivalente) |
|---|---|---|
| `--background` | `#F7F7F7` | `oklch(0.976138784 0.000000036 0)` |
| `--primary` / `--accent-text` | `#0369A1` (sky-700) | `oklch(0.49998238 0.119289785 242.74902)` |
| `--brand` | `#22D3EE` (cyan-400) | `oklch(0.797115823 0.133887533 211.530189)` |
| `--logo` | `#111111` | `oklch(0.177637772 0.000000007 0)` |

| Semântico (dark) | Kit HEX | Lovable OKLCH (equivalente) |
|---|---|---|
| `--background` | `#101010` | `oklch(0.173042308 0.000000006 0)` |
| `--primary` / `--accent-text` | `#22D3EE` (cyan-400) | `oklch(0.797115823 0.133887533 211.530189)` |
| `--logo` | `#F5F5F5` | `oklch(0.970150766 0.000000036 0)` |

**Decisão Next:** manter HEX do kit (SSOT de marca). Não converter inventando OKLCH. Equivalência sRGB documentada acima; sem preferência visual inventada.

### Layout (handoff Lovable)

- Max width **1200px**, grid **12 / 8 / 4**, espaçamento base **4px**, raios oficiais do kit  
- Tipografia mínima visível ≥ **12px**  
- Wordmark: letras `--logo`, ponto `--primary` (geometria oficial)

### Breakpoints CSS (`styles.css` @ SSOT)

**Anexo completo (matriz LOV-RESP, gutters, grid, hero/Evolution Lines, gaps Next):** [LOVABLE-RESP.md](./LOVABLE-RESP.md) (TASK-004).

| ID | Query | Notas |
|---|---|---|
| LOV-RESP-000 | base (≥1200) | Desktop; container `calc(100% - 96px)` → gutter 48px; max **1200px** |
| LOV-RESP-001 | `max-width: 1199px` | Gutter 32px; hero/gaps comprimidos |
| LOV-RESP-002 | `max-width: 1023px` | Hero 3/2; expertise/spans tablet |
| LOV-RESP-003 | `max-width: 767px` | Stack 1 col; **hero compacto**; **Evolution Lines reduzido** (art 128px) |
| LOV-RESP-004 | `max-width: 389px` | Gutter 16px; CTAs full-width; art 112px |
| LOV-RESP-005 | `prefers-reduced-motion: reduce` | Sem animation/transition; scroll auto |

Grid: intenção handoff **12/8/4**; CSS usa **12-col + spans** e colapsa para **1fr** em ≤767 (sem `repeat(8|4)` no SSOT).  
Nav desktop→menu: **ResizeObserver** (espaço real), não só MQ.  
Matriz QA Lovable: 320→2560 (13 larguras) × 2 temas × 2 idiomas × 3 páginas.

---

## 6. UX / comportamento

| ID | Comportamento |
|---|---|
| LOV-UX-001 | Skip link → `#main-content` |
| LOV-UX-002 | Nav ativa por seção (reading line sob header) |
| LOV-UX-003 | Menu mobile: Escape, focus return, scroll após fechar |
| LOV-UX-004 | Collapse nav por medida real (ResizeObserver) — não só breakpoint |
| LOV-UX-005 | Tema light/dark toggle; system só como inicial; `ramon-theme` + anti-FOUC |
| LOV-UX-006 | Idioma PT/EN preservando hash/posição |
| LOV-UX-007 | WhatsApp `wa.me` + mensagem localizada; nova aba; envio manual |
| LOV-UX-008 | Reduced motion desliga transições / smooth scroll |
| LOV-UX-009 | Modo apresentação `review` vs `public` (`presentation.ts`) |
| LOV-UX-010 | Contatos secundários só se aprovados/configurados |

---

## 7. Conteúdo e dados

| ID | Fonte | Notas |
|---|---|---|
| LOV-FUNC-001 | `content.ts` | Copy bilíngue completa |
| LOV-FUNC-002 | `projectRecords` / `caseContent` | CineMap, Terra Valor; evidências vazias |
| LOV-FUNC-003 | `contacts.ts` | WhatsApp autorizado; demais pendentes |
| LOV-FUNC-004 | `experience.ts` | Modelo tipado; lista verificada pode estar vazia |
| LOV-FUNC-005 | `portfolioMeta` / robots | Review → `noindex`; produção TBD |

**Proibido inventar:** links LinkedIn/GitHub/e-mail/currículo, métricas, screenshots de produto, empresas/datas oficiais sem autorização.

**Sem formulário de contato** (DEC alinhada ao Lovable).

---

## 8. Assets

| ID | Asset | Origem |
|---|---|---|
| LOV-ASSET-001 | Assinatura / combinada / símbolo SVG | Brand kit + Lovable `Brand` |
| LOV-ASSET-002 | Favicons light/dark | Kit + `public/favicon-*.svg` Lovable |
| LOV-ASSET-003 | Evolution Lines | `graphics.tsx` |
| LOV-ASSET-004 | Capas conceituais projetos | SVG conceitual até mídia real |

---

## 9. Gaps Next (`rewrite-v2`) vs Lovable v2

| Área | Estado Next | Ação |
|---|---|---|
| Feature-Based + shadcn | Presente (legado v1) | Reusar arquitetura; **substituir** UI/tokens/conteúdo |
| Tokens / tema | Identidade v1 / kit parcial | Substituir pelo brand kit + Lovable v2 |
| Fontes | Inter / Space Grotesk / JetBrains | → Space Grotesk / Geist / Geist Mono |
| Seções | Stack, AI, Skills, Pulse/Nexus | → Expertise; CineMap/Terra Valor |
| Contato | mailto-centric | → WhatsApp primário + directory |
| i18n | Path `/pt` `/en` | **DEC-V2-010:** manter path (parity de copy vs search Lovable) |
| Brand kit | Pasta local | Versionar + exportar para `public/` |
| Responsivo | `Container` max 1200 + `px-6` fixo; sem `--breakpoint-*` / gutters stepped | Ver gaps G1–G10 em [LOVABLE-RESP.md](./LOVABLE-RESP.md) → TASK-009 |

---

## 10. Impedimentos

| ID | Descrição | Impacto |
|---|---|---|
| IMP-V2-001 | Projeto Lovable **não publicado** (preview 401 / publish 404) — matriz TASK-003 = Next interim + MCP hero; re-capturar Lovable quando público | TASK-003 / TASK-032 / TASK-036 |
| IMP-V2-002 | Canais LinkedIn/GitHub/e-mail/currículo sem dados | Contato parcial — env keys prontas; valores humanos pendentes (TASK-034) |
| IMP-V2-003 | Evidências de cases / mídias reais ausentes | Cases honestos (conceitual) |
| IMP-V2-004 | Empresa/cargos/períodos não divulgáveis ainda | Experiência qualitativa |
| IMP-V2-005 | Número WhatsApp não deve vazar em docs públicos | Mitigado — só `NEXT_PUBLIC_WHATSAPP_E164` / `.env.local`; `.env.example` sem número (TASK-034) |

---

## 11. Decisões sugeridas

| ID | Decisão | Status |
|---|---|---|
| DEC-V2-001 | Stack/arquitetura Next mantidas; SSOT visual = Lovable v2 + brand kit | Aprovado |
| DEC-V2-010 | i18n Next: path locale (`/pt`,`/en`) com parity de copy (search Lovable) | Decidido (default path · TASK-005) |
| DEC-V2-011 | Modo presentation parity Lovable: default `review` (noindex + avisos); `public` só em produção autorizada | Decidido (default review · TASK-035) |
| DEC-V2-012 | Sem formulário; WhatsApp + canais aprovados | Aprovado (Lovable) |

---

## 12. Critério de pronto da auditoria

- [x] Commit SSOT registrado  
- [x] Rotas/seções/componentes inventariados  
- [x] Brand kit vinculado  
- [x] Breakpoints e gaps Next mapeados  
- [x] Matriz LOV-RESP completa + gaps tokens Next (TASK-004 → [LOVABLE-RESP.md](./LOVABLE-RESP.md))  
- [ ] Baselines PNG light/dark multi-viewport (TASK)  
- [ ] Publicação Lovable ou procedimento de preview estável (TASK-036 — Next sitemap/robots/canonical preparados; domínio live pendente — [PUBLISH.md](./PUBLISH.md))
