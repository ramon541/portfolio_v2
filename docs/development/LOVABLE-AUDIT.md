# Auditoria — Portfólio, Ramon Dias (Lovable)

**Data da auditoria:** 2026-12-04  
**Auditor (Planner):** Cursor Planner Agent  
**Escopo:** Leitura integral do código Lovable + inspeção do repositório Next.js `portfolio_v2`. Sem modificações no Lovable ou na UI Next.

---

## 1. Identificação do projeto Lovable

| Campo | Valor |
|---|---|
| Nome | Portfólio, Ramon Dias |
| Project ID | `16d2d058-200e-4499-8a53-81f0c5f97705` |
| Workspace | Ramon's Lovable (`0hU3eYWwSMzCkk39Qfqq`) |
| Editor | https://lovable.dev/projects/16d2d058-200e-4499-8a53-81f0c5f97705 |
| Preview | https://id-preview--16d2d058-200e-4499-8a53-81f0c5f97705.lovable.app (HTML 401 sem auth) |
| URL pública | https://bilingual-work-and-wonder.lovable.app/ |
| Screenshot | https://screenshot2.lovable.dev/lovp_5nwpcvxdqn9hdbwtd9j5m23mp6/36932623b5d88f7ee852a088c7fa21ef_1796432974627.png |
| Commit SSOT atual (publicado) | `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |
| Commit auditoria inicial | `bde64b41478c880776d4a633ea031f4e9cf4c217` *(drift — preferir commit publicado)* |
| last_edited_at | 2026-12-05T01:09:15.117Z |
| Publicado | Sim (`is_published: true`, `publish_audience: public`) |
| Stack Lovable | TanStack Start + Vite + React 19 + Tailwind 4 + shadcn (New York) |

**Descrição oficial:** site bilíngue (PT/EN), dois temas, projetos demonstrativos substituíveis, contato por e-mail.

---

## 2. Fontes efetivamente acessadas

| Fonte | Status |
|---|---|
| Lovable MCP `get_me` / `list_projects` / `get_project` | Acessado |
| `list_files` (árvore completa) | Acessado |
| `read_file` (styles, portfolio, sections, header, preferences, brand, routes, content, metadata, package.json, components.json, assets JSON, north-star) | Acessado |
| Screenshot `latest_screenshot_url` (hero light) | Acessado — armazenado em `docs/development/baselines/light/hero-mcp-official.png` (TASK-003) |
| URL pública publicada | **Acessível** — https://bilingual-work-and-wonder.lovable.app/ (TASK-003 ciclo 2) |
| Preview `id-preview` HTML | **Bloqueado sem login** — HTTP 401 + auth-bridge (evidência histórica em `baselines/evidence/auth-bridge-login.png`) |
| Comparação visual multi-viewport | **Viável** — PNGs 375/768/1440 light+dark em `docs/development/baselines/` (DEC-003) |
| Repositório Next local | Acessado |

Developer/Reviewer devem preferir o commit SSOT **publicado** `91ca9ee99589a10381055b6a6aaf906457c3f0ae` (drift vs auditoria `bde64b4…`).

---

## 3. Inventário de páginas e rotas

Estrutura: **landing por locale** + **páginas de case**. Não é SPA “sem rotas”, mas o conteúdo principal é single-page por locale.

| ID | Rota Lovable | Equivalente Next proposto | Conteúdo |
|---|---|---|---|
| LOV-UI-001 | `/` | `/` → redirect/preferência PT | Portfolio locale PT (com possível redirect EN via `localStorage`) |
| LOV-UI-002 | `/pt` | `/pt` | Portfolio completo PT |
| LOV-UI-003 | `/en` | `/en` | Portfolio completo EN |
| LOV-UI-004 | `/$locale/projects/mobile` | `/[locale]/projects/mobile` | Case Pulse (demo) |
| LOV-UI-005 | `/$locale/projects/engineering` | `/[locale]/projects/engineering` | Case Nexus (demo) |

### Seções da home (ordem)

| ID | Âncora | Seção |
|---|---|---|
| LOV-UI-010 | (hero) | Hero |
| LOV-UI-011 | `#projects` | Projetos selecionados |
| LOV-UI-012 | `#experience` | Experiência |
| LOV-UI-013 | `#stack` | Tech stack *(sem item de nav dedicado)* |
| LOV-UI-014 | `#ai` | Engenharia + IA |
| LOV-UI-015 | `#skills` | Competências |
| LOV-UI-016 | `#about` | Sobre |
| LOV-UI-017 | `#contact` | Contato |
| LOV-UI-018 | footer | Footer + voltar ao topo |

**Nav desktop/mobile:** Projetos, Experiência, Competências, Sobre, Contato → âncoras `projects`, `experience`, `skills`, `about`, `contact` (LOV-UX-001).

---

## 4. Inventário de componentes

### Feature / portfolio (custom)

| ID | Componente | Papel Next proposto |
|---|---|---|
| LOV-UI-020 | `Portfolio` | Feature composition |
| LOV-UI-021 | `Header` | `components/layout` ou `features/home` |
| LOV-UI-022 | `Footer` | layout/shared |
| LOV-UI-023 | `Brand` | shared |
| LOV-UI-024 | `Preferences` (PT/EN + theme) | shared/client |
| LOV-UI-025 | `Heading` | shared |
| LOV-UI-026 | `PendingButton` | shared |
| LOV-UI-027 | `Hero` | `features/home` |
| LOV-UI-028 | `Projects` + cards | `features/portfolio` |
| LOV-UI-029 | `Experience` | `features/about` ou `experience` |
| LOV-UI-030 | `Stack` | `features/services`/`stack` |
| LOV-UI-031 | `AISection` | feature |
| LOV-UI-032 | `Skills` | feature |
| LOV-UI-033 | `About` | feature |
| LOV-UI-034 | `Contact` | `features/contact` |
| LOV-UI-035 | Case study page | `features/portfolio` + route |

### shadcn usados de fato

| ID | Componente | Notas |
|---|---|---|
| LOV-UI-040 | `Button` | Primário / outline / ghost / icon |
| LOV-UI-041 | `Sheet` (+ Content/Trigger/Title/Description) | Menu mobile |

Catálogo shadcn completo existe no Lovable (dezenas de UI), mas **não** deve ser portado por atacado (YAGNI). Instalar sob demanda.

### Equivalentes / custom

- Ilustrações Hero (`identity-scene`), device Pulse, diagrama Nexus: **custom** (CSS + markup).
- `PendingButton`: custom sobre `Button`.
- Scroll reveal / animações hero: hooks + CSS (`use-scroll-reveal`).

---

## 5. Inventário de Design Tokens

Fonte: `src/styles.css` @ commit SSOT. **Valores abaixo são extraídos** — implementação Next deve espelhá-los em CSS (fonte de verdade da implementação = arquivos CSS do Next após TASK de tokens).

### Tipografia (LOV-TOKEN-010+)

| Token | Valor extraído |
|---|---|
| LOV-TOKEN-010 | `--font-sans`: Inter |
| LOV-TOKEN-011 | `--font-display`: Space Grotesk |
| LOV-TOKEN-012 | `--font-mono`: JetBrains Mono |
| LOV-TOKEN-013 | Body: 16px / line-height 1.65 |
| LOV-TOKEN-014 | Headings: weight 500, family display |

Carregamento Lovable: Google Fonts stylesheet (pesos Inter 400/500/600; JetBrains Mono 400/500; Space Grotesk 400–700).

### Cores light `:root` (LOV-TOKEN-020+)

| Token | OKLCH extraído |
|---|---|
| LOV-TOKEN-020 | `--background: oklch(0.981 0.004 258)` |
| LOV-TOKEN-021 | `--foreground: oklch(0.208 0.042 266)` |
| LOV-TOKEN-022 | `--card: oklch(1 0 0)` |
| LOV-TOKEN-023 | `--secondary: oklch(0.959 0.012 262)` |
| LOV-TOKEN-024 | `--border: oklch(0.922 0.014 261)` |
| LOV-TOKEN-025 | `--muted-foreground: oklch(0.446 0.043 257)` |
| LOV-TOKEN-026 | `--primary: oklch(0.488 0.202 268)` |
| LOV-TOKEN-027 | `--primary-foreground: oklch(1 0 0)` |
| LOV-TOKEN-028 | `--link: var(--primary)` |
| LOV-TOKEN-029 | `--destructive: oklch(0.577 0.245 27)` |
| LOV-TOKEN-030 | `--grid-line`, `--scene-blue`, `--art-*`, `--tech-blue`, `--logo-filter`, shadows |

### Cores dark `.dark` (LOV-TOKEN-040+)

Redefinições documentadas em `styles.css` (background ~0.17, primary ~0.622, link distinto, etc.). Ambos os temas existem no Lovable (LOV-UX-010).

### Radius / layout (LOV-TOKEN-050+)

| ID | Valor |
|---|---|
| LOV-TOKEN-050 | `--radius: 8px`; sm 4 / md 6 / lg 8 / xl 14 |
| LOV-TOKEN-051 | `.container`: `min(1200px, calc(100% - 96px))` |
| LOV-TOKEN-052 | Header height desktop 88px; mobile 73px |
| LOV-TOKEN-053 | Section padding ~86px (desktop); reduz em breakpoints |

### Motion (LOV-TOKEN-060+)

Reveal: `--reveal-distance: 64px`, duration 850ms, stagger 110ms; hero keyframes; `prefers-reduced-motion` respeitado.

### Classificação sugerida

- **Primitive:** OKLCH brand/neutrals, font families, radius base, spacing scale derived.  
- **Semantic:** primary/foreground/background/card/border/muted/link + art/scene tokens.  
- **Component:** header-height, hero-action-height, container max, brand widths.  
- **Responsive:** overrides em 1600 / 1100 / 800 / 600 / 360 (media queries Lovable).

---

## 6. Inventário de assets

| ID | Asset | Origem Lovable | Path Next (TASK-002) | Notas |
|---|---|---|---|---|
| LOV-ASSET-001 | `ramon-wordmark.svg` | `src/assets/ramon-wordmark.svg.asset.json` | `public/brand/ramon-wordmark.svg` | Logo header/footer; exportado 2026-12-04 |
| LOV-ASSET-002 | `ramon-monogram.svg` | asset JSON | `public/brand/ramon-monogram.svg` | Hero + About |
| LOV-ASSET-003 | `tech-react.svg` | asset JSON | `public/tech/tech-react.svg` | Stack |
| LOV-ASSET-004 | `tech-expo.svg` | asset JSON | `public/tech/tech-expo.svg` | Stack |
| LOV-ASSET-005 | `tech-typescript.svg` | asset JSON | `public/tech/tech-typescript.svg` | Stack |
| LOV-ASSET-006 | `tech-zod.svg` | asset JSON | `public/tech/tech-zod.svg` | Stack |
| LOV-ASSET-007 | `public/favicon.svg` | binary | `public/favicon.svg` | Favicon (MCP `read_file`) |
| LOV-ASSET-008 | Lucide icons | npm | — | UI icons |
| LOV-ASSET-009 | Google Fonts | CDN | — | Substituir por `next/font` no Next |

**IMP-002 resolvido (TASK-002 / DEC-002):** SVGs oficiais copiados para o Next. Estratégia: metadados MCP `read_file` nos `.asset.json` → download HTTP do preview `…lovable.app/__l5e/assets-v1/<asset_id>/<file>` (tamanhos = JSON); favicon via MCP `read_file` (`public/favicon.svg`). Sem placeholders; sem otimização destrutiva.

---

## 7. Inventário comportamental

| ID | Comportamento |
|---|---|
| LOV-UX-001 | Nav âncoras + active state via `IntersectionObserver` |
| LOV-UX-002 | Menu mobile `Sheet` |
| LOV-UX-003 | Skip link `#main` |
| LOV-UX-004 | Theme toggle light/dark + `localStorage` `ramon-theme` + script anti-FOUC (fallback `prefers-color-scheme` se sem preferência) |
| LOV-UX-005 | Locale PT/EN via rotas + `localStorage` `ramon-locale` |
| LOV-UX-006 | Smooth scroll + `scroll-padding-top: 100px` |
| LOV-UX-007 | Scroll reveal (`data-reveal`) |
| LOV-UX-008 | Animações de entrada do hero (respeitam reduced motion) |
| LOV-UX-009 | `PendingButton` — mensagem inline (currículo/GitHub/LinkedIn pendentes) |
| LOV-UX-010 | Contato: `mailto:ramondiasmonteiro@gmail.com` (sem formulário) |
| LOV-UX-011 | Cases demo com `noindex` |
| LOV-UX-012 | Footer “voltar ao topo” `#main` |
| LOV-FUNC-001 | Conteúdo bilíngue em `src/content/portfolio.ts` + `projects.ts` |
| LOV-FUNC-002 | Projetos demo Pulse + Nexus (`demo: true`) |
| LOV-FUNC-003 | profile.github/linkedin/resume = `null` (pendentes) |

**Não presente no Lovable (não inventar):** formulário de contato/orçamento, carrossel, filtros de galeria, CMS, auth, banco.

---

## 8. Responsividade

Breakpoints **extraídos do CSS** Lovable:

| Media | Comportamentos principais |
|---|---|
| `min-width: 1600px` | Hero tipografia/espaços maiores |
| `max-width: 1100px` | Nav mais compacta; hero 52px; princípios do hero-bottom ocultos |
| `max-width: 800px` | Nav desktop some; menu mobile; container `-48px`; grids comprimidos |
| `max-width: 600px` | Hero single column; project grid 1 col; AI workflow vertical; about/skills 1 col |
| `max-width: 360px` | Tipografia/CTAs ainda menores |

Mapeamento às resoluções de referência do plano:

| Viewport plano | Verificação |
|---|---|
| 375 / 390 | CSS `≤600`/`≤360`; baseline **375** light+dark capturado (TASK-003); 390 ideal pendente |
| 768 | Próximo de `≤800`; baseline **768** light+dark capturado (TASK-003) |
| 1024 | Entre 800–1100 — CSS only |
| 1440 | Baseline **1440** light+dark capturado (TASK-003); hero MCP ≈1920 também disponível |
| 1920 | Hero light MCP 1920×1080 capturado (TASK-003); full-page / demais seções pendentes |

**LOV-UX-020:** Matriz mínima 375/768/1440 light+dark **capturada** (TASK-003 ciclo 2) via URL pública; ideais adicionais ainda pendentes. Ver `docs/development/baselines/README.md`.

**Governança responsiva (Next):** regra `.cursor/rules/21-responsive-design.mdc`. Completar inventário estrutural e gaps em **TASK-033**; tokens/breakpoints em **TASK-034**; matriz final em **TASK-032**. Fidelidade não autoriza reproduzir overflow/a11y quebrados.

---

## 9. Estado do repositório Next (`portfolio_v2`)

| Item | Estado |
|---|---|
| Next / React / Tailwind | 16.5.0 / 19.3.1 / 4.3.3 — OK |
| Estrutura | Scaffold Create Next App (`app/` na raiz) — **sem** `src/`, features, DS |
| UI | Página default Next — **DIVERGENT** vs Lovable |
| shadcn / `components.json` | **Presente** (TASK-005 DONE) — style `new-york`, RSC, CSS variables, TW4; `cn()` em `src/lib/utils.ts`; Button/Sheet pendentes (TASK-009) |
| Zod | Transitivo ESLint apenas — não é dep direta |
| Tokens | **Presentes** (TASK-006 DONE) — `src/styles/{tokens,theme,base}.css` do Lovable @ `91ca9ee…`; `globals.css` só importa; dark via `.dark` |
| Fontes | **RESOLVED** (TASK-007 DONE) — Inter / Space Grotesk / JetBrains Mono via `next/font` em `src/config/fonts.ts`; Geist removido |
| i18n / temas manuais | Ausentes |
| Testes / Playwright | Ausentes |
| Cursor Rules | `00`–`18` presentes; `19` workflow a criar com o plano |
| Assets marca | Presentes em `public/brand/*`, `public/tech/*`, `public/favicon.svg` (TASK-002); scaffold Vercel residual ainda em `public/` |

---

## 10. Gap Analysis (resumo)

| ID | Item | Gap |
|---|---|---|
| TECH-001 | Feature-Based `src/` | **RESOLVED** (TASK-004 DONE) — App Router em `src/app`; pastas `components/*`, `features`, `styles`, `config`, `lib`, `hooks`, `types`; alias `@/*` → `./src/*` |
| TECH-002 | shadcn init + Button/Sheet | **RESOLVED** (TASK-005 + TASK-009 DONE) — `components.json` + `cn()` + Button/Sheet sob `src/components/ui/` alinhados ao Lovable (CTA 48px / radius 6px) |
| TECH-003 | Design tokens Lovable | **RESOLVED** (TASK-006 DONE) — tokens light/dark + `@theme inline` + motion/layout desktop; fontes `next/font` → TASK-007; responsive → TASK-034 |
| TECH-004 | Fontes oficiais | **RESOLVED** (TASK-007 DONE) — Inter / Space Grotesk / JetBrains Mono via `next/font`; CSS vars no layout; sem Geist/CDN |
| TECH-005 | Theme class `.dark` + toggle | **PARTIAL** — tokens `.dark` + ThemeProvider/`ramon-theme`/anti-FOUC (TASK-006/008 DONE); Preferences toggle UI → TASK-016 |
| TECH-006 | i18n rotas PT/EN | MISSING |
| TECH-007 | Conteúdo/portfolio data | **RESOLVED** (TASK-011 DONE) — `src/content/{portfolio,projects,metadata}.ts` com copy PT/EN parity Lovable @ `91ca9ee…`; demos Pulse/Nexus; links profissionais `null` |
| TECH-008 | Assets marca/tech | RESOLVED (TASK-002 DONE); consumo UI em TASK-010/022 |
| TECH-009 | Todas as seções UI | MISSING |
| TECH-010 | Case pages | MISSING |
| TECH-011 | SEO metadata bilíngue | MISSING / DIVERGENT |
| TECH-012 | Zod direto | MISSING (sem form Lovable; usar para deps/conteúdo tipado se autorizado) |
| TECH-013 | Preview visual autenticado / baselines | **MITIGADO** (TASK-003 ciclo 2) — URL pública + PNGs 375/768/1440 light+dark + hero MCP; preview `id-preview` segue 401 |
| TECH-014 | Cursor Rules vs form de contato | N/A no Lovable — **não** implementar form sem aprovação (fidelidade prevalece) |
| TECH-015 | Arquitetura responsiva (breakpoints Lovable, tokens, DoD 320–4K) | PARTIAL — regra `21` + TASK-033/034/032; implementação UI ainda MISSING |

MATCH: stack Next/React/TW versões alinhadas às rules; ESLint presente; strict TS.

---

## 11. Dependências externas e decisões de aprovação

| ID | Decisão |
|---|---|
| DEC-001 | Autorizar instalação: shadcn CLI deps (`class-variance-authority`, `clsx`, `tailwind-merge`, Radix Sheet/Slot, `lucide-react`), `zod` direto, opcional `next-themes` **ou** parity com script Lovable |
| DEC-002 | **Resolvida (TASK-002):** export via preview `/__l5e` + MCP `read_file` (favicon) → `public/brand|tech|favicon.svg` |
| DEC-003 | **Resolvida (TASK-003 ciclo 2):** URL pública `bilingual-work-and-wonder.lovable.app` + PNGs mínimos 375/768/1440 light **e** dark + hero MCP; inventário em `docs/development/baselines/README.md` |
| DEC-004 | Quando GitHub/LinkedIn/currículo reais estiverem disponíveis, substituir `PendingButton` |
| DEC-005 | Formulário de contato (mencionado em rules antigas de portfólio) **fora** do Lovable — requer aprovação explícita |

---

## 12. Limitações

1. ~~Preview sem qualquer evidência visual~~ — **mitigado em TASK-003 ciclo 2 (IMP-003):** URL pública + matriz 375/768/1440 light/dark + hero MCP; `id-preview` HTML permanece 401 (não bloqueia baselines).
2. ~~Binários SVG não lidos byte-a-byte via MCP~~ — **mitigado em TASK-002:** 001–006 baixados do preview `/__l5e` com parity de `size`; 007 via MCP `read_file` (preview `/favicon.svg` → 401).
3. ~~Screenshots dark / multi-viewport mínimos~~ — **mitigado em TASK-003 ciclo 2;** ideais 320/390/800/1100/1600/1920 ainda pendentes no inventário.
4. Lovable usa TanStack Start — arquitetura de código **não** deve ser copiada; apenas UI/UX/conteúdo/tokens.
5. Drift de commit SSOT: auditoria inicial `bde64b4…` → publicado `91ca9ee…` — preferir o commit atual documentado em `baselines/README.md`.

---

## 13. Referências para agentes

- Commit SSOT atual: `91ca9ee99589a10381055b6a6aaf906457c3f0ae` (auditoria inicial: `bde64b41478c880776d4a633ea031f4e9cf4c217`)
- URL pública: https://bilingual-work-and-wonder.lovable.app/  
- Arquivo visual principal: `src/styles.css`  
- Composição: `src/components/portfolio/*`  
- Conteúdo: `src/content/portfolio.ts`, `projects.ts`, `metadata.ts`  
- Backlog: `docs/development/TASKS.md`
