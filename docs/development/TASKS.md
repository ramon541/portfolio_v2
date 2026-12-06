# TASKS — Portfólio Ramon Dias (Next.js)

**Projeto Next:** `portfolio_v2`  
**Referência Lovable:** Portfólio, Ramon Dias · commit SSOT `91ca9ee99589a10381055b6a6aaf906457c3f0ae` · URL https://bilingual-work-and-wonder.lovable.app/  
**Auditoria:** [LOVABLE-AUDIT.md](./LOVABLE-AUDIT.md)  
**Reviews:** [reviews/](./reviews/)  
**Workflow:** `.cursor/rules/19-task-workflow.mdc`  
**Ciclo automático:** `.cursor/skills/task-cycle/SKILL.md` · comando `.cursor/commands/task-cycle.md` · handoff `.cursor/workflow/handoff.json` · run-state `.cursor/workflow/run-state.json`

---

## Instruções de utilização

1. **Ciclo (`/task-cycle`):** Orchestrator delega Developer → `READY_FOR_REVIEW` (sem commit) → Reviewer independente → `DONE` ou `CHANGES_REQUESTED` (relança Developer). Max **3** ciclos de correção por tarefa.  
2. **Modos:** `TASK-0XX` \| `next` \| `all` \| `batch N` \| `status` \| `resume` (ver skill). Default sem args = `next`. `batch`/`all` limitam a **5** tarefas por execução salvo teto explícito.  
3. **Aprovação:** só o Reviewer marca `DONE`; em seguida executa a skill `gcp` (commit atômico + push de código + review/docs). Developer não commitá no ciclo.  
4. Não reutilizar IDs; não renumerar; não enfraquecer critérios.  
5. Progresso = `DONE` / total de tarefas ativas (não canceladas).  
6. Não dispare `all`/`batch` só por existir o workflow — só sob invocação explícita.

### Papéis

| Papel | Responsabilidade |
|---|---|
| Orchestrator | Seleção de TASK, limites, handoff/run-state, delegação |
| Planner | Auditoria, backlog, dependências |
| Developer | Implementação (Task/subagent; sem commit no ciclo) |
| Reviewer | Aprovação independente + `/gcp` no `DONE` |
| QA (opcional) | Validação especializada sob demanda; não aprova |

### Status permitidos

`PENDING` · `IN_PROGRESS` · `READY_FOR_REVIEW` · `IN_REVIEW` · `CHANGES_REQUESTED` · `BLOCKED` · `DONE`

### Critérios globais de aceite

- Fidelidade ao Lovable (commit SSOT) quando a tarefa for visual/funcional.  
- Cursor Rules do projeto respeitadas (incl. `21-responsive-design` em UI).  
- Sem deps/versões sem autorização.  
- Sem inventar conteúdo/marca/assets.  
- Sem formulário de contato (não existe no Lovable) salvo DEC-005 aprovado.  
- Verificações declaradas = realmente executadas.  
- **UI responsiva:** funcionar desde 320 CSS px; adaptar intermediários; sem overflow horizontal involuntário, overlap ou corte indevido; tokens/layout compartilhados; evidências das viewports testadas; Reviewer independente para `DONE`.

---

## Resumo de progresso

| Métrica | Valor |
|---|---|
| Total ativas | 35 |
| PENDING | 6 |
| IN_PROGRESS | 1 |
| READY_FOR_REVIEW | 0 |
| IN_REVIEW | 0 |
| CHANGES_REQUESTED | 0 |
| BLOCKED | 0 |
| DONE | 28 |
| Conclusão | **80%** |

*Atualizar esta tabela a cada mudança de status.*

---

## Índice

| ID | Título | Fase | Prioridade | Deps | Status |
|---|---|---|---|---|---|
| TASK-001 | Autorizar e instalar dependências de fundação | 0 | P0 | NONE | DONE |
| TASK-002 | Exportar assets oficiais do Lovable | 0 | P0 | NONE | DONE |
| TASK-003 | Desbloquear preview autenticado / evidências | 0 | P1 | NONE | DONE |
| TASK-004 | Migrar estrutura Feature-Based `src/` | 1 | P0 | TASK-001 | DONE |
| TASK-005 | Inicializar shadcn/ui (CSS variables) | 1 | P0 | TASK-004 | DONE |
| TASK-006 | Extrair Design Tokens do Lovable | 2 | P0 | TASK-005 | DONE |
| TASK-007 | Configurar fontes oficiais (`next/font`) | 2 | P0 | TASK-004 | DONE |
| TASK-008 | ThemeProvider light/dark + anti-FOUC | 2 | P0 | TASK-006 | DONE |
| TASK-009 | Primitivos `Button` + `Sheet` + `cn` | 3 | P0 | TASK-005, TASK-006 | DONE |
| TASK-010 | Brand + favicon com assets oficiais | 3 | P0 | TASK-002, TASK-006 | DONE |
| TASK-011 | Camada de conteúdo bilíngue | 3 | P0 | TASK-004 | DONE |
| TASK-012 | Layout: Container, Section, Heading | 3 | P1 | TASK-006, TASK-007, TASK-034 | DONE |
| TASK-013 | PendingButton compartilhado | 3 | P1 | TASK-009 | DONE |
| TASK-014 | Rotas i18n App Router | 4 | P0 | TASK-004, TASK-011 | DONE |
| TASK-015 | Header + nav + skip link + Sheet mobile | 4 | P0 | TASK-009–014, TASK-010 | DONE |
| TASK-016 | Preferences (locale + tema) | 4 | P0 | TASK-008, TASK-014, TASK-009 | DONE |
| TASK-017 | Footer | 4 | P1 | TASK-010, TASK-009, TASK-011 | DONE |
| TASK-018 | Root Layout composição global | 4 | P0 | TASK-007, TASK-008, TASK-015–017 | DONE |
| TASK-019 | Hero Section | 5 | P0 | TASK-012, TASK-013, TASK-018 | DONE |
| TASK-020 | Projects Section | 5 | P0 | TASK-012, TASK-018, TASK-011 | DONE |
| TASK-021 | Experience Section | 5 | P1 | TASK-012, TASK-018 | DONE |
| TASK-022 | Stack Section | 5 | P1 | TASK-002, TASK-012, TASK-018 | DONE |
| TASK-023 | AI Section | 5 | P1 | TASK-012, TASK-018 | DONE |
| TASK-024 | Skills Section | 5 | P1 | TASK-012, TASK-018 | DONE |
| TASK-025 | About Section | 5 | P1 | TASK-010, TASK-012, TASK-013, TASK-018 | DONE |
| TASK-026 | Contact Section (mailto) | 5 | P0 | TASK-012, TASK-013, TASK-018 | DONE |
| TASK-027 | Páginas de case study | 5 | P1 | TASK-014, TASK-015, TASK-017, TASK-011 | DONE |
| TASK-028 | Scroll reveal + animações hero | 6 | P1 | TASK-019–026 | DONE |
| TASK-029 | SEO metadata bilíngue + robots cases | 7 | P1 | TASK-014, TASK-027 | DONE |
| TASK-030 | Acessibilidade e foco | 7 | P1 | TASK-015–027 | IN_PROGRESS |
| TASK-031 | Performance imagens/fontes | 7 | P2 | TASK-010, TASK-007, TASK-019–022 | PENDING |
| TASK-032 | Validação visual + responsiva final vs Lovable | 8 | P0 | TASK-028–031, TASK-033, TASK-034 | PENDING |
| TASK-033 | Auditoria responsiva do Lovable | 0 | P0 | NONE | DONE |
| TASK-034 | Responsive Design Tokens + breakpoints | 2 | P0 | TASK-006, TASK-033 | DONE |
| TASK-035 | Infraestrutura de testes responsivos | 7 | P2 | TASK-001 | PENDING |

### Paralelismo (após deps)

- TASK-001 ∥ TASK-002 ∥ TASK-003 ∥ TASK-033  
- Após TASK-004: TASK-007 ∥ TASK-011  
- Após TASK-006+033: TASK-034  
- Após TASK-006+009: várias seções Fase 5 em paralelo **se** arquivos distintos e Header/Layout prontos  
- TASK-021–025 paralelizáveis entre si após TASK-018  
- TASK-035 paraleliza com Fase 5–7 após autorização de deps de teste  

### Caminho crítico

`001 → 004 → 005 → 006 → 034 → 009 → 014 → 015/016 → 018 → 019 → … → 028 → 032`  
(+ `002` no caminho de Brand/Stack; `033` alimenta `034` e critérios de `032`)

---

## Impedimentos abertos

| ID | Descrição | Impacta |
|---|---|---|
| — | Nenhum impedimento aberto | — |

### Impedimentos resolvidos

| ID | Descrição | Resolução |
|---|---|---|
| IMP-001 | Autorização para instalar deps (shadcn, lucide, zod, radix, etc.) | Autorizado via `/task-cycle TASK-001` (2026-12-04); deps DEC-001 instaladas em TASK-001 |
| IMP-002 | Export dos SVGs Lovable (`/__l5e/...`) | Resolvido em TASK-002 (2026-12-04): SVGs baixados do preview `/__l5e` + favicon via MCP `read_file`; paths em `public/brand/*`, `public/tech/*`, `public/favicon.svg` (DEC-002) |
| IMP-003 | Preview HTML 401 + PNGs 375/768/1440 ausentes | Resolvido em TASK-003 ciclo 2 (2026-12-05): URL pública `bilingual-work-and-wonder.lovable.app` + PNGs light/dark mínimos; `id-preview` permanece 401 |

---

## Matriz de rastreabilidade (resumo)

| Requisito | Tarefas |
|---|---|
| LOV-UI-001–005 rotas | TASK-014, 027 |
| LOV-UI-010–018 seções | TASK-019–026, 017 |
| LOV-UI-020–035 componentes | TASK-009–027 |
| LOV-UI-040–041 shadcn | TASK-005, 009 |
| LOV-TOKEN-* | TASK-006, 007, 008 |
| LOV-ASSET-* | TASK-002, 010, 022 |
| LOV-UX-001–012 | TASK-015, 016, 026, 028, 008 |
| LOV-FUNC-001–003 | TASK-011, 020, 027 |
| TECH-001–013 | Fase 0–8 conforme gaps |
| TECH-014 form | Excluído — DEC-005 |
| TECH-015 responsive (breakpoints/tokens/DoD) | TASK-033, 034, 012, 015, 032, 035 |
| Regra `21` / DoD responsivo | Critérios em tarefas de UI + TASK-032 |

---

# Fases e tarefas detalhadas

## Fase 0 — Preparação

### TASK-001 — Autorizar e instalar dependências de fundação

**Status:** DONE  
**Fase:** 0 — Preparação  
**Prioridade:** P0  
**Complexidade:** S  
**Tipo:** FOUNDATION  
**Dependências:** NONE  
**Requisitos relacionados:** TECH-002, TECH-012, DEC-001

#### Objetivo

Obter autorização e instalar dependências necessárias à fundação (sem alterar versões de Next/React/TW).

#### Contexto

Repo só tem Next/React/TW. Lovable/rules exigem shadcn, utilitários e Zod direto.

#### Referência Lovable

`package.json` Lovable (deps usadas de fato: radix sheet/slot, cva, clsx, tailwind-merge, lucide, zod).

#### Escopo

- Lista explícita de pacotes a instalar.  
- Autorização registrada.  
- Instalação via yarn.  
- `zod` como dependência direta.

#### Fora do escopo

Implementar UI; instalar catálogo completo shadcn; Storybook/Playwright (salvo autorização separada).

#### Diretrizes técnicas

Manter Next 16.5.0 / React 19.3.1 / Tailwind 4.3.3. Preferir parity funcional Lovable, não copiar TanStack/Query.

#### Cursor Rules aplicáveis

`.cursor/rules/00-project-overview.mdc`, `01-architecture.mdc`, `14-ai-workflow.mdc`, `16-shadcn-ui.mdc`, `19-task-workflow.mdc`

#### Arquivos previstos

`package.json`, `yarn.lock`

#### Dependências e pré-condições

Aprovação do responsável (IMP-001). **Autorizado** via `/task-cycle TASK-001` pelo responsável do projeto (2026-12-04) — IMP-001 resolvido.

#### Checklist de implementação

- [x] Lista de deps proposta e aprovada  
- [x] Instalação executada  
- [x] Lockfile atualizado  
- [x] App ainda builda  

#### Critérios de aceite funcionais

- [x] Deps necessárias listadas no `package.json`  
- [x] `zod` é dependência direta  

#### Critérios de aceite visuais

- [x] N/A (sem UI)  

#### Critérios de aceite técnicos

- [x] Sem upgrade não autorizado de Next/React/TW  
- [x] Sem secrets no repo  

#### Validação esperada

`yarn install`; `yarn lint`; `yarn build` se viável.

#### Definition of Done

Reviewer confirma deps + build/lint sem regressão de scaffold.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)  
- Data: 2026-12-04  
- Arquivos alterados: `package.json`, `yarn.lock`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`  
- Resumo: Autorização IMP-001 registrada; instaladas deps de fundação DEC-001 via yarn (cva, clsx, tailwind-merge, Radix dialog/slot, lucide-react, zod 4.x, next-themes). Next/React/TW inalterados.  
- Decisões técnicas: Radix mínimo = `@radix-ui/react-dialog` (Sheet shadcn) + `@radix-ui/react-slot` (Button asChild); sem catálogo Radix completo; `next-themes` incluído para TASK-008; Zod 4.6.7 como dep direta; sem TanStack/Query nem UI/shadcn init.  
- Verificações executadas: `yarn add …`; `yarn lint`; `yarn build`  
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack, rotas `/` e `/_not-found` OK)  
- Evidências: `package.json` dependencies listam as 8 libs + stack pinada; `yarn.lock` atualizado; versões resolvidas: class-variance-authority@0.7.1, clsx@2.1.1, tailwind-merge@3.7.3, @radix-ui/react-dialog@1.3.2, @radix-ui/react-slot@1.5.1, lucide-react@1.87.0, zod@4.6.7, next-themes@0.4.6; next@16.5.0, react@19.3.1, react-dom@19.3.1, tailwindcss@4.3.3  
- Limitações: warning yarn sobre padrão zod unpack (transitivo ESLint vs direto 4.x) — não bloqueante; lucide-react resolveu 1.x (Lovable usava 0.575.x) — API de ícones permanece compatível para uso futuro; shadcn init / UI fora do escopo (TASK-005+)  
- Revisão ou commit de referência: `ca8fb2ddbf062f19e5bd3e974d6f894db2843650` (deps), `1932a1ce7c1f3ef2c797b10c93b35b985b600b25` (docs review)  

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)  
- Data: 2026-12-04  
- Tentativa de revisão: 1  
- Resultado: DONE  
- Relatório: docs/development/reviews/TASK-001.md  
- Revisão ou commit validado: `ca8fb2ddbf062f19e5bd3e974d6f894db2843650`, `1932a1ce7c1f3ef2c797b10c93b35b985b600b25`  
- Pendências: Nenhuma  

---

### TASK-002 — Exportar assets oficiais do Lovable

**Status:** DONE  
**Fase:** 0  
**Prioridade:** P0  
**Complexidade:** S  
**Tipo:** FOUNDATION  
**Dependências:** NONE  
**Requisitos relacionados:** LOV-ASSET-001–007, TECH-008, IMP-002, DEC-002

#### Objetivo

Trazer wordmark, monogram, ícones tech e favicon oficiais para o repositório Next.

#### Contexto

Assets vivem como `.asset.json` + URLs `/__l5e/...` no Lovable.

#### Referência Lovable

`src/assets/*.svg.asset.json`, `public/favicon.svg` · commit SSOT `bde64b41478c880776d4a633ea031f4e9cf4c217`

#### Escopo

- Baixar/exportar SVGs.  
- Colocar em `public/` ou `src/assets/` documentado.  
- Registrar paths na auditoria/TASKS.

#### Fora do escopo

Componentes Brand; recoloração; placeholders inventados.

#### Diretrizes técnicas

Preservar SVG original; não otimizar de forma destrutiva sem diff visual.

#### Cursor Rules aplicáveis

`18-lovable-design-fidelity.mdc`, `14-ai-workflow.mdc`, `19-task-workflow.mdc`

#### Arquivos previstos

`public/brand/*`, `public/tech/*`, `public/favicon.svg` (orientativo)

#### Paths exportados (DEC-002)

| ID | Asset Lovable | Path no Next |
|---|---|---|
| LOV-ASSET-001 | `ramon-wordmark.svg` | `public/brand/ramon-wordmark.svg` |
| LOV-ASSET-002 | `ramon-monogram.svg` | `public/brand/ramon-monogram.svg` |
| LOV-ASSET-003 | `tech-react.svg` | `public/tech/tech-react.svg` |
| LOV-ASSET-004 | `tech-expo.svg` | `public/tech/tech-expo.svg` |
| LOV-ASSET-005 | `tech-typescript.svg` | `public/tech/tech-typescript.svg` |
| LOV-ASSET-006 | `tech-zod.svg` | `public/tech/tech-zod.svg` |
| LOV-ASSET-007 | `favicon.svg` | `public/favicon.svg` |

Estratégia DEC-002: (1) ler metadados via MCP `read_file` nos `.svg.asset.json`; (2) baixar binários oficiais do preview público `https://id-preview--16d2d058-200e-4499-8a53-81f0c5f97705.lovable.app/__l5e/assets-v1/<asset_id>/<file>` com tamanho byte-a-byte igual ao `size` do JSON; (3) favicon via MCP `read_file` em `public/favicon.svg` (preview `/favicon.svg` retornou 401). Sem otimização destrutiva.

#### Checklist de implementação

- [x] Wordmark/monogram  
- [x] Ícones React/Expo/TS/Zod  
- [x] Favicon  
- [x] Paths documentados  

#### Critérios de aceite funcionais

- [x] Arquivos presentes e referenciáveis  

#### Critérios de aceite visuais

- [x] SVGs correspondem aos do Lovable (comparação lado a lado)  

#### Critérios de aceite técnicos

- [x] Sem URLs `/__l5e` hardcoded como única fonte  

#### Validação esperada

Diff de arquivos; inspeção visual dos SVGs.

#### Definition of Done

Reviewer confirma assets oficiais no repo.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)  
- Data: 2026-12-04  
- Arquivos alterados: `public/brand/ramon-wordmark.svg`, `public/brand/ramon-monogram.svg`, `public/tech/tech-react.svg`, `public/tech/tech-expo.svg`, `public/tech/tech-typescript.svg`, `public/tech/tech-zod.svg`, `public/favicon.svg`, `docs/development/TASKS.md`, `docs/development/LOVABLE-AUDIT.md`, `.cursor/workflow/handoff.json`  
- Resumo: Exportou LOV-ASSET-001–007 do Lovable (commit SSOT) para `public/brand`, `public/tech` e `public/favicon.svg`; resolveu IMP-002 e documentou DEC-002.  
- Decisões técnicas: Layout `public/brand/*` + `public/tech/*` + favicon na raiz de `public/`; binários originais sem SVGO; fonte primária = preview `/__l5e` (tamanhos = asset JSON); favicon via MCP `read_file`.  
- Verificações executadas: existência em disco; `Content-Type: image/svg+xml`; byte size vs asset JSON (001–006); inspeção de conteúdo (`<svg>`, titles React/Expo/TypeScript/Zod; wordmark paths; monogram/favicon path geometry correlata); sha256 prefixos registrados nas evidências.  
- Resultados: 7 SVGs presentes e referenciáveis localmente; tamanhos 001–006 idênticos ao Lovable; sem stub vazio.  
- Evidências: sizes — wordmark 2453, monogram 7922, react 2926, expo 451, typescript 1294, zod 515, favicon 7924; sha256[:16] — `4464ce74df0fc523`, `f6e63999390890b6`, `ab9136a1a4a8be72`, `fe31b54a03887873`, `7f023e8d1e767370`, `e8808a8b34a76aa0`, `83deff119697d73a`; origem URLs `/__l5e/assets-v1/<id>/…` no preview + MCP path `public/favicon.svg`.  
- Limitações: comparação visual lado a lado no preview autenticado ainda depende de IMP-003; favicon não re-baixável via preview HTTP (401) — conteúdo obtido só via MCP; scaffold SVGs Vercel em `public/` intactos (fora do escopo).  
- Revisão ou commit de referência: `1be97ae761ffe2dde5b43e5aa4703027c3b06ebf` (assets), `ab5b273ff378b55d05d5e2093832f285aefd647a` (docs review)  

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)  
- Data: 2026-12-04  
- Tentativa de revisão: 1  
- Resultado: DONE  
- Relatório: docs/development/reviews/TASK-002.md  
- Revisão ou commit validado: `1be97ae761ffe2dde5b43e5aa4703027c3b06ebf`, `ab5b273ff378b55d05d5e2093832f285aefd647a`  
- Pendências: Nenhuma (IMP-003 residual só para preview autenticado; assets verificados por parity `/__l5e` + MCP)

---

### TASK-003 — Desbloquear preview autenticado e baseline visual

**Status:** DONE  
**Fase:** 0  
**Prioridade:** P1  
**Complexidade:** S  
**Tipo:** VALIDATION  
**Dependências:** NONE  
**Requisitos relacionados:** LOV-UX-020, TECH-013, IMP-003, DEC-003

#### Objetivo

Garantir acesso ao preview Lovable e capturar baselines (light/dark, viewports chave) para reviews.

#### Escopo

- Acesso ao preview.  
- Screenshots de referência armazenados em local documentado (ex. `docs/development/baselines/`) **ou** links + procedimento.  
- Atualizar LOVABLE-AUDIT limitações quando resolvido.

#### Fora do escopo

Implementar UI Next.

#### Cursor Rules aplicáveis

`13-testing.mdc`, `18-lovable-design-fidelity.mdc`, `19-task-workflow.mdc`

#### Checklist de implementação

- [x] Procedimento de acesso documentado (auth-bridge / sessão humana / publish opcional)  
- [x] Baseline MCP hero light armazenado  
- [x] Inventário viewport × tema com paths + pendências honestas  
- [x] LOVABLE-AUDIT limitações / TECH-013 / DEC-003 atualizados  
- [x] Evidência do bloqueio auth-bridge versionada  
- [x] URL pública descoberta e usada para captura  
- [x] PNGs mínimos light 375/768/1440 no disco  
- [x] PNGs mínimos dark 375/768/1440 no disco  

#### Critérios de aceite

- [x] Preview/produção acessível ao time/agentes **OU** procedimento claro + IMP residual — **URL pública** `https://bilingual-work-and-wonder.lovable.app/` (HTTP 200); `id-preview` segue 401  
- [x] Baselines light mínimos **utilizáveis** para 375, 768, 1440 — PNGs no disco (`docs/development/baselines/light/w{375,768,1440}.png`)  
- [x] Ideal: 320, 390, 800, 1100, 1600, 1920 documentados no inventário (ainda pendentes de captura)  
- [x] Dark: matriz mínima 375/768/1440 capturada (`dark/w*.png`)  

#### Definition of Done

Reviewer confirma que regressão visual posterior é viável.

#### Nota

Completar mapeamento estrutural de breakpoints/problemas em TASK-033.

#### Registro de implementação

- Agente: Developer Agent (task-cycle, ciclo 2)  
- Data: 2026-12-05  
- Arquivos alterados: `docs/development/baselines/README.md`, `docs/development/baselines/light/{hero-mcp-official,w375,w768,w1440}.png`, `docs/development/baselines/dark/{README,w375,w768,w1440}.png`, `docs/development/LOVABLE-AUDIT.md`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`  
- Resumo: Descobriu URL pública via Publish dialog no editor; capturou matriz mínima light+dark 375/768/1440 via CDP; atualizou hero MCP; resolveu IMP-003/DEC-003/TECH-013; documentou drift SSOT `bde64b4…` → `91ca9ee…`.  
- Decisões técnicas: Usar produção pública (não republicar via `deploy_project`); CDP `Page.captureScreenshot` após `Emulation.setDeviceMetricsOverride` para dims CSS corretas; não inventar PNGs.  
- Verificações executadas: `get_project`; editor Publish dialog; `curl` 200 na URL pública / 401 no preview; CDP captures; `identify` + `sha256sum`.  
- Resultados: 6 PNGs viewport + hero MCP; hashes em `baselines/README.md`.  
- Evidências: paths e hashes acima; URL https://bilingual-work-and-wonder.lovable.app/  
- Limitações: ideais 320/390/800/1100/1600/1920 ainda não capturados; viewports são hero/above-fold (height 900), não full-page.  
- Revisão ou commit de referência: `d3736a1782d337bd2b9ea1be1308e98783dde790`, `5aa2b0039f692e71fef7c2648459d6f3e64dbab4`  

#### Registro de revisão (ciclo 1)

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)  
- Data: 2026-12-04  
- Tentativa de revisão: 1  
- Resultado: BLOCKED  
- Relatório: docs/development/reviews/TASK-003.md  
- Revisão ou commit validado: working tree (baselines + docs; sem commit — `/gcp` não executado)  
- Pendências (ciclo 1): REV-001 / REV-002 — **endereçadas no ciclo 2** (PNGs + URL pública).  

#### Registro de revisão (ciclo 2)

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)  
- Data: 2026-12-05  
- Tentativa de revisão: 2  
- Resultado: DONE  
- Relatório: docs/development/reviews/TASK-003.md  
- Revisão ou commit validado: `d3736a1782d337bd2b9ea1be1308e98783dde790`, `5aa2b0039f692e71fef7c2648459d6f3e64dbab4`  
- Disposition: REV-001 CLEARED (PNGs light 375/768/1440); REV-002 CLEARED (URL pública HTTP 200); DoD PASS  
- Pendências: Nenhuma  

---

## Fase 1 — Fundação arquitetural

### TASK-004 — Migrar estrutura Feature-Based `src/`

**Status:** DONE  
**Fase:** 1  
**Prioridade:** P0  
**Complexidade:** M  
**Tipo:** FOUNDATION  
**Dependências:** TASK-001  
**Requisitos relacionados:** TECH-001, LOV-UI-*

#### Objetivo

Reorganizar o app para `src/app`, `src/components`, `src/features`, `src/styles`, `src/config`, `src/lib`, `src/types` conforme rules; atualizar alias `@/*` → `./src/*`.

#### Escopo

- Mover App Router para `src/app`.  
- Criar pastas-alvo vazias/mínimas necessárias.  
- Ajustar `tsconfig` paths e imports.  
- Manter scaffold funcional.

#### Fora do escopo

Design System completo; features visuais Lovable.

#### Cursor Rules aplicáveis

`01-architecture.mdc`, `04-nextjs.mdc`, `00-project-overview.mdc`, `19-task-workflow.mdc`

#### Arquivos previstos

`src/**`, `tsconfig.json`, possivelmente `next.config.ts`

#### Checklist de implementação

- [x] App Router em `src/app` (raiz `app/` removida)  
- [x] Pastas-alvo da arquitetura criadas (`components/*`, `features`, `styles`, `config`, `lib`, `hooks`, `types`)  
- [x] Alias `@/*` → `./src/*`  
- [x] Scaffold funcional preservado  

#### Critérios de aceite técnicos

- [x] Estrutura alinhada às rules  
- [x] `@/` resolve para `src`  
- [x] `yarn build` / `lint` OK  

#### Definition of Done

Reviewer valida estrutura + build.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)  
- Data: 2026-12-04  
- Arquivos alterados: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/app/favicon.ico` (movidos de `app/`); `src/components/{ui,shared,layout,providers}/.gitkeep`; `src/{features,styles,config,lib,hooks,types}/.gitkeep`; `tsconfig.json`; `docs/development/TASKS.md`; `.cursor/workflow/handoff.json`  
- Resumo: Migrou o App Router para `src/app`, criou a árvore Feature-Based mínima com `.gitkeep`, e atualizou o alias `@/*` para `./src/*`. Scaffold Create Next App permanece funcional; sem DS/shadcn/UI Lovable.  
- Decisões técnicas: `globals.css` permanece em `src/app` (entry) até TASK-006; `styles/` vazio com `.gitkeep` (YAGNI de tokens); `hooks/` incluído conforme regra `01`; `public/` e configs na raiz (docs Next `src-folder`); `next.config.ts` sem alteração; pastas `components/*` só com placeholders.  
- Verificações executadas: inspeção de `node_modules/next/dist/docs/app/api-reference/file-conventions/src-folder.md`; `yarn lint`; `yarn build`  
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack, rotas `/` e `/_not-found` OK, Cache Components + Partial Prefetching)  
- Evidências: `tsconfig.json` paths `@/*` → `./src/*`; árvore `src/` presente; raiz sem `app/`; build reportou `Route (app) ○ /` e `○ /_not-found`  
- Limitações: rules `00`/`01` ainda mencionam estado pré-migração (docs de regras fora do escopo); TECH-001 na auditoria permanece MISSING até Reviewer/DONE; sem imports `@/` no scaffold ainda (alias pronto para TASK-005+)  
- Revisão ou commit de referência: `62d414907ff70b456d76d3f6826b8d0da8ffa202`  

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)  
- Data: 2026-12-04  
- Tentativa de revisão: 1  
- Resultado: DONE  
- Relatório: docs/development/reviews/TASK-004.md  
- Revisão ou commit validado: `62d414907ff70b456d76d3f6826b8d0da8ffa202`, `814391333b78a95715a499d257d72e577e0097b8`  
- Pendências: Nenhuma  

---

### TASK-005 — Inicializar shadcn/ui

**Status:** DONE  
**Fase:** 1  
**Prioridade:** P0  
**Complexidade:** M  
**Tipo:** FOUNDATION  
**Dependências:** TASK-004  
**Requisitos relacionados:** TECH-002, LOV-UI-040

#### Objetivo

`components.json` + base shadcn (RSC, CSS variables, Tailwind v4) sem estética default permanente — tokens virão na TASK-006.

#### Escopo

Init shadcn; `lib/utils.ts` (`cn`); preparação CSS; **não** adicionar dezenas de componentes.

#### Fora do escopo

Custom visual final; todos os primitives.

#### Cursor Rules aplicáveis

`16-shadcn-ui.mdc`, `07-tailwind-design-system.mdc`, `04-nextjs.mdc`

#### Critérios de aceite

- [x] `components.json` compatível App Router/RSC/TW4  
- [x] `cn()` disponível  
- [x] Build OK  

#### Registro de implementação

- Agente: Developer Agent (task-cycle)  
- Data: 2026-12-04  
- Arquivos alterados: `components.json`, `src/lib/utils.ts`, `src/app/globals.css`, `package.json`, `yarn.lock`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`; removido `src/lib/.gitkeep`  
- Resumo: Inicializou shadcn/ui (style new-york, RSC, CSS variables, Tailwind v4) sob `src/`; implementou `cn()` com clsx + tailwind-merge; preparou scaffold de CSS variables neutras + imports `tw-animate-css` / `shadcn/tailwind.css`. Sem primitivos UI (Button/Sheet ficam na TASK-009).  
- Decisões técnicas: Init manual (CLI `init` atual força presets Nova/Vega etc. em modo interativo); style `new-york` alinhado ao Lovable (LOV-UI-040 / audit); `baseColor` neutral como scaffold temporário; `cn()` clássico (não pacote `cn`); deps de init `shadcn` + `tw-animate-css` como devDependencies; Next/React/TW inalterados; sem catálogo de componentes.  
- Verificações executadas: `npx shadcn@latest info`; `yarn lint`; `yarn build`  
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack, rotas `/` e `/_not-found` OK); CLI reconhece style new-york, RSC, aliases `@/*` → `src/`  
- Evidências: `components.json` (style new-york, rsc true, cssVariables true, css `src/app/globals.css`); `src/lib/utils.ts` exporta `cn`; `shadcn info` → framework Next.js 16.5.0, TW v4, aliases resolvidos; package.json mantém next@16.5.0 / react@19.3.1 / tailwindcss@4.3.3  
- Limitações: tokens shadcn default (neutral/oklch) são temporários até TASK-006; dark via classe `.dark` (ThemeProvider na TASK-008); CLI `add button` atual pode sugerir deps `cn`/`radix-ui` unificadas — fora do escopo; estética default não é a identidade Lovable (esperado).  
- Revisão ou commit de referência: `5cfeec6474440f7ef79ea83951bbd4e86650c4bb`  

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)  
- Data: 2026-12-04  
- Tentativa de revisão: 1  
- Resultado: DONE  
- Relatório: docs/development/reviews/TASK-005.md  
- Revisão ou commit validado: `5cfeec6474440f7ef79ea83951bbd4e86650c4bb`, `95a26ceb32ebab2018d3444ff57d7fcfb23ddafc`  
- Pendências: Nenhuma  

---

## Fase 2 — Design System

### TASK-006 — Extrair Design Tokens do Lovable

**Status:** DONE  
**Fase:** 2  
**Prioridade:** P0  
**Complexidade:** L  
**Tipo:** FOUNDATION  
**Dependências:** TASK-005  
**Requisitos relacionados:** LOV-TOKEN-*, TECH-003

#### Objetivo

Portar tokens de `src/styles.css` Lovable para o Next (primitive/semantic/component + `@theme inline` + `.dark`), sem alterar aparência da referência.

#### Escopo

- Cores light/dark, radius, shadows, layout tokens relevantes, motion vars.  
- Mapear namespaces Tailwind.  
- Remover tema scaffold hex/`prefers-color-scheme` conflitante.  
- `@custom-variant dark` alinhado a classe `.dark`.  
- Extrair valores de layout/tipo/espaço que alimentarão TASK-034 (sem obrigar fluid tokens finais aqui).

#### Fora do escopo

Componentes de seção; fontes (`next/font` na 007); toggle UI; centralização final de `--breakpoint-*` / `responsive.css` (TASK-034).

#### Diretrizes técnicas

Valores = Lovable. shadcn tokens semânticos alinhados. Agrupar arquivos CSS se ainda simples.

#### Cursor Rules aplicáveis

`15-design-tokens.mdc`, `07-tailwind-design-system.mdc`, `17-theming.mdc`, `18-lovable-design-fidelity.mdc`, `21-responsive-design.mdc`

#### Checklist de implementação

- [x] Tokens light/dark do Lovable em `src/styles/`  
- [x] `@theme inline` mapeando namespaces Tailwind  
- [x] Scaffold neutral / `prefers-color-scheme` removidos  
- [x] `@custom-variant dark` com classe `.dark`  
- [x] shadcn semantics alinhados aos valores Lovable  
- [x] Layout/tipo/espaço/motion extraídos (defaults desktop; TASK-034 responsivo)  
- [x] Página mínima com `bg-background text-foreground`  
- [x] `yarn lint` + `yarn build` OK  

#### Critérios de aceite técnicos

- [x] Variáveis críticas batem com Lovable `styles.css` @ `91ca9ee…` / LOV-TOKEN-*  
- [x] Sem duplicação de definições de token em `globals.css`  
- [x] Sem inventar cores de marca  

#### Validação

Comparar variáveis críticas com Lovable; página mínima `bg-background text-foreground`.

#### Definition of Done

Reviewer confere amostra de tokens vs auditoria/CSS Lovable.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)  
- Data: 2026-12-04  
- Arquivos alterados: `src/styles/tokens.css`, `src/styles/theme.css`, `src/styles/base.css`, `src/app/globals.css`, `src/app/page.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`; removido `src/styles/.gitkeep`  
- Resumo: Extraiu Design Tokens do Lovable (`src/styles.css` @ `91ca9ee99589a10381055b6a6aaf906457c3f0ae`) para `src/styles/` (tokens + theme + base); `globals.css` só importa módulos; dark via classe `.dark`; scaffold neutral removido; página mínima prova `bg-background text-foreground`.  
- Decisões técnicas: Valores OKLCH/radius/shadows/motion/layout copiados do Lovable; shadcn `card-foreground`/`muted`/`accent`/`input`/`ring`/`popover` alinhados ao mapeamento Lovable (`@theme`); chart/sidebar sem SSOT Lovable → aliases semânticos (não paleta inventada); fontes como nomes CSS (Inter/Space Grotesk/JetBrains Mono) sem `next/font` (TASK-007); gutters/section/header como CSS vars desktop (TASK-034); shadows só em `:root` como no Lovable.  
- Verificações executadas: comparação amostral vs Lovable/auditoria; `yarn lint`; `yarn build`  
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack, rotas `/` e `/_not-found` OK)  
- Evidências: light `--background: oklch(0.981 0.004 258)`, `--primary: oklch(0.488 0.202 268)`; dark `--background: oklch(0.17 0.025 264)`, `--primary: oklch(0.622 0.2 265)`, `--link: oklch(0.785 0.106 265)`; `--radius: 8px` + sm/md/lg/xl 4/6/8/14; `--reveal-distance: 64px`  
- Limitações: fontes ainda não carregadas via `next/font` (Geist permanece no layout até TASK-007); breakpoints/`responsive.css` não centralizados (TASK-034); ThemeProvider/toggle (TASK-008/016); sem claim pixel-perfect de seções  
- Revisão ou commit de referência: `e283297c47d64819178a9088ee14cadccba0415f`  

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)  
- Data: 2026-12-04  
- Tentativa de revisão: 1  
- Resultado: DONE  
- Relatório: docs/development/reviews/TASK-006.md  
- Revisão ou commit validado: `e283297c47d64819178a9088ee14cadccba0415f`, `cbba249a35f2360795e9434192f89c9a466e9e9d`  
- Pendências: Nenhuma  

---

### TASK-007 — Fontes oficiais com `next/font`

**Status:** DONE  
**Fase:** 2  
**Prioridade:** P0  
**Complexidade:** S  
**Tipo:** FOUNDATION  
**Dependências:** TASK-004  
**Requisitos relacionados:** LOV-TOKEN-010–014, TECH-004

#### Objetivo

Inter, Space Grotesk, JetBrains Mono via `next/font` + CSS variables (`font-sans`, `font-display`, `font-mono`).

#### Escopo

`src/config/fonts.ts`; aplicar no layout; remover Geist/Google CSS externo.

#### Cursor Rules aplicáveis

`15-design-tokens.mdc`, `09-performance.mdc`, `18-lovable-design-fidelity.mdc`

#### Checklist de implementação

- [x] `src/config/fonts.ts` SSOT com Inter / Space Grotesk / JetBrains Mono  
- [x] CSS variables `--font-sans` / `--font-display` / `--font-mono` no `<html>`  
- [x] `theme.css` mapeia utilitários Tailwind para as vars do `next/font`  
- [x] Geist removido do root layout  
- [x] Sem `<link>` Google Fonts externo  
- [x] `yarn lint` + `yarn build` OK  

#### Critérios visuais

- [x] Famílias corretas em heading/body/mono (tokens + next/font; revisão visual pixel-perfect fica para seções)

#### Critérios de aceite técnicos

- [x] `src/config/fonts.ts` existe e é a SSOT tipográfica  
- [x] Layout aplica variáveis; sem Geist  
- [x] Body/base usam `font-sans` / `font-display` tokenizados  

#### Definition of Done

Reviewer confirma fontes oficiais via `next/font`, sem Geist/CDN, lint/build OK.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)  
- Data: 2026-12-04  
- Arquivos alterados: `src/config/fonts.ts`, `src/app/layout.tsx`, `src/styles/theme.css`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`; removido `src/config/.gitkeep`  
- Resumo: Configurou Inter, Space Grotesk e JetBrains Mono via `next/font/google` em `src/config/fonts.ts`; aplicou CSS variables no `<html>`; alinhou `@theme` ao next/font; removeu Geist do layout.  
- Decisões técnicas: Variáveis semânticas `--font-sans` / `--font-display` / `--font-mono` (LOV-TOKEN-010–012); fontes variáveis Google com `display: "swap"` e fallbacks de sistema; `theme.css` usa `var(--font-*)` para utilitários Tailwind; body/headings já consumiam tokens em `base.css` (inalterados); sem pacote Geist a remover (vinha só de `next/font/google`); sem Google Fonts `<link>`.  
- Verificações executadas: `yarn lint`; `yarn build`; grep `Geist|googleapis` em `src/`  
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack, rotas `/` e `/_not-found` OK); zero matches Geist/Google CSS em `src/`  
- Evidências: `fonts.ts` exporta `fontSans`, `fontDisplay`, `fontMono`, `fontVariables`; layout importa `@/config/fonts`; `theme.css` mapeia `--font-sans|display|mono`  
- Limitações: pesos exatos Lovable cobertos pelo eixo variável (não subset discreto 400/500/600); sem comparação visual pixel-perfect de tipografia vs Lovable neste ciclo; ThemeProvider/layout global (TASK-008/018) fora do escopo  
- Revisão ou commit de referência: `be511e64707cf73bf172e178e25e17d9dc50217a`  

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)  
- Data: 2026-12-04  
- Tentativa de revisão: 1  
- Resultado: DONE  
- Relatório: docs/development/reviews/TASK-007.md  
- Revisão ou commit validado: `be511e64707cf73bf172e178e25e17d9dc50217a`, `2a8c1e8aa5793366f3b6a9d08bd4772388e1ef0c`  
- Pendências: Nenhuma  

---

### TASK-008 — ThemeProvider light/dark + anti-FOUC

**Status:** DONE  
**Fase:** 2  
**Prioridade:** P0  
**Complexidade:** M  
**Tipo:** FOUNDATION  
**Dependências:** TASK-006  
**Requisitos relacionados:** LOV-UX-004, LOV-TOKEN-040, TECH-005

#### Objetivo

Parity com Lovable: classe `.dark`, `localStorage` `ramon-theme`, script inicial (incl. fallback `prefers-color-scheme` se sem preferência), provider client sem tornar layout inteiro client.

#### Escopo

`theme-provider.tsx`; integração no layout; `suppressHydrationWarning` só no `<html>` se necessário.

#### Fora do escopo

UI do botão sol/lua (TASK-016); inventar “system” como terceira opção de UI se Lovable só mostra toggle.

#### Cursor Rules aplicáveis

`17-theming.mdc`, `18-lovable-design-fidelity.mdc`, `05-react.mdc`, `04-nextjs.mdc`

#### Checklist de implementação

- [x] `src/components/providers/theme-provider.tsx` (client boundary)  
- [x] `theme-config.ts` com key `ramon-theme` + script anti-FOUC  
- [x] Root layout Server Component envolve `children` com `ThemeProvider`  
- [x] Script blocking no `<head>` alinhado ao Lovable (`prefers-color-scheme` se sem preferência)  
- [x] `suppressHydrationWarning` só no `<html>`  
- [x] `setTheme` / `useTheme` disponíveis para TASK-016  
- [x] Sem UI de Preferences / terceiro tema de marca  
- [x] `yarn lint` + `yarn build` OK  

#### Critérios de aceite técnicos

- [x] Classe `.dark` via `attribute="class"` (tokens `.dark` da TASK-006)  
- [x] `localStorage` key `ramon-theme`  
- [x] Fallback `prefers-color-scheme` quando sem preferência salva  
- [x] Layout raiz permanece Server Component  

#### Definition of Done

Reviewer confirma parity Lovable (key + `.dark` + anti-FOUC), layout server, lint/build OK; sem toggle UI.

#### Como verificar (manual)

1. DevTools → Application → Local Storage: chave `ramon-theme` ausente → `<html>` ganha `.dark` só se o SO estiver em dark (`prefers-color-scheme`).  
2. `localStorage.setItem('ramon-theme','dark')` + reload → `<html class="… dark">` antes da pintura (sem flash light).  
3. `localStorage.setItem('ramon-theme','light')` + reload → sem `.dark`.  
4. Console: importar `useTheme`/`setTheme` no provider (API pronta; toggle UI = TASK-016).

#### Estratégia anti-FOUC

Script inline síncrono no `<head>` do root layout (parity Lovable `__root.tsx` @ `91ca9ee…`) lê `ramon-theme` e aplica `classList.toggle('dark', …)` antes do paint; `next-themes` reinjeta script + hidrata estado/`setTheme` no client.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)  
- Data: 2026-12-04  
- Arquivos alterados: `src/components/providers/theme-config.ts`, `src/components/providers/theme-provider.tsx`, `src/app/layout.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`; removido `src/components/providers/.gitkeep`  
- Resumo: ThemeProvider com `next-themes` (storage `ramon-theme`, classe `.dark`, system default), script anti-FOUC no `<head>`, layout Server wrapping children.  
- Decisões técnicas: `next-themes@0.4.6` já instalado (TASK-001); `defaultTheme="system"` + `enableSystem` espelha fallback Lovable; script head trata `system`/ausente como `prefers-color-scheme`; `suppressHydrationWarning` no `<html>`; sem Preferences UI.  
- Verificações executadas: `yarn lint`; `yarn build`  
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack, rotas `/` e `/_not-found` OK)  
- Evidências: provider exporta `ThemeProvider`, `useTheme`, `THEME_STORAGE_KEY`; layout importa config server-safe + provider client  
- Limitações: sem toggle visual (TASK-016); `next-themes` pode adicionar classe `light` além de remover/adicionar `dark` (compatível com tokens `:root`/`.dark`); lang/i18n do script Lovable fora do escopo (TASK-018); sem claim pixel-perfect de seções  
- Revisão ou commit de referência: `b96a983f2b3c8ad10575ac5136ad9be44344faac`  

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)  
- Data: 2026-12-04  
- Tentativa de revisão: 1  
- Resultado: DONE  
- Relatório: docs/development/reviews/TASK-008.md  
- Revisão ou commit validado: `b96a983f2b3c8ad10575ac5136ad9be44344faac`, `b1dc65bfc6752ffbd64aa6641371a62fa5dfe110`  
- Pendências: Nenhuma  

---

## Fase 3 — Componentes compartilhados

### TASK-009 — Primitivos Button e Sheet

**Status:** DONE  
**Fase:** 3  
**Prioridade:** P0  
**Complexidade:** M  
**Tipo:** UI  
**Dependências:** TASK-005, TASK-006  
**Requisitos relacionados:** LOV-UI-040, LOV-UI-041

#### Objetivo

Adicionar/adaptar `Button` e `Sheet` à identidade Lovable (altura ~48px CTAs, radius 6px, variantes usadas).

#### Escopo

Só componentes necessários; variantes default/outline/ghost/icon; a11y preservada.

#### Fora do escopo

PendingButton (TASK-013); Header/nav wiring (TASK-015); Preferences toggle (TASK-016).

#### Cursor Rules aplicáveis

`16-shadcn-ui.mdc`, `06-components.mdc`, `18-lovable-design-fidelity.mdc`, `11-accessibility.mdc`, `15-design-tokens.mdc`

#### Checklist de implementação

- [x] `src/components/ui/button.tsx` com CVA + `asChild` (Slot)  
- [x] Variantes default / outline / ghost (+ secondary / destructive / link parity Lovable)  
- [x] Sizes default / sm / lg (CTA 48px) / icon  
- [x] `src/components/ui/sheet.tsx` (Content / Trigger / Title / Description / Close / Overlay / Portal / Header / Footer)  
- [x] Imports via `@/lib/utils` `cn` + `@radix-ui/react-slot` / `@radix-ui/react-dialog` (sem deps `cn`/`radix-ui` unificadas)  
- [x] Tokens semânticos (`bg-primary`, `rounded-md` → 6px, `--hero-action-height`)  
- [x] a11y: focus ring, teclado Dialog/Sheet, `sr-only` Fechar  
- [x] `yarn lint` + `yarn build` OK  

#### Critérios de aceite técnicos

- [x] Button e Sheet sob `src/components/ui/`  
- [x] Variantes usadas no Lovable disponíveis (default/outline/ghost + size icon)  
- [x] `size="lg"` alinhado a CTA ~48px (`--hero-action-height`)  
- [x] Radius `rounded-md` = `--radius-md` 6px  
- [x] Sem catálogo shadcn completo; sem PendingButton/Header  

#### Critérios de aceite visuais / tokens

- [x] CTA `lg`: altura `var(--hero-action-height)` (48px), `px-[23px]`, `text-[13px]`, `shadow-none`, `rounded-md` (6px) — parity CSS Lovable `.hero-actions` / `.contact-actions`  
- [x] Sheet: `bg-background`, overlay `bg-black/80`, slide sides, padding `p-6` como Lovable @ `91ca9ee…`  

#### Definition of Done

Reviewer confirma fontes vs Lovable Button/Sheet, tokens/radius/altura CTA, a11y Dialog, lint/build; sem wiring Header.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)  
- Data: 2026-12-04  
- Arquivos alterados: `src/components/ui/button.tsx`, `src/components/ui/sheet.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`; removido `src/components/ui/.gitkeep`  
- Resumo: Adicionou primitivos Button e Sheet alinhados ao Lovable (`91ca9ee…`): CVA + Slot/Dialog Radix já instalados; CTA `lg` com `--hero-action-height` (48px) e radius md (6px); Sheet mobile-ready com Title/Description/Trigger.  
- Decisões técnicas: CLI `shadcn add` gerou scaffold com deps não autorizadas (`cn`, `radix-ui`) — removidas; reescrito sobre Lovable + `@/lib/utils` / `@radix-ui/react-*`; `lg` embute métricas de CTA do CSS Lovable (altura/padding/font/shadow); sr-only do close em pt-BR (`Fechar`); secondary/destructive/link mantidos por parity da API Lovable (não usados ainda).  
- Verificações executadas: leitura MCP Lovable `button.tsx` / `sheet.tsx` / header+sections usage + CSS hero-actions; `yarn lint`; `yarn build`  
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack, rotas `/` e `/_not-found` OK)  
- Evidências: Button variants default/outline/ghost + sizes lg/icon; Sheet exports Content/Trigger/Title/Description; tokens `--hero-action-height` / `--radius-md` já em `src/styles/`; package.json sem `cn`/`radix-ui`; next@16.5.0 / react@19.3.1 / tailwindcss@4.3.3 inalterados  
- Limitações: sem demo visual na página; altura 46px em ≤600px e overrides de nav/mobile ficam nas TASK-015/019/034; PendingButton fora do escopo; comparação pixel-perfect em browser não executada nesta tarefa  
- Revisão ou commit de referência: `8e6d2fe23e99bdbd5617c89b8a017ccfddc656d6`  

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)  
- Data: 2026-12-04  
- Tentativa de revisão: 1  
- Resultado: DONE  
- Relatório: docs/development/reviews/TASK-009.md  
- Revisão ou commit validado: `8e6d2fe23e99bdbd5617c89b8a017ccfddc656d6`, `a867d8a00f01e4b3ffc5a65b1bd9d41bf1b54937`  
- Pendências: Nenhuma  

---

### TASK-010 — Brand e favicon

**Status:** DONE  
**Fase:** 3  
**Prioridade:** P0  
**Complexidade:** S  
**Tipo:** UI  
**Dependências:** TASK-002, TASK-006  
**Requisitos relacionados:** LOV-UI-023, LOV-ASSET-001–002,007

#### Objetivo

Componente `Brand` (wordmark/mark) + favicon; filtro `--logo-filter` light/dark.

#### Escopo

`Brand` em `src/components/shared/`; variantes wordmark/mark; `filter: var(--logo-filter)`; favicon oficial em metadata; assets TASK-002 apenas.

#### Fora do escopo

Header/Footer composition (TASK-015/017); tech stack icons (TASK-022); SEO title/description bilíngue (TASK-029); `next/image` optimization (TASK-031).

#### Cursor Rules aplicáveis

`06-components.mdc`, `18-lovable-design-fidelity.mdc`, `01-architecture.mdc`, `09-performance.mdc`

#### Checklist de implementação

- [x] `src/components/shared/brand.tsx` com API `mark` / `className` (parity Lovable)  
- [x] Paths oficiais `/brand/ramon-wordmark.svg` e `/brand/ramon-monogram.svg`  
- [x] CSS `.brand` aplica `filter: var(--logo-filter)` (light/dark via tokens TASK-006)  
- [x] Larguras via `--brand-wordmark-width` / `--brand-mark-width`  
- [x] Metadata `icons` aponta para `/favicon.svg` (`image/svg+xml`)  
- [x] Scaffold `src/app/favicon.ico` removido  
- [x] Sem Header/Footer wiring; sem inventar SVG  
- [x] `yarn lint` + `yarn build` OK  

#### Critérios de aceite técnicos

- [x] Brand em `components/shared/` (LOV-UI-023)  
- [x] Variantes wordmark (default) e mark (`mark`)  
- [x] `--logo-filter` aplicado (não hex/JS de tema)  
- [x] Favicon metadata → `public/favicon.svg`  
- [x] Assets oficiais apenas (LOV-ASSET-001/002/007)  

#### Definition of Done

Reviewer confirma Brand vs Lovable (`brand.tsx` @ 91ca9ee…), logo-filter, favicon SVG, lint/build; sem commit do Developer.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)  
- Data: 2026-12-04  
- Arquivos alterados: `src/components/shared/brand.tsx`, `src/styles/brand.css`, `src/app/globals.css`, `src/app/layout.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`; removidos `src/app/favicon.ico`, `src/components/shared/.gitkeep`  
- Resumo: Implementou `Brand` (wordmark/mark) com assets oficiais e `--logo-filter`; wireou favicon SVG no root metadata; removeu scaffold `favicon.ico`.  
- Decisões técnicas: API boolean `mark` + `className` idêntica ao Lovable; `<img>` nativo (filter CSS + SVG; `next/image` → TASK-031); classes `.brand` / `.brand-wordmark` / `.brand-mark` para overrides futuros (Header/Footer/About); larguras tokenizadas; compact 103px ≤600px do Lovable; metadata `icons` só (title/SEO → TASK-029).  
- Verificações executadas: Lovable MCP `get_project` + `read_file` `brand.tsx` / `__root.tsx` + CSS `.brand*` @ `91ca9ee…`; `yarn lint`; `yarn build`; grep paths/`logo-filter`/`favicon.svg`  
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack, rotas `/` e `/_not-found` OK)  
- Evidências: Brand src `/brand/ramon-*.svg`; `brand.css` `filter: var(--logo-filter)`; layout `icons.icon` → `/favicon.svg`; tokens light `brightness(0) saturate(100%)` / dark `none`  
- Limitações: sem montagem em Header/Footer (TASK-015/017); sem comparação visual pixel-perfect light/dark no browser neste ciclo; title/description scaffold intactos (TASK-029); overrides contextuais (`.footer .brand`, `.about-art > .brand`, `.hero-monogram`) ficam nas features  
- Revisão ou commit de referência: `126fb48f53f548ca64e38631a107c8ef00db5c82`

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-04
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-010.md
- Revisão ou commit validado: `126fb48f53f548ca64e38631a107c8ef00db5c82`, `5be7c55133a7eba35076d4800fea0b34b069a072`
- Pendências: Nenhuma

---

### TASK-011 — Camada de conteúdo bilíngue

**Status:** DONE  
**Fase:** 3  
**Prioridade:** P0  
**Complexidade:** M  
**Tipo:** FEATURE  
**Dependências:** TASK-004  
**Requisitos relacionados:** LOV-FUNC-001–003, TECH-007

#### Objetivo

Portar `portfolio.ts`, `projects.ts` (e tipos) para `src/` (ex. `src/content` ou `features/*/data`) sem alterar textos.

#### Escopo

Dados PT/EN; profile; demo projects; helpers `getLocale`/`getProject`.

#### Fora do escopo

UI; inventar links reais.

#### Cursor Rules aplicáveis

`01-architecture.mdc`, `03-typescript.mdc`, `18-lovable-design-fidelity.mdc`

#### Nota Zod

Opcional nesta tarefa: schema Zod dos contents **somente** se agregar validação sem mudar dados — senão adiar.

#### Checklist de implementação

- [x] `src/content/portfolio.ts` com `Locale`, `profile`, `coreStack`, `complementary`, `tools`, `copy` PT/EN, `getLocale`  
- [x] `src/content/projects.ts` com Pulse/Nexus `demo: true`, `getProject`, `demoLabel`  
- [x] `src/content/metadata.ts` com `portfolioHead` (SSOT SEO; consumo em TASK-029)  
- [x] Copy PT/EN idêntica ao Lovable @ `91ca9ee…` (sem reescrever marketing)  
- [x] `profile.github` / `linkedin` / `resume` = `null` (LOV-FUNC-003)  
- [x] Sem UI / rotas i18n / deps novas / schema Zod (adiado)  
- [x] `yarn lint` + `yarn build` OK  

#### Critérios de aceite técnicos

- [x] Camada tipada sob `src/content/`  
- [x] Helpers `getLocale` / `getProject` / `demoLabel` / `portfolioHead`  
- [x] Projetos demo Pulse + Nexus com `demo: true`  
- [x] Sem hardcode inventado de copy de seção fora da SSOT  

#### Definition of Done

Reviewer confirma parity de strings vs Lovable SSOT + lint/build; sem commit do Developer.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)  
- Data: 2026-12-04  
- Arquivos alterados: `src/content/portfolio.ts`, `src/content/projects.ts`, `src/content/metadata.ts`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`  
- Resumo: Portou a camada de conteúdo bilíngue do Lovable (`91ca9ee…`) para `src/content/` sem alterar textos; incluiu profile, stack lists, copy PT/EN, demos Pulse/Nexus e `portfolioHead`.  
- Decisões técnicas: Path `src/content/` alinhado ao Lovable e à auditoria (LOV-FUNC-001); `metadata.ts` incluído como SSOT de head (TASK-029); Zod adiado (sem ganho de validação sobre dados estáticos); sem barrel; tipos `Locale` co-localizados em `portfolio.ts`.  
- Verificações executadas: MCP `read_file` @ SSOT; comparação de string literals (294/74/24 = 0 diffs); `yarn lint`; `yarn build`  
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack, rotas `/` e `/_not-found` OK); parity PT/EN 100% nos três módulos  
- Evidências: `profile.email` + links `null`; demos `mobile`/`engineering` com `demo: true`; `getLocale`/`getProject`/`demoLabel`/`portfolioHead` exportados; apostrophe tipográfica U+2019 e `résumé` preservados  
- Limitações: sem wiring UI/rotas (TASK-014+); SEO Metadata API Next ainda não consome `portfolioHead` (TASK-029)
- Revisão ou commit de referência: `bdc45cdb5e79ac852793cea06f99511e5f9b2136`

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-04
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-011.md
- Revisão ou commit validado: `bdc45cdb5e79ac852793cea06f99511e5f9b2136`, `f102eeff403c792c023ca53eae9b98e5b9d93891`
- Pendências: Nenhuma

---

### TASK-012 — Container, Section, Heading

**Status:** DONE  
**Fase:** 3  
**Prioridade:** P1  
**Complexidade:** S  
**Tipo:** UI  
**Dependências:** TASK-006, TASK-007, TASK-034  
**Requisitos relacionados:** LOV-UI-025, LOV-TOKEN-051–053, TECH-015

#### Objetivo

Primitivos de layout/tipografia de seção fiéis às classes Lovable (`.container`, `.section`, `.section-heading`, `.eyebrow`), consumindo tokens responsivos (gutter, max-width, section spacing).

#### Cursor Rules aplicáveis

`06-components.mdc`, `07-tailwind-design-system.mdc`, `15-design-tokens.mdc`, `21-responsive-design.mdc`

#### Critérios responsivos

- [x] Container fluido com max-width e padding lateral centralizados via tokens  
- [x] Section spacing compartilhado (sem paddings ad hoc repetidos)  
- [x] Validar 320, 600, 800, 1440, 1920 sem overflow involuntário

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-04
- Arquivos alterados: `src/components/layout/container.tsx`, `src/components/layout/section.tsx`, `src/components/shared/heading.tsx`, `src/styles/layout.css`, `src/app/globals.css`, `src/app/page.tsx`, `src/app/[locale]/page.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`; removido `src/components/layout/.gitkeep`
- Resumo: Implementou primitivos Container / Section / Heading fiéis ao Lovable (`91ca9ee…`), consumindo `--container-max`, `--layout-gutter` e `--section-spacing`; stub de páginas usa os primitivos para smoke responsivo.
- Decisões técnicas: classe `.layout-container` (parity Lovable `.container`) evita colisão com utility Tailwind `container`; fórmula `min(var(--container-max), calc(100% - 2 * var(--layout-gutter)))`; Section usa `.section` + `padding-block: var(--section-spacing)`; Heading em `shared/` (LOV-UI-025) com markup `.section-heading` / `.eyebrow` / `.section-description`; tipografia do heading mobile-first nos breakpoints Lovable 600/800; `as` polimórfico em Container/Section.
- Verificações executadas: Lovable MCP `read_file`/`grep_files` @ `91ca9ee…`; `yarn lint`; `yarn build`; CDP overflow smoke em stub `/pt` (viewports 320/600/800/1440/1920)
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack); CDP `overflow=false` em todas as larguras testadas; container 284→552→704→1200→1200; section pad 55/64/86 conforme tokens (limites 600/800 = ladder mobile-first TASK-034)
- Evidências: CDP 320 gutter 18 / section 55 / h2 29 / container 284; 600 gutter 24 / section 64 / h2 30; 800 gutter 48 / section 86 / h2 38; 1440+ container 1200px; sem scroll horizontal
- Limitações: stubs de página só exercitam os primitivos (sem seções de produto); boundary off-by-one 600/800 herdado do ladder `min-width` TASK-034 vs Lovable `max-width`; `.split-section .section-heading h2` 36px fica para features; sem pixel-perfect visual vs baselines PNG neste ciclo; sem commit
- Revisão ou commit de referência: —

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-04
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-012.md
- Revisão ou commit validado: `417314a31b3f0d9494b3d83efdf3e8a7a7fdd3dd`, `0fb55312f64f1e4c9b856e48b3e87ed4da2a03be`, `7b40e33edc515c68daa0732917bc5b3d7be22f53`, `f42ed31ec1d808631988d7d76442235b14d83e6b`, `ec0d6c87448b1073429c387a3d0e8a60c1825427`
- Pendências: Nenhuma

---

### TASK-013 — PendingButton

**Status:** DONE  
**Fase:** 3  
**Prioridade:** P1  
**Complexidade:** S  
**Tipo:** UI  
**Dependências:** TASK-009  
**Requisitos relacionados:** LOV-UI-026, LOV-UX-009, DEC-004

#### Objetivo

Botão compartilhado com mensagem pendente (currículo/GitHub/LinkedIn) conforme Lovable, para quando os links do profile forem `null`.

#### Escopo

- `src/components/shared/pending-button.tsx` sobre `ui/Button`
- Toggle da mensagem inline com `role="status"`
- Estilos `.pending-control` / `.pending-message` fiéis ao Lovable
- Sem inventar URLs reais (DEC-004)

#### Fora do escopo

Wiring em Hero/About/Contact (TASK-019/025/026); inventar links profissionais; overrides de contexto (`.hero-actions`, `.hero-social`, `.about-text`).

#### Cursor Rules aplicáveis

`06-components.mdc`, `11-accessibility.mdc`, `18-lovable-design-fidelity.mdc`, `16-shadcn-ui.mdc`, `19-task-workflow.mdc`

#### Checklist de implementação

- [x] `PendingButton` em `src/components/shared/`  
- [x] Construído sobre `Button` (`variant="ghost"`)  
- [x] Toggle de mensagem com `role="status"`  
- [x] Classes/estilos alinhados ao Lovable @ `91ca9ee…`  
- [x] Ícone opcional (`LucideIcon`, default `FileText`) + `ArrowUpRight`  
- [x] Sem URLs inventadas (DEC-004)  
- [x] `yarn lint` + `yarn build` OK  

#### Critérios de aceite técnicos

- [x] Toggle mensagem `role="status"`  
- [x] Visual alinhado (`.pending-control` / `.pending-message` + tokens `--card` / `--border` / `--shadow-soft`)  
- [x] API: `label`, `message`, `icon?` — parity Lovable  
- [x] Client Component mínimo (`useState`); sem wiring de seções  

#### Definition of Done

Reviewer confirma fonte vs Lovable `PendingButton`, a11y do status, tokens/estilos, lint/build; sem inventar links; sem commit do Developer.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)  
- Data: 2026-12-04  
- Arquivos alterados: `src/components/shared/pending-button.tsx`, `src/styles/pending-button.css`, `src/app/globals.css`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`  
- Resumo: Extraiu `PendingButton` do Lovable (`sections.tsx` @ `91ca9ee…`) para `components/shared/`, com toggle de mensagem `role="status"` e CSS intrínseco; sem wiring de Hero/About/Contact e sem URLs inventadas.  
- Decisões técnicas: Client Component só pelo `useState`; `Button` ghost + ícones lucide (default `FileText`); `aria-expanded` no trigger (a11y sem impacto visual); `className` via `cn` no wrapper; estilos de contexto (hero/about) ficam para as tasks de seção.  
- Verificações executadas: Lovable MCP `grep_files`/`read_file` @ `91ca9ee…`; CSS SSOT `.pending-control`/`.pending-message`; `yarn lint`; `yarn build`  
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack; rotas `/`, `/pt`, `/en`, cases OK)  
- Evidências: API `label`/`message`/`icon?`; markup `.pending-control` > `Button` + `.pending-message[role=status]`; tokens `--card`/`--muted-foreground`/`--border`/`--shadow-soft`; `profile.github|linkedin|resume` permanecem `null`  
- Limitações: sem demo na página; overrides hero/about/contact fora do escopo; sem comparação pixel-perfect em browser neste ciclo; sem commit  
- Revisão ou commit de referência: `c7555155eca6b5df701d499622b81755a076c735`  

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)  
- Data: 2026-12-04  
- Tentativa de revisão: 1  
- Resultado: DONE  
- Relatório: docs/development/reviews/TASK-013.md  
- Revisão ou commit validado: `c7555155eca6b5df701d499622b81755a076c735`, `05ed178d7f48b95bcde7a01d7ebc26718bac5258`  
- Pendências: Nenhuma  

---

## Fase 4 — Layout e navegação

### TASK-014 — Rotas i18n App Router

**Status:** DONE  
**Fase:** 4  
**Prioridade:** P0  
**Complexidade:** M  
**Tipo:** FEATURE  
**Dependências:** TASK-004, TASK-011  
**Requisitos relacionados:** LOV-UI-001–005, LOV-UX-005

#### Objetivo

Rotas `/`, `/pt`, `/en`, `/[locale]/projects/[slug]` com validação de locale/slug; redirect/preferência alinhada ao Lovable.

#### Fora do escopo

Conteúdo visual das pages (stubs OK até features).

#### Cursor Rules aplicáveis

`04-nextjs.mdc`, `01-architecture.mdc`

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-04
- Arquivos alterados: `src/config/locale.ts`, `src/components/shared/locale-root-redirect.tsx`, `src/app/page.tsx`, `src/app/[locale]/page.tsx`, `src/app/[locale]/projects/[slug]/page.tsx`, `src/app/layout.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Implementou rotas i18n App Router (`/`, `/pt`, `/en`, `/[locale]/projects/[slug]`) com validação de locale/slug via content helpers; bridge client em `/` para preferência `ramon-locale`; lang HTML alinhado ao Lovable; stubs sem seções visuais.
- Decisões técnicas: `[locale]` dinâmico + `generateStaticParams` para PT/EN e slugs `mobile`/`engineering`; `/` permanece portfólio PT (como Lovable) com `LocaleRootRedirect` só se `localStorage["ramon-locale"]==="en"`; root layout continua Server; script de lang no `<head>` (parity `__root.tsx`); persistência da preferência fica para TASK-016 (Preferences).
- Verificações executadas: `yarn lint`; `yarn build`
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack, Cache Components)
- Evidências: rotas geradas — `○ /`, `○ /pt`, `○ /en`, `○ /pt/projects/mobile`, e paths PPR para `/pt/projects/engineering`, `/en/projects/mobile`, `/en/projects/engineering` (+ shells `[locale]`); Lovable MCP `read_file` de `index.tsx` / `$locale.projects.$slug.tsx` / `__root.tsx` @ `91ca9ee…`
- Limitações: stubs sem UI de seções/Header/SEO Metadata API (TASK-015/018/027/029); escrita de `ramon-locale` só na TASK-016; invalid locale/slug → `notFound()` (UI 404 default Next)
- Revisão ou commit de referência: sem commit (ciclo automático)

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-04
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-014.md
- Revisão ou commit validado: `45c2e44efd1e572f2aa925b66ac63313e2d23376`, `081450caf7cc1e9c496de3a61ecec8ea690978fe`
- Pendências: Nenhuma

---

### TASK-015 — Header responsivo

**Status:** DONE  
**Fase:** 4  
**Prioridade:** P0  
**Complexidade:** L  
**Tipo:** UI  
**Dependências:** TASK-009, TASK-010, TASK-011, TASK-012, TASK-014  
**Requisitos relacionados:** LOV-UI-021, LOV-UX-001–003, TECH-015

#### Objetivo

Header sticky, nav desktop, Sheet mobile, skip link, active section observer — adaptação ao espaço real (não só a um breakpoint fixo).

#### Critérios visuais

- [x] Fidelidade 1440 e ≤800 (menu)  
- [x] Altura 88/73 (tokens)  
- [x] Compactação ≤1100 conforme Lovable  
- [x] CTA/preferências acessíveis em 320+; Sheet sem overflow/overlap  
- [x] Teclado + foco no menu mobile  

#### Cursor Rules aplicáveis

`06-components.mdc`, `11-accessibility.mdc`, `18-lovable-design-fidelity.mdc`, `21-responsive-design.mdc`, `16-shadcn-ui.mdc`

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-04
- Arquivos alterados: `src/components/layout/header.tsx`, `src/components/layout/portfolio-shell.tsx`, `src/components/shared/preferences-slot.tsx`, `src/config/nav.ts`, `src/styles/header.css`, `src/app/globals.css`, `src/app/page.tsx`, `src/app/[locale]/page.tsx`, `src/app/[locale]/projects/[slug]/page.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Implementou Header sticky com nav desktop, Sheet mobile, skip link e IntersectionObserver de seção ativa; slot de Preferences (TASK-016); stubs de seções com ids nas páginas de locale; case pages com `casePage`.
- Decisões técnicas: Header client em `components/layout/` (LOV-UI-021); `sectionIds` em `config/nav.ts` (server-safe; export de client module quebrou prerender); CSS mobile-first em `header.css` com `--header-height` / `--nav-gap`; `PreferencesSlot` só reserva espaço (aria-hidden); Brand via `next/link` para `/${locale}`; Sheet Radix (focus em Fechar + Escape).
- Verificações executadas: Lovable MCP `read_file` header/preferences + CSS @ `91ca9ee…`; `yarn lint`; `yarn build`; CDP smoke 320/799/800/1100/1440 + Sheet open/Escape/skip focus
- Resultados: lint exit 0; build exit 0 (rotas `/`, `/pt`, `/en`, cases); overflow=false em 320–1440; 320/799 Sheet + header 73px; ≥800 desktop 88px; compact nav gap 20@800 → 30@1100+
- Evidências: CDP 320 sticky/Sheet/73px/no overflow; 800 desktop gap 20 / margin-right 15 / mobile none; 1100+ gap 30 / margin-right 40; Sheet dialog 240×900 fits viewport, foco inicial Fechar, Escape fecha; skip → `#main`
- Limitações: Preferences UI completa = TASK-016 (slot vazio); seções são stubs; boundary 1px @800/@1100 herdado do ladder TASK-034 (Lovable `max-width` vs `min-width`); sem pixel-perfect vs baselines PNG; skip `:focus` top via Tab (CDP programmatic focus não reaplicou `top:12px` de forma confiável)
- Revisão ou commit de referência: —

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-04
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-015.md
- Revisão ou commit validado: `7d43897fa676928acd0a83b62951873cb57b0240`, `e2d21f0740b541b2c1fa3e552457ea48def78bb8`
- Pendências: Nenhuma

---


### TASK-016 — Preferences (PT/EN + tema)

**Status:** DONE  
**Fase:** 4  
**Prioridade:** P0  
**Complexidade:** S  
**Tipo:** UI  
**Dependências:** TASK-008, TASK-014, TASK-009  
**Requisitos relacionados:** LOV-UI-024, LOV-UX-004–005

#### Objetivo

Switcher PT/EN + toggle sol/lua como no Lovable.

#### Escopo

- Componente client `Preferences` em `shared/`
- Locale: navegar `/pt` ↔ `/en` preservando path quando possível; persistir `localStorage ramon-locale`
- Tema: toggle light/dark via `setTheme` (storage `ramon-theme` do ThemeProvider)
- Preencher `PreferencesSlot` no Header; parity visual (ícones, layout)
- Labels a11y

#### Fora do escopo

Inventar terceira opção de tema na UI; Footer; seções completas.

#### Cursor Rules aplicáveis

`17-theming.mdc`, `18-lovable-design-fidelity.mdc`, `11-accessibility.mdc`, `06-components.mdc`, `05-react.mdc`, `19-task-workflow.mdc`

#### Checklist de implementação

- [x] `src/components/shared/preferences.tsx` (client) — PT/EN + Moon/Sun  
- [x] Persistência `ramon-locale` + `document.documentElement.lang`  
- [x] Tema via `useTheme` / `setTheme` (sem terceira opção de UI)  
- [x] `PreferencesSlot` no Header preenchido com `locale`  
- [x] CSS header (`.preferences` / `.language-switch` / `.control-divider`)  
- [x] a11y: `aria-label` idioma + tema (`copy[locale].theme`)  
- [x] `yarn lint` + `yarn build` OK  

#### Critérios de aceite técnicos

- [x] Switcher PT/EN navega entre locales e escreve `ramon-locale`  
- [x] Path preservado quando o 1º segmento é locale (ex. cases)  
- [x] Toggle sol/lua altera light/dark via ThemeProvider (`ramon-theme`)  
- [x] Sem UI de tema “system” como terceira opção  
- [x] Integrado no Header via PreferencesSlot  

#### Definition of Done

Reviewer confirma parity Lovable Preferences @ `91ca9ee…`, persistência locale/tema, a11y labels, lint/build; sem commit do Developer.

#### Como verificar (manual)

1. Em `/pt` ou `/en`: DevTools → Application → Local Storage → `ramon-locale` = locale atual após mount.  
2. Clicar EN/PT: URL troca locale; em `/pt/projects/mobile` → `/en/projects/mobile` (path preservado); `ramon-locale` atualiza.  
3. Reload em `/` com `ramon-locale=en` → `LocaleRootRedirect` leva a `/en`.  
4. Toggle sol/lua: `<html>` ganha/perde `.dark`; `ramon-theme` = `light`|`dark`; reload mantém tema (anti-FOUC TASK-008).  
5. Ícone: Moon em light, Sun em dark; `aria-label` = “Alternar tema” / “Switch theme”.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-04
- Arquivos alterados: `src/components/shared/preferences.tsx`, `src/components/shared/preferences-slot.tsx`, `src/components/layout/header.tsx`, `src/styles/header.css`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Implementou Preferences (PT/EN + toggle sol/lua) alinhado ao Lovable @ `91ca9ee…`; preencheu PreferencesSlot no Header; persiste `ramon-locale` e usa ThemeProvider para `ramon-theme`.
- Decisões técnicas: `next/link` + `usePathname` com `localeHref` para preservar path; tema via `useTheme`/`setTheme` (não manipula `.dark` direto); ícone Moon/Sun pós-mount para evitar mismatch de hidratação; sem opção “system” na UI.
- Verificações executadas: Lovable MCP `read_file` `preferences.tsx` @ `91ca9ee…`; `yarn lint`; `yarn build`
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack, rotas `/`, `/pt`, `/en`, cases OK)
- Evidências: Preferences no Header via PreferencesSlot; CSS `.language-switch`/`.control-divider` em `header.css`; `localeHref` preserva path; ícones Moon/Sun via `dark:`; persistência `ramon-locale` + `setTheme`
- Limitações: comparação pixel-perfect vs baselines PNG não executada; em `/` o switcher aponta para `/pt`|`/en` (não permanece em `/`); sem claim de regressão visual multi-viewport desta tarefa
- Revisão ou commit de referência: `docs/development/reviews/TASK-016.md` (DONE)

#### Registro de revisão

- Agente: Reviewer Agent (task-cycle)
- Data: 2026-12-04
- Tentativa: 1
- Resultado: DONE
- Relatório: `docs/development/reviews/TASK-016.md`
- Resumo: Parity Lovable Preferences @ `91ca9ee…`; `ramon-locale` + ThemeProvider `ramon-theme`; path preserve; a11y; sem UI system; lint/build/smoke CDP OK; TECH-005 → RESOLVED
- Commits `/gcp`: `ade973f` (feat Preferences); `7c0a3f0` (docs aprovação)

---

### TASK-017 — Footer

**Status:** DONE  
**Fase:** 4  
**Prioridade:** P1  
**Complexidade:** S  
**Tipo:** UI  
**Dependências:** TASK-010, TASK-009, TASK-011  
**Requisitos relacionados:** LOV-UI-022, LOV-UX-012

#### Objetivo

Footer com Brand, copyright/copy do content e “voltar ao topo” para `#main` — parity visual/responsiva com o Lovable.

#### Escopo

- Componente `Footer` em `components/layout/`
- Integração no `PortfolioShell` e nas páginas de case (junto ao Header)
- Back-to-top → `#main` (LOV-UX-012)
- Wrap responsivo ≤600 conforme auditoria (copyright `order:3` full-width)
- Brand + tokens; bilíngue via `copy[locale].rights` / `copy[locale].top`

#### Fora do escopo

Polish completo do root layout (TASK-018); inventar copy; seções de conteúdo (Fase 5).

#### Cursor Rules aplicáveis

`06-components.mdc`, `18-lovable-design-fidelity.mdc`, `21-responsive-design.mdc`, `11-accessibility.mdc`, `19-task-workflow.mdc`

#### Checklist de implementação

- [x] `src/components/layout/footer.tsx` — Brand + copyright + rights + CTA topo  
- [x] `src/styles/footer.css` — parity Lovable + wrap ≤600 mobile-first  
- [x] Wired em `PortfolioShell` e `/[locale]/projects/[slug]`  
- [x] Back-to-top `href="#main"` com `aria-label`/`title` de `copy[locale].top`  
- [x] Ano via `use cache` + `cacheLife("max")` (Cache Components / Next 16)  
- [x] `yarn lint` + `yarn build` OK  

#### Critérios de aceite técnicos

- [x] Footer presente nas páginas de locale e cases  
- [x] “Voltar ao topo” aponta para `#main`  
- [x] Copy `rights` / `top` bilíngue do content (sem inventar textos)  
- [x] Subtítulo “Mobile Developer / Software Engineering” idêntico ao Lovable SSOT  
- [x] Wrap ≤600: copyright `order:3` full-width; CTA `margin-left: auto`  

#### Definition of Done

Reviewer confirma parity Lovable Footer @ `91ca9ee…`, back-to-top `#main`, responsivo ≤600, a11y do CTA, lint/build; sem commit do Developer.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-04
- Arquivos alterados: `src/components/layout/footer.tsx`, `src/styles/footer.css`, `src/components/layout/portfolio-shell.tsx`, `src/app/[locale]/projects/[slug]/page.tsx`, `src/app/globals.css`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Implementou Footer alinhado ao Lovable (`portfolio.tsx` @ `91ca9ee…`) com Brand, copyright, `rights`/`top` bilíngues e botão outline “voltar ao topo” para `#main`; CSS mobile-first com wrap ≤600.
- Decisões técnicas: `Container as="footer"` (`layout-container` + `.footer`); ano com `getCopyrightYear` + `"use cache"`/`cacheLife("max")` (Next 16 Cache Components bloqueia `new Date()` no prerender); subtítulo EN hardcoded como no SSOT Lovable; Server Component async.
- Verificações executadas: Lovable MCP `read_file`/`grep_files` Footer + CSS @ `91ca9ee…`; `yarn lint`; `yarn build`; CDP smoke footer 320/599/600/1440 + click `#main`
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack; rotas `/`, `/pt`, `/en`, cases OK)
- Evidências: CDP — 320 wrap/`order:3`/brand 99/no overflow; 599 wrap/`order:3`; 600 nowrap (boundary min-width 37.5rem); 1440 nowrap/gap 24/pad 36/`margin-right` 35; click “Voltar ao topo” → `/pt#main`
- Limitações: sem pixel-perfect vs baselines PNG; boundary 1px @600 (Lovable `max-width:600` wrap vs nosso `min-width:37.5rem` desktop) herdado do ladder TASK-034; polish root layout = TASK-018
- Revisão ou commit de referência: `bde16987b1954161ba4ced0837b7d8263126d3f0`

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-04
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-017.md
- Revisão ou commit validado: `bde16987b1954161ba4ced0837b7d8263126d3f0`, `ba539c45014c12d05632b3821c9428b7ae238984`
- Pendências: Nenhuma

---

### TASK-018 — Root Layout composição global

**Status:** DONE  
**Fase:** 4  
**Prioridade:** P0  
**Complexidade:** M  
**Tipo:** FEATURE  
**Dependências:** TASK-007, TASK-008, TASK-015, TASK-016, TASK-017  
**Requisitos relacionados:** LOV-UI-001–003

#### Objetivo

Layout Next com fontes, tema, header/footer slots, `lang`, estrutura pronta para pages de locale.

#### Contexto

Document shell Lovable = `src/routes/__root.tsx` @ `91ca9ee…`. Header/Footer já compostos em `PortfolioShell` e pages de case (TASK-015/017). Full SEO bilíngue = TASK-029 (`portfolioHead`).

#### Escopo

- Root layout Server Component + `ThemeProvider` client boundary
- `html`/`body` classes, `lang` (default + script), `data-scroll-behavior`, fontes, anti-FOUC
- Metadata scaffold do `__root` head (sem inventar copy; sem `portfolioHead` por rota)
- Estrutura pronta para pages de locale (slots Header/main/Footer nas pages)

#### Fora do escopo

Seções Fase 5; SEO bilíngue completo (TASK-029); `not-found` custom; redesign.

#### Cursor Rules aplicáveis

`00`, `01`, `02`, `04`, `14`, `17`, `18`, `19`

#### Checklist de implementação

- [x] `src/app/layout.tsx` Server Component; client só `ThemeProvider`
- [x] Fontes via `fontVariables`; anti-FOUC `ramon-theme` + lang script parity `__root`
- [x] `lang="pt-BR"` default + script `en`/`pt-BR`; `data-scroll-behavior="smooth"`
- [x] `body` flex column (`min-h-full`) para slots Header/main/Footer
- [x] Metadata scaffold Lovable `__root` via `src/config/site.ts` (title/description/author/og/twitter/favicon)
- [x] Header/Footer via PortfolioShell + case pages (sem Header no root)
- [x] Instant Navigations: Suspense+params nas locale/case pages; sem await params no root layout
- [x] `yarn lint` + `yarn build` OK

#### Critérios de aceite técnicos

- [x] Layout permanece Server Component com boundary client só onde necessário
- [x] Document shell alinhado ao Lovable `__root` (lang/theme/favicon/meta scaffold)
- [x] Estrutura pronta para `/`, `/pt`, `/en` e cases com Header/main#main/Footer
- [x] Sem seções Fase 5; sem inventar SEO bilíngue

#### Definition of Done

Reviewer confirma Server Component root, parity `__root` @ `91ca9ee…`, metadata scaffold, lang/theme scripts, Instant Nav patterns, lint/build; sem commit do Developer.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-04
- Arquivos alterados: `src/app/layout.tsx`, `src/config/site.ts`, `src/components/layout/portfolio-shell.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Poliu o document shell Next vs Lovable `__root.tsx` @ `91ca9ee…`: metadata scaffold oficial, composição Server + ThemeProvider, slots Header/Footer nas pages, lang/scroll/anti-FOUC preservados.
- Decisões técnicas: strings de meta do `__root` head (não `portfolioHead` — TASK-029); Header/Footer fora do root (parity Lovable — chrome nas routes); lang via script (sem await params no layout — Instant Navigations).
- Verificações executadas: Lovable MCP `get_project` + `read_file` `__root.tsx` @ `91ca9ee…`; docs Next layout/metadata/scroll-behavior; `yarn lint`; `yarn build`; CDP/curl smoke document shell
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack; rotas `/`, `/pt`, `/en`, cases OK)
- Evidências: title/description/author/og/twitter/favicon = Lovable `__root`; CDP `/en` → `lang=en`, `/pt` → `lang=pt-BR`; `data-scroll-behavior=smooth`; `.dark` + font vars no `<html>`; Header+main#main+Footer presentes; HTTP 200 em `/` `/pt` `/en` `/pt/projects/mobile`
- Limitações: SEO bilíngue por rota = TASK-029; sem pixel-perfect vs baselines PNG (sem mudança visual de seções); 404 default Next (sem `not-found` custom)
- Revisão ou commit de referência: `d7c252e17d38eaf8447219b6a6aa7f3355a1bbc7` (base pré-review; sem commit Developer)

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-04
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-018.md
- Revisão ou commit validado: `29ed2390403cb5fb339d875f1aad26144d36c84b`, `df32cc14c4d8bc7b65555eef494c9d709d33b35b`
- Pendências: Nenhuma

---

## Fase 5 — Features

### TASK-019 — Hero Section

**Status:** DONE  
**Fase:** 5  
**Prioridade:** P0  
**Complexidade:** L  
**Tipo:** FEATURE  
**Dependências:** TASK-012, TASK-013, TASK-018  
**Requisitos relacionados:** LOV-UI-010, LOV-UI-027

#### Objetivo

Hero pixel-faithful: copy, CTAs, social pending, identity-scene, hero-bottom.

#### Validação visual

320, 360, 375, 600, 768, 800, 1100, 1440, 1600, 1920 vs Lovable/baselines quando disponíveis; listar o que não foi comparado.

#### Critérios responsivos

- [x] Sem overflow/corte de tipografia ou CTAs em 320  
- [x] Reorg de colunas conforme Lovable (≤600 / ≥1600)  
- [x] Identity-scene / hero-bottom sem overlap indevido  

#### Cursor Rules aplicáveis

`18`, `06`, `07`, `15`, `05`, `04`, `21`

#### Checklist de implementação

- [x] Hero organism em feature home  
- [x] Copy/CTAs/social pending/identity-scene/hero-bottom  
- [x] CSS/tokens alinhados ao Lovable  
- [x] Wiring no PortfolioShell (Hero antes dos stubs de seção)  
- [x] `yarn lint` + `yarn build`  
- [x] Evidência responsiva nos breakpoints-chave  

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-04
- Arquivos alterados: `src/features/home/components/hero.tsx`, `src/features/home/components/hero-social.tsx`, `src/components/shared/social-icons.tsx`, `src/components/shared/pending-button.tsx`, `src/styles/hero.css`, `src/app/globals.css`, `src/components/layout/portfolio-shell.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Implementou Hero pixel-faithful ao Lovable (`sections.tsx` / `styles.css` @ `91ca9ee…`): copy bilíngue, CTAs, social PendingButton, identity-scene e hero-bottom; CSS mobile-first em `hero.css`; wiring no `PortfolioShell` mantendo stubs das demais seções.
- Decisões técnicas: organism em `features/home`; `Container as="section"` (`layout-container` + `.hero`); animações de entrada adiadas (TASK-028); ícones GitHub/LinkedIn recriados (lucide-react 1.x removeu brand icons) com paths Lucide 0.x; `HeroSocial` client boundary para passar ícones ao PendingButton; `PendingButton.icon` tipado como `ComponentType<SVGProps>`; `main` com `overflow-x-clip` (parity Lovable).
- Verificações executadas: Lovable MCP `get_project` + `read_file`/`grep_files` Hero + CSS @ `91ca9ee…`; preview público aberto; `yarn lint`; `yarn build`; CDP Emulation + Runtime.evaluate em 320/599/600/800/1100/1440/1600; smoke PendingButton (`role=status`).
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack). CDP: sem `docOverflow` nos viewports testados; grid `block` @599 / `1.2fr 0.8fr` @600 / desktop @≥800; h1 38→43→44→52→64→72; scene 150→340→420→460; principles ocultos abaixo de 1100 e visíveis ≥1100; hero-large @1600 (pad 90 / gap 50 / scene 460 / bottom MT 70); sem overlap scene↔bottom.
- Evidências: Pending CTA “Currículo ainda não disponibilizado.” com `role=status`; screenshot `hero-320.png` / `hero-1600.png` (browser); métricas CDP acima; Lovable preview `bilingual-work-and-wonder.lovable.app/pt` carregado para parity de copy/CTAs.
- Limitações: sem comparação pixel-perfect lado a lado vs baselines PNG 375/768/1440 nem vs Lovable em todos os viewports da matriz (360, 375, 768, 1920 não medidos por CDP neste ciclo); boundary 1px herdado do ladder mobile-first (`min-width` vs Lovable `max-width`) em 600/800/1100/1600; animações hero = TASK-028; Stack/AI ainda ausentes do shell (stubs só nav sections).
- Revisão ou commit de referência: `94e6ed436fc2f0346d57dad397c029318408dd1d`

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-04
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-019.md
- Revisão ou commit validado: `94e6ed436fc2f0346d57dad397c029318408dd1d`, `e90919d0f12ce7f6f3ae01a2faa67d9e38cdec89`, `356d735e8221414c1b06fb9cdc28ae636c23cfce`
- Pendências: Nenhuma

---

### TASK-020 — Projects Section

**Status:** DONE  
**Fase:** 5  
**Prioridade:** P0  
**Complexidade:** L  
**Tipo:** FEATURE  
**Dependências:** TASK-012, TASK-018, TASK-011  
**Requisitos relacionados:** LOV-UI-011, LOV-UI-028, LOV-FUNC-002

#### Objetivo

Grid de projetos demo com ilustrações Pulse/Nexus e links para cases.

#### Critérios responsivos

- [x] Colunas conforme Lovable (incl. 1 col ≤600)  
- [x] Cards sem overflow; imagens com proporção preservada  
- [x] Validar 320, 600, 800, 1440, 1920  

#### Cursor Rules aplicáveis

`18`, `06`, `07`, `15`, `21`

#### Checklist de implementação

- [x] Projects organism em `features/home`  
- [x] Grid Pulse/Nexus com ilustrações CSS+markup (sem assets inventados)  
- [x] Links `/[locale]/projects/[slug]` (stubs TASK-014/015)  
- [x] Content de `src/content` (projects + copy)  
- [x] CSS/tokens alinhados ao Lovable @ `91ca9ee…`  
- [x] Wiring no PortfolioShell (substitui stub `#projects`; demais stubs + Hero intactos)  
- [x] Layout via Container/Heading (TASK-012)  
- [x] `yarn lint` + `yarn build`  
- [x] Evidência responsiva 320 / 600 / 800 / 1440 / 1920  

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-04
- Arquivos alterados: `src/features/home/components/projects.tsx`, `src/styles/projects.css`, `src/app/globals.css`, `src/components/layout/portfolio-shell.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Implementou a seção Projects fiel ao Lovable (`Projects` em `sections.tsx` + CSS Pulse/device/architecture @ `91ca9ee…`): heading 01, grid demo Pulse/Nexus, ilustrações CSS+markup, links para cases stub, bilíngue via `src/content`.
- Decisões técnicas: organism Server em `features/home`; `Container as="section" id="projects"`; `next/link` para cases; WebMCP Lovable não portado; scroll reveal adiado (TASK-028); breakpoints Projects em `601px`/`801px`/`1101px` para honrar max-width inclusivo do Lovable (1 col ≤600); gaps explícitos no grid (35/20/28) em vez de `--grid-gap` no boundary 600.
- Verificações executadas: Lovable MCP `get_project` + `read_file`/`grep_files` Projects + CSS @ `91ca9ee…`; `yarn lint`; `yarn build`; CDP Emulation + Runtime.evaluate em 320/600/601/800/1440/1920; smoke EN copy; screenshots `projects-320.png` / `projects-1440.png` / `projects-1920.png`.
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack). CDP: `colCount=1` @320/600; `colCount=2` @601/800/1440/1920; sem `docOverflow`/`itemOverflow`/`visualOverflow`; aspects 1.35→1.1→1.55; gap 35→20→28; side-note hidden ≤600; stubs experience/skills/about/contact intactos; links `/pt|/en/projects/mobile|engineering`.
- Evidências: métricas CDP acima; screenshots browser; preview SSOT commit `91ca9ee99589a10381055b6a6aaf906457c3f0ae`; EN headings/copy verificados no snapshot.
- Limitações: páginas de case ainda stubs (TASK-027); scroll reveal = TASK-028; screenshot tool viewport ≠ Emulation ocasionalmente (métricas CDP são evidência primária); sem pixel-diff vs baselines PNG; light/dark visual smoke parcial (tokens `--pulse` já no DS).
- Revisão ou commit de referência: `docs/development/reviews/TASK-020.md` (DONE) — hashes via `/gcp`

#### Registro de revisão

- Agente: Reviewer Agent (task-cycle)
- Data: 2026-12-04
- Resultado: DONE
- Review: `docs/development/reviews/TASK-020.md`
- Commits: `b280e58` (feat), `3dfdeee` (docs review), `2b3b231` (docs hashes)

---

### TASK-021 — Experience Section

**Status:** DONE  
**Fase:** 5  
**Prioridade:** P1  
**Complexidade:** M  
**Tipo:** FEATURE  
**Dependências:** TASK-012, TASK-018  
**Requisitos relacionados:** LOV-UI-012, LOV-UI-029

#### Objetivo

Implementar a seção Experiência (timeline + `<details>`) fiel ao Lovable.

#### Contexto / Referência Lovable

`Experience` em `sections.tsx`; `#experience`; copy `experience.*`.

#### Escopo

Layout split, heading 02, timeline pendente, lista expansível.

#### Fora do escopo

Dados profissionais reais além do copy atual; outras seções.

#### Cursor Rules aplicáveis

`18-lovable-design-fidelity.mdc`, `06-components.mdc`, `07-tailwind-design-system.mdc`, `01-architecture.mdc`, `21-responsive-design.mdc`

#### Arquivos previstos

`src/features/**/experience*.tsx` (orientativo)

#### Checklist / aceite

- [x] Estrutura e tipografia fiéis  
- [x] Expand/collapse funcional  
- [x] Tokens semânticos  
- [x] Bilíngue  
- [x] Split → stack nos breakpoints Lovable; sem overflow em 320  

#### Validação

Comparar desktop/mobile/intermediários; teclado no summary.

#### Definition of Done

Review independente com evidências visuais.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-04
- Arquivos alterados: `src/features/home/components/experience.tsx`, `src/styles/experience.css`, `src/app/globals.css`, `src/components/layout/portfolio-shell.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Implementou a seção Experience fiel ao Lovable (`Experience` em `sections.tsx` + CSS `.split-section`/`.timeline`/`#experience` @ `91ca9ee…`): heading 02, timeline pendente, `<details>`/`<summary>` nativo, bilíngue via `src/content`.
- Decisões técnicas: organism Server em `features/home` (sem client — details nativo); `Container as="section" id="experience"`; gap via `--split-gap`; breakpoints estruturais em `601px`/`801px` para honrar max-width inclusivo do Lovable (1 col ≤600; h2 split 36px ≥801); scroll reveal adiado (TASK-028).
- Verificações executadas: Lovable MCP `get_project` + `read_file`/`grep_files` Experience + CSS @ `91ca9ee…`; `yarn lint`; `yarn build`; CDP Emulation + Runtime.evaluate em 320/600/601/800/801/1100/1101/1440/1920; smoke EN copy; focus/toggle no summary; screenshots `experience-320.png` / `experience-1920.png` / `experience-1440.png`.
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack). CDP: `colCount=1` @320/600; `colCount=2` @601+; heading left of timeline; h2 29→30→36; sem `docOverflow`/`sectionOverflow`/`visualOverflow`; details open/close + summary focus (`tabIndex=0`); stubs skills/about/contact intactos; Hero/Projects intactos.
- Evidências: métricas CDP acima; screenshots browser; preview SSOT commit `91ca9ee99589a10381055b6a6aaf906457c3f0ae`; EN headings/copy no snapshot.
- Limitações: dados profissionais reais fora do escopo (copy pendente Lovable); scroll reveal = TASK-028; gap `--split-gap` herda off-by-one dos tokens TASK-034 nos limites exatos 600/800/1100 (estrutura/tipografia da seção usam 601/801); screenshot tool viewport ≠ Emulation ocasionalmente (métricas CDP são evidência primária); light/dark visual smoke parcial.
- Revisão ou commit de referência: `docs/development/reviews/TASK-021.md` (DONE) — hashes via `/gcp`

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-05
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-021.md
- Commits: `1baccb3` (feat), `458264e` (docs review), `3c79d28` (docs hashes)
- Pendências: nenhuma

---

---

### TASK-022 — Stack Section

**Status:** DONE  
**Fase:** 5  
**Prioridade:** P1  
**Complexidade:** M  
**Tipo:** FEATURE  
**Dependências:** TASK-002, TASK-012, TASK-018  
**Requisitos relacionados:** LOV-UI-013, LOV-UI-030, LOV-ASSET-003–006

#### Objetivo

Seção Tech Stack com core grid, tags e ícones oficiais.

#### Referência Lovable

`Stack` em `sections.tsx`; `#stack`.

#### Escopo

Core 6 techs + complementary + tools; hover; ícones SVG exportados.

#### Fora do escopo

Novas tecnologias não listadas no conteúdo Lovable.

#### Cursor Rules aplicáveis

`18-lovable-design-fidelity.mdc`, `06-components.mdc`, `15-design-tokens.mdc`

#### Critérios visuais

- [x] Grid 3→2 colunas nos breakpoints Lovable  
- [x] Ícones/filtros dark corretos  
- [x] Sem overflow em 320; gaps via tokens  

#### Cursor Rules aplicáveis (extra)

`21-responsive-design.mdc`

#### Definition of Done

Review com comparação visual da seção.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-05
- Arquivos alterados: `src/features/home/components/stack.tsx`, `src/styles/stack.css`, `src/app/globals.css`, `src/components/layout/portfolio-shell.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Implementou a seção Stack fiel ao Lovable (`Stack` em `sections.tsx` + CSS `.group-caption`/`.core-grid`/`.tech-*`/`.stack-lower`/`.official-tech-icon` @ `91ca9ee…`): heading 03, core 6 techs, complementary/tools tags, hover, ícones SVG oficiais + Lucide Layers (Zustand).
- Decisões técnicas: organism Server em `features/home`; `Container as="section" id="stack"`; `#stack` fora do nav (LOV-UI-013) mas inserido na ordem Lovable após Experience; `img` nativo + `--official-icon-filter` (parity Brand); breakpoints estruturais 601/801 para honrar max-width inclusivo do Lovable (core 2→3; lower 1→2; gap 8→30→55); scroll reveal adiado (TASK-028).
- Verificações executadas: Lovable MCP `get_project` + `read_file`/`grep_files` Stack + CSS @ `91ca9ee…`; `yarn lint`; `yarn build`; CDP Emulation + Runtime.evaluate em 320/600/601/800/801/1440; smoke EN copy; screenshots `stack-320-dark.png` / `stack-1440-light.png`.
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack). CDP: `coreCols=2` @320/600; `coreCols=3` @601+; `lowerCols=1` @≤600 / `2` @≥601; `lowerGap` 8→30→55; `--official-icon-filter` dark=`invert(1)` / light=`none`; sem `docOverflow`/`sectionOverflow`; complementary=12, tools=10; stubs skills/about/contact + Hero/Projects/Experience intactos.
- Evidências: métricas CDP acima; screenshots browser; preview SSOT commit `91ca9ee99589a10381055b6a6aaf906457c3f0ae`; EN headings/copy no snapshot.
- Limitações: gaps do Stack usam valores literais do Lovable (não há `--stack-gap` em TASK-034); scroll reveal = TASK-028; screenshot tool viewport ≠ Emulation ocasionalmente (métricas CDP são evidência primária).
- Revisão ou commit de referência: `docs/development/reviews/TASK-022.md` (DONE) — hashes via `/gcp`

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-05
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-022.md
- Commits: `423764b` (feat), `e202c91` (docs review), `9f5368a` (docs hashes)
- Pendências: nenhuma

---

### TASK-023 — AI Section

**Status:** DONE  
**Fase:** 5  
**Prioridade:** P1  
**Complexidade:** M  
**Tipo:** FEATURE  
**Dependências:** TASK-012, TASK-018  
**Requisitos relacionados:** LOV-UI-014, LOV-UI-031

#### Objetivo

Faixa AI workflow (5 passos + pillars) fiel ao Lovable.

#### Escopo / Fora

Só `#ai`; sem novas etapas ou copy inventado.

#### Cursor Rules aplicáveis

`18-lovable-design-fidelity.mdc`, `06-components.mdc`, `07-tailwind-design-system.mdc`

#### Critérios

- [x] Layout 5 colunas → stack mobile  
- [x] Tipografia/espaços fiéis  
- [x] Bilíngue  
- [x] Intermediários (600–800) sem compressão ilegível; 320 OK  

#### Cursor Rules aplicáveis (extra)

`21-responsive-design.mdc`

#### Definition of Done

Review visual + conteúdo.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-05
- Arquivos alterados: `src/features/home/components/ai-section.tsx`, `src/styles/ai.css`, `src/app/globals.css`, `src/components/layout/portfolio-shell.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Implementou a seção AI fiel ao Lovable (`AISection` + CSS `.ai-band`/`.ai-workflow`/`.workflow-step`/`.ai-foot` @ `91ca9ee…`): heading 04, 5 passos com ícones Lucide, pillars com Check, faixa `ai-band`.
- Decisões técnicas: organism Server em `features/home`; `<section id="ai" className="ai-band">` + `Container` interno (parity Lovable); `#ai` fora do nav (LOV-UI-014) mas inserido na ordem Lovable após Stack; breakpoints estruturais 601/801 para honrar max-width inclusivo (1→5 col; type 18/12 → 14/11 → 17/12); scroll reveal adiado (TASK-028); LOV-RESP-001 preservado (5 col em 601–800).
- Verificações executadas: Lovable MCP `get_project` + `read_file`/`grep_files` AISection + CSS @ `91ca9ee…` + CSS publicado `styles-DEC3FC4f.css`; `yarn lint`; `yarn build`; CDP Emulation + Runtime.evaluate em 320/600/601/800/801/1440; smoke EN copy; screenshots `ai-320-dark.png` / `ai-1440-light.png`.
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack). CDP: `colCount=1` @320/600 (border-left timeline); `colCount=5` @601+; h3/p 18/12 → 14/11 (601–800) → 17/12 (≥801); sem `docOverflow`/`sectionOverflow`; steps=5; pillars PT/EN do `copy`; stubs skills/about/contact + Hero/Projects/Experience/Stack intactos.
- Evidências: métricas CDP acima; screenshots browser; preview SSOT commit `91ca9ee99589a10381055b6a6aaf906457c3f0ae`; EN headings/copy no snapshot.
- Limitações: 601–800 permanece 5 col apertadas por fidelidade (LOV-RESP-001); scroll reveal = TASK-028; screenshot tool viewport ≠ Emulation ocasionalmente (métricas CDP são evidência primária).
- Revisão ou commit de referência: `docs/development/reviews/TASK-023.md` — DONE (Reviewer); hashes via `/gcp`

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-05
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-023.md
- Commits: `54c0201` (feat), `d5c9740` (docs review), `accd625` (docs hashes)
- Pendências: nenhuma

---

### TASK-024 — Skills Section

**Status:** DONE  
**Fase:** 5  
**Prioridade:** P1  
**Complexidade:** M  
**Tipo:** FEATURE  
**Dependências:** TASK-012, TASK-018  
**Requisitos relacionados:** LOV-UI-015, LOV-UI-032

#### Objetivo

Grid de competências (4 itens + tags) conforme Lovable `#skills`.

#### Cursor Rules aplicáveis

`18-lovable-design-fidelity.mdc`, `06-components.mdc`

#### Critérios

- [x] 2 colunas → 1 no mobile  
- [x] Ícones Lucide equivalentes  
- [x] Copy fiel  
- [x] Sem overflow/corte em 320–600  

#### Cursor Rules aplicáveis (extra)

`21-responsive-design.mdc`

#### Definition of Done

Review independente.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-05
- Arquivos alterados: `src/features/home/components/skills.tsx`, `src/styles/skills.css`, `src/app/globals.css`, `src/components/layout/portfolio-shell.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Implementou a seção Skills fiel ao Lovable (`Skills` + CSS `.skills-grid`/`.skill-item`/`.skill-tags` @ `91ca9ee…`): heading 05, 4 competências com ícones Lucide, tags com bullet primary, copy bilíngue via `src/content/portfolio`.
- Decisões técnicas: organism Server em `features/home`; `Container as="section" id="skills" className="section"` (parity Experience/Stack); breakpoints estruturais 601/801 para honrar max-width inclusivo (1→2 col; gap 0→30→60; margin-top/padding/h3 do Lovable); scroll reveal adiado (TASK-028); stubs about/contact preservados.
- Verificações executadas: Lovable MCP `get_project` + `read_file`/`grep_files` Skills + CSS @ `91ca9ee…`; `yarn lint`; `yarn build`; CDP Emulation + Runtime.evaluate em 320/600/601/800/801/1440; smoke EN copy; screenshots `skills-320-light.png` / `skills-1440-dark.png`.
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack). CDP: `cols=1` @320/600; `cols=2` @601+; `gap` 0→30 (601–800)→60 (≥801); sem `docOverflow`/`sectionOverflow`/`itemOverflow`; 4 itens + tags 4/4/4/3; stub `#skills` removido; about/contact stubs + Hero/Projects/Experience/Stack/AI intactos.
- Evidências: métricas CDP acima; screenshots browser; preview SSOT commit `91ca9ee99589a10381055b6a6aaf906457c3f0ae`; EN headings/copy no snapshot.
- Limitações: scroll reveal = TASK-028; screenshot tool viewport ≠ Emulation ocasionalmente (métricas CDP são evidência primária); tema da sessão de screenshot pode estar dark por preferência persistida.
- Revisão ou commit de referência: `docs/development/reviews/TASK-024.md` — DONE (Reviewer); hashes via `/gcp`

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-05
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-024.md
- Commits: `2acd421` (feat), `0608279` (docs review), `cec2a0d` (docs hashes)
- Pendências: nenhuma

---

### TASK-025 — About Section

**Status:** DONE  
**Fase:** 5  
**Prioridade:** P1  
**Complexidade:** M  
**Tipo:** FEATURE  
**Dependências:** TASK-010, TASK-012, TASK-013, TASK-018  
**Requisitos relacionados:** LOV-UI-016, LOV-UI-033

#### Objetivo

Sobre mim com art panel (monogram) + parágrafos + PendingButton currículo.

#### Cursor Rules aplicáveis

`18-lovable-design-fidelity.mdc`, `06-components.mdc`

#### Critérios visuais

- [x] about-grid / about-art fiéis light e dark  
- [x] Brand mark correto  
- [x] Stack single-column ≤600; art panel sem overflow  

#### Cursor Rules aplicáveis (extra)

`21-responsive-design.mdc`

#### Definition of Done

Review visual.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-05
- Arquivos alterados: `src/features/home/components/about.tsx`, `src/styles/about.css`, `src/app/globals.css`, `src/components/layout/portfolio-shell.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Implementou a seção About fiel ao Lovable (`About` + CSS `#about`/`.about-grid`/`.about-art`/`.about-text` @ `91ca9ee…`): heading 06, art panel com Brand mark + labels + plus, 4 parágrafos bilíngues e PendingButton de currículo.
- Decisões técnicas: organism Server em `features/home`; reuso Brand (TASK-010) + PendingButton (TASK-013) + Heading; CSS mobile-first 1 col ≤600 → 2 cols `0.9fr 1.1fr` ≥601; gap/min-height/brand width por banda 601–800 / ≥801; `--art-background` / `--logo-filter` via tokens light/dark; scroll reveal adiado (TASK-028); stub `#contact` preservado.
- Verificações executadas: Lovable MCP `get_project` + `read_file`/`grep_files` About + CSS @ `91ca9ee…`; `yarn lint`; `yarn build`; CDP Emulation + Runtime.evaluate em 320/600/601/800/801/1440 light+dark; smoke EN; PendingButton `role=status`.
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack). CDP: `cols=1` @320/600; `cols=2` @601+; gap 28→35 (601–800)→65 (≥801); artMinH 275→370→355; brand 130→170; `artOverflow`/`docOverflow`/`sectionOverflow` false; light artBg lab~93 / dark lab~8; brandFilter light `brightness(0)` / dark `none`; sideBySide @1440; 4 paragraphs + pending; contact stub intacto.
- Evidências: métricas CDP acima; screenshots `about-320-light.png` / `about-320-dark.png` / `about-1440-light.png` / `about-1440-dark.png` (browser); SSOT commit `91ca9ee99589a10381055b6a6aaf906457c3f0ae`.
- Limitações: scroll reveal = TASK-028; screenshot tool viewport ocasionalmente ≠ Emulation (métricas CDP são evidência primária); produção local `yarn start --port 3190` só para smoke.
- Revisão ou commit de referência: `docs/development/reviews/TASK-025.md` — DONE (Reviewer); hashes via `/gcp`

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-05
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-025.md
- Commits: `b368962` (feat), `95b4978` (docs review), `b17c65c` (docs hashes)
- Pendências: nenhuma

---

### TASK-026 — Contact Section (mailto)

**Status:** DONE  
**Fase:** 5  
**Prioridade:** P0  
**Complexidade:** S  
**Tipo:** FEATURE  
**Dependências:** TASK-012, TASK-013, TASK-018  
**Requisitos relacionados:** LOV-UI-017, LOV-UI-034, LOV-UX-010, TECH-014

#### Objetivo

Seção contato com CTA `mailto`, e-mail visível e pendências LinkedIn/GitHub.

#### Escopo

Parity Lovable Contact.

#### Fora do escopo

Formulário, Zod forms, Server Actions de envio (DEC-005).

#### Cursor Rules aplicáveis

`18-lovable-design-fidelity.mdc`, `12-security.mdc`, `08-forms-zod.mdc` (somente para confirmar que form não se aplica)

#### Critérios

- [x] mailto correto (`profile.email`)  
- [x] Visual da contact-band  
- [x] Sem form inventado  
- [x] CTA e e-mail usáveis em 320+ (áreas de toque / wrap)  

#### Cursor Rules aplicáveis (extra)

`21-responsive-design.mdc`

#### Definition of Done

Review funcional + visual.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-05
- Arquivos alterados: `src/features/home/components/contact.tsx`, `src/features/home/components/contact-pending.tsx`, `src/styles/contact.css`, `src/app/globals.css`, `src/components/layout/portfolio-shell.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Implementou a seção Contact fiel ao Lovable (`Contact` + CSS `.contact-band`/`.contact-actions`/`.contact-meta`/`.contact-email` @ `91ca9ee…`): heading 07, CTA mailto, e-mail visível, PendingButton LinkedIn/GitHub; sem formulário (DEC-005 / TECH-014).
- Decisões técnicas: organism Server em `features/home`; client boundary `contact-pending.tsx` para ícones brand (padrão HeroSocial); reuso Button lg + PendingButton + Heading + Container; CSS mobile-first h2 29→33→38→46; wrap ≤600; `overflow-wrap: anywhere` no e-mail; scroll reveal adiado (TASK-028); stub `#contact` removido (última seção stub).
- Verificações executadas: Lovable MCP `get_project` + `read_file`/`grep_files` Contact + CSS @ `91ca9ee…`; regra `08` confirmada (sem form); `yarn lint`; `yarn build`; CDP Emulation + Runtime.evaluate em 320/360/600/601/800/801/1440 light+dark; smoke EN; PendingButton `role=status`.
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack). CDP: h2 29@≤360 / 33@600 / 38@601–800 / 46@≥801; actions/meta wrap@≤600 nowrap@≥601; mailto `mailto:ramondiasmonteiro@gmail.com`; CTA h=48; forms=0; pending=2; `docOverflow`/`sectionOverflow`/`visualOverflow` false; light bandBg lab~100 / dark lab~8; EN “Get in touch” / “View LinkedIn”.
- Evidências: métricas CDP acima; screenshots `contact-320-light.png` / `contact-320-dark.png` / `contact-1440-light.png` / `contact-1440-dark.png` (browser); SSOT commit `91ca9ee99589a10381055b6a6aaf906457c3f0ae`.
- Limitações: scroll reveal = TASK-028; screenshot tool viewport ocasionalmente ≠ Emulation (métricas CDP são evidência primária); produção local `yarn start --port 3220` só para smoke; LinkedIn/GitHub continuam pending (DEC-004).
- Revisão ou commit de referência: `docs/development/reviews/TASK-026.md` — DONE (Reviewer); hashes via `/gcp`

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-05
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-026.md
- Commits: `5e32734` (feat), `e610b4e` (docs review), `54a4633` (docs hashes)
- Pendências: nenhuma

---

### TASK-027 — Páginas de case study

**Status:** DONE  
**Fase:** 5  
**Prioridade:** P1  
**Complexidade:** M  
**Tipo:** FEATURE  
**Dependências:** TASK-014, TASK-015, TASK-017, TASK-011  
**Requisitos relacionados:** LOV-UI-004, LOV-UI-005, LOV-UI-035, LOV-UX-011

#### Objetivo

Cases Pulse/Nexus com seções, stack tags, voltar, `noindex`.

#### Escopo

Rotas `[locale]/projects/[slug]`; 404 para slug inválido.

#### Fora do escopo

Galeria real de imagens de produto (conteúdo pendente no Lovable).

#### Cursor Rules aplicáveis

`04-nextjs.mdc`, `10-seo.mdc`, `18-lovable-design-fidelity.mdc`

#### Critérios

- [x] Conteúdo bilíngue fiel  
- [x] Header mode casePage  
- [x] robots noindex nos cases  
- [x] Tipografia/conteúdo legíveis 320–1920; sem overflow em tags/stack  

#### Cursor Rules aplicáveis (extra)

`21-responsive-design.mdc`

#### Definition of Done

Review de ambas as rotas PT/EN.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)  
- Data: 2026-12-05  
- Arquivos alterados: `src/features/projects/components/case-study.tsx`, `src/styles/case-study.css`, `src/app/[locale]/projects/[slug]/page.tsx`, `src/app/globals.css`, `src/features/home/components/projects.tsx`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`  
- Resumo: Implementou páginas de case Pulse/Nexus fiéis ao Lovable (`$locale.projects.$slug.tsx` + `.case-page`/`.case-sections` @ `91ca9ee…`): back link, Heading, tech-tags, role, 10 seções bilíngues, Header `casePage` + Footer; `generateMetadata` com `robots: noindex, follow`.  
- Decisões técnicas: organism Server em `features/projects`; CSS mobile-first (pad 30→60, cols 40→70, h2 22→25 @601); Instant Nav: `params` em Suspense + `generateMetadata` com `"use cache"` (docs Next + `generateStaticParams`); WebMCP omitido (shell Next); disclaimer demo inline como no Lovable (não `caseIntro`); galeria = copy textual (sem imagens inventadas); SEO bilíngue completo = TASK-029.  
- Verificações executadas: Lovable MCP `get_project` + `read_file`/`grep_files` case route + CSS @ `91ca9ee…`; docs Next `generate-metadata` / Instant Nav; `yarn lint`; `yarn build`; CDP Emulation + Runtime.evaluate 320/601/1440/1920; smoke PT Pulse + EN Nexus; GET 404 slug inválido; curl robots meta.  
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack). CDP: `docOverflow`/`mainOverflow`/`tagsOverflow` false; tags `flex-wrap`; cols `40px`@320 / `70px`@≥601; h2 22→25; pad 30→60; container max 1200@1440/1920; `meta robots=noindex, follow`; title `Pulse/Nexus — Ramon Dias`; Header nav casePage → `/{locale}#…`; 404 `/pt/projects/invalid-slug`.  
- Evidências: métricas CDP acima; screenshots `case-nexus-en-320.png` / `case-pulse-pt-1440.png` (browser); snapshot a11y EN Nexus + PT Pulse; SSOT `91ca9ee99589a10381055b6a6aaf906457c3f0ae`; prod local `yarn start --port 3285`.  
- Limitações: galeria de imagens de produto fora do escopo (copy Lovable); SEO OG/locale completo = TASK-029; screenshot tool viewport ocasionalmente ≠ Emulation (CDP = evidência primária); sem pixel-diff vs baselines PNG; sem commit (ciclo automático).  
- Revisão ou commit de referência: `docs/development/reviews/TASK-027.md` (DONE) — hashes via `/gcp`

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-05
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-027.md
- Commits: `3ea2f35` (feat), `22fa57a` (docs review), `04783b0` (docs hashes), `6cf2659` (docs progresso)
- Pendências: nenhuma

---

## Fase 6 — Comportamentos

### TASK-028 — Scroll reveal e animações hero

**Status:** DONE  
**Fase:** 6  
**Prioridade:** P1  
**Complexidade:** M  
**Tipo:** FEATURE  
**Dependências:** TASK-019, TASK-020, TASK-021, TASK-022, TASK-023, TASK-024, TASK-025, TASK-026  
**Requisitos relacionados:** LOV-UX-007, LOV-UX-008, LOV-TOKEN-060

#### Objetivo

Reproduzir `data-reveal` + animações de entrada do hero; respeitar reduced motion.

#### Escopo

Hook equivalente a `use-scroll-reveal`; CSS de motion já nos tokens/estilos.

#### Fora do escopo

Novas animações não presentes no Lovable.

#### Cursor Rules aplicáveis

`18-lovable-design-fidelity.mdc`, `11-accessibility.mdc`, `05-react.mdc`

#### Critérios

- [x] Reveal ao scroll  
- [x] Hero entry com delays  
- [x] `prefers-reduced-motion` desliga motion  

#### Definition of Done

Review comportamental + a11y motion.

#### Registro de implementação

- Agente: Developer Agent (task-cycle)
- Data: 2026-12-05
- Arquivos alterados: `src/hooks/use-scroll-reveal.ts`, `src/components/layout/scroll-reveal-main.tsx`, `src/components/layout/portfolio-shell.tsx`, `src/styles/motion.css`, `src/app/globals.css`, `src/features/home/components/hero.tsx`, `src/features/home/components/stack.tsx` (comentário), `src/styles/hero.css`, `src/styles/{projects,experience,stack,ai,skills,about,contact}.css` (comentários), `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Portou `use-scroll-reveal` + CSS `data-reveal`/hero entry do Lovable @ `91ca9ee…`; client boundary só em `main`; reduced motion desliga attributes e animações.
- Decisões técnicas: hook + `ScrollRevealMain` client leaf (shell Server); tokens `--reveal-*` existentes; `motion.css` mobile-first para offsets about/timeline (≤600 → ±16px; ≥601 → ±32px); hero entry sob `prefers-reduced-motion: no-preference` + override reduce (parity Lovable + `base.css`).
- Verificações executadas: Lovable MCP `get_project` + `read_file`/`grep_files` hook+CSS @ `91ca9ee…`; `yarn lint`; `yarn build`; CDP Runtime.evaluate em `http://127.0.0.1:3320/pt` (motion on + scroll full-page + `Emulation.setEmulatedMedia` reduce).
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack). Motion: hero `editorial-entry` (2º child delay 80ms); monogram `identity-entry` 180ms; orbit `orbit-entry` 280ms; 35 `[data-reveal=pending]` below fold (todos os seletores Lovable); após scroll completo → pending 0 / visible 35 (stagger delay `1`/`2` em project/tech items). Reduce: `matchMedia` true; `data-reveal` attrs 0; hero/monogram `animation: none`; project opacity 1 / transition none.
- Evidências: métricas CDP acima; SSOT commit `91ca9ee99589a10381055b6a6aaf906457c3f0ae`.
- Limitações: evidência em viewport do browser tool (não matriz completa 320–1920); sem pixel-diff vs Lovable preview; focus-within reveal não exercitado via teclado neste ciclo (CSS parity presente).
- Revisão ou commit de referência: `docs/development/reviews/TASK-028.md` (DONE) — `86b0e00`, `c4b41da`, `e5ed9bc`

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-05
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-028.md
- Revisão ou commit validado: `86b0e00` (animation), `c4b41da` (docs review), `e5ed9bc` (docs hashes)
- Pendências: nenhuma

---

## Fase 7 — Qualidade

### TASK-029 — SEO metadata bilíngue

**Status:** DONE  
**Fase:** 7  
**Prioridade:** P1  
**Complexidade:** S  
**Tipo:** FEATURE  
**Dependências:** TASK-014, TASK-027  
**Requisitos relacionados:** TECH-011

#### Objetivo

Metadata API parity com `portfolioHead` (títulos, descriptions, og, locale, noindex cases).

#### Escopo / Fora

Só metadata/SEO técnico; sem inventar OG images se Lovable não define.

#### Cursor Rules aplicáveis

`10-seo.mdc`, `04-nextjs.mdc`, `18-lovable-design-fidelity.mdc`

#### Critérios

- [x] PT/EN descriptions corretas  
- [x] Cases `noindex, follow`  

#### Definition of Done

Review inspeciona head das rotas.

#### Checklist de implementação

- [x] Helper `createPortfolioMetadata` mapeia `portfolioHead` → Next Metadata API  
- [x] `/` usa portfolioHead PT + title override Lovable index  
- [x] `/pt` e `/en` usam `portfolioHead(locale)` via `generateMetadata`  
- [x] Cases usam `portfolioHead(..., true)` + overrides title/description + `noindex, follow`  
- [x] Sem `og:image` / `twitter:image` inventados  
- [x] `yarn lint` + `yarn build` OK  
- [x] Evidência de `<head>` via curl/Python nas rotas  

#### Registro de implementação

- Agente: Developer Agent (task-cycle)  
- Data: 2026-12-05  
- Arquivos alterados: `src/lib/portfolio-metadata.ts`, `src/app/page.tsx`, `src/app/[locale]/page.tsx`, `src/app/[locale]/projects/[slug]/page.tsx`, `src/config/site.ts`, `src/content/metadata.ts` (comentário SSOT), `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`  
- Resumo: Conectou a Metadata API do Next ao SSOT `portfolioHead` (Lovable @ `91ca9ee…`) para home PT/EN, `/` com title override e cases com overrides + robots noindex.  
- Decisões técnicas: Mapper em `src/lib/portfolio-metadata.ts` (sem Next em `src/content`); root layout/`siteConfig` permanece scaffold `__root`; cases reutilizam o mapper (parity do map Lovable); twitter title/description espelham OG (Next Metadata; Lovable só define `twitter:card`); sem OG images.  
- Verificações executadas: Lovable MCP `get_project` + `read_file`/`grep_files` (`metadata.ts`, `index.tsx`, `pt.tsx`, `en.tsx`, `$locale.projects.$slug.tsx`, `__root.tsx`) @ `91ca9ee…`; docs Next `generate-metadata.md`; `yarn lint`; `yarn build`; inspeção de `<head>` em `yarn start --port 3342`  
- Resultados: lint exit 0; build exit 0 (Next 16.5.0 Turbopack); heads alinhados ao Lovable  
- Evidências (prod `http://127.0.0.1:3342`):  
  - `/` — title `Ramon Dias — Portfólio de Engenharia Mobile`; description PT portfolioHead; `og:locale=pt_BR`; sem robots  
  - `/pt` — title `Ramon Dias — Desenvolvimento Mobile e Engenharia de Software`; description PT; `og:locale=pt_BR`  
  - `/en` — title `Ramon Dias — Mobile Developer & Software Engineering`; description EN; `og:locale=en_US`  
  - `/pt/projects/mobile` — title `Pulse — Ramon Dias`; description Pulse PT; `robots=noindex, follow`; `og:locale=pt_BR`  
  - `/en/projects/engineering` — title `Nexus — Ramon Dias`; description Nexus EN; `robots=noindex, follow`; `og:locale=en_US`  
  - Todos: `og:type=website`, `twitter:card=summary_large_image`; sem og/twitter image  
- Limitações: sitemap/robots.txt fora do escopo; sem comparação HTTP vs preview Lovable autenticado; root `/` description = portfolioHead PT (como Lovable index), não o scaffold `__root`
- Revisão ou commit de referência: `docs/development/reviews/TASK-029.md` (DONE) — `0b6103e`, `7e17967`, `da0c26b`

#### Registro de revisão

- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-05
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-029.md
- Revisão ou commit validado: `0b6103e` (seo), `7e17967` (docs review), `da0c26b` (docs hashes)
- Pendências: Nenhuma

---

### TASK-030 — Acessibilidade

**Status:** IN_PROGRESS  
**Fase:** 7  
**Prioridade:** P1  
**Complexidade:** M  
**Tipo:** TEST  
**Dependências:** TASK-015, TASK-016, TASK-017, TASK-019, TASK-020, TASK-021, TASK-022, TASK-023, TASK-024, TASK-025, TASK-026, TASK-027  
**Requisitos relacionados:** LOV-UX-003, contraste temas

#### Objetivo

Auditoria a11y WCAG 2.2 AA pragmática: teclado, foco, labels, contraste light/dark, skip link.

#### Escopo

Correções sem redesign; mudanças visuais necessárias → documentar.

#### Cursor Rules aplicáveis

`11-accessibility.mdc`, `18-lovable-design-fidelity.mdc`

#### Critérios

- [ ] Navegação teclado completa  
- [ ] Contraste OK nos temas  
- [ ] Divergências visuais por a11y comunicadas  
- [ ] Reflow ≥320 CSS px; texto 200% / zoom sem perda de função essencial  
- [ ] Zoom do usuário não desabilitado  
- [ ] Áreas de interação adequadas no mobile  

#### Cursor Rules aplicáveis (extra)

`21-responsive-design.mdc`

#### Definition of Done

Review confirma checklist a11y.

#### Registros

Template ao final.

---

### TASK-031 — Performance imagens e fontes

**Status:** PENDING  
**Fase:** 7  
**Prioridade:** P2  
**Complexidade:** S  
**Tipo:** REFACTOR  
**Dependências:** TASK-007, TASK-010, TASK-019, TASK-020, TASK-022  
**Requisitos relacionados:** performance rules

#### Objetivo

Otimizar fontes/imagens sem regressão visual (LCP/CLS).

#### Escopo

`next/font` já aplicado; `next/image` onde aplicável; sizes/prioridade hero assets.

#### Fora do escopo

CDN novas; lazy agressivo que quebre LCP do hero.

#### Cursor Rules aplicáveis

`09-performance.mdc`, `18-lovable-design-fidelity.mdc`

#### Critérios

- [ ] Sem FOIT/FOUT grave  
- [ ] Visual inalterado  

#### Definition of Done

Review + build.

#### Registros

Template ao final.

---

## Fase 8 — Validação final

### TASK-032 — Validação visual e responsiva final

**Status:** PENDING  
**Fase:** 8  
**Prioridade:** P0  
**Complexidade:** L  
**Tipo:** VALIDATION  
**Dependências:** TASK-028, TASK-029, TASK-030, TASK-031, TASK-033, TASK-034  
**Requisitos relacionados:** cobertura total LOV-*; TECH-013; TECH-015

#### Objetivo

Validação integral Next vs Lovable (commit SSOT): fidelidade visual + DoD responsivo (regra `21`); light/dark; fluxos nav, locale, cases, mailto.

#### Pré-condições

TASK-003 DONE ou método alternativo documentado para baselines. TASK-033/034 DONE (mapa de breakpoints + tokens).

#### Escopo

Comparações, checklist de requisitos, auditoria responsiva final, relatório `reviews/TASK-032.md`.

#### Fora do escopo

Novas features; instalar Playwright sem autorização (usar TASK-035 se aprovada).

#### Cursor Rules aplicáveis

`13-testing.mdc`, `18-lovable-design-fidelity.mdc`, `19-task-workflow.mdc`, `01-architecture.mdc`, `21-responsive-design.mdc`, `11-accessibility.mdc`

#### Matriz mínima obrigatória (CSS px)

320×568, 360×640, 375×667, 390×844, 600×800, 768×1024, 800 (largura), 1024×768, 1100, 1280×720, 1440×900, 1600, 1920×1080, 2560×1080 (ultrawide), 3840×2160 (smoke 4K: container/max-width/legibilidade).

#### Critérios de aceite

- [ ] Sem divergências visuais relevantes injustificadas  
- [ ] Fluxos principais OK  
- [ ] Tokens/reuso verificados  
- [ ] Sem overflow horizontal involuntário nas larguras testadas  
- [ ] Breakpoints Lovable (360/600/800/1100/1600) + intermediários validados  
- [ ] Ultrawide/4K: conteúdo com max-width adequado (sem “esticar” indefinidamente)  
- [ ] Light e dark nas viewports representativas  
- [ ] Relatório com evidências + lista explícita do **não** testado  

#### Definition of Done

Reviewer APPROVED com evidências anexadas/linkadas; DoD responsivo da regra `21` atendido no escopo.

#### Registros

Template ao final + relatório dedicado.

---

### TASK-033 — Auditoria responsiva do Lovable

**Status:** DONE  
**Fase:** 0 — Preparação  
**Prioridade:** P0  
**Complexidade:** M  
**Tipo:** VALIDATION  
**Dependências:** NONE  
**Requisitos relacionados:** LOV-UX-020, TECH-015, LOV-TOKEN-051–053

#### Objetivo

Documentar o comportamento responsivo oficial do Lovable: breakpoints, mudanças de layout/tipo/espaço, nav, gaps e problemas (overflow/a11y) — base para tokens e implementação.

#### Escopo

- Inventário das media queries e efeitos (completar §8 da auditoria).  
- Mapa viewport → mudança estrutural (hero, grids, header, about, AI…).  
- Problemas de responsividade no protótipo (se houver) + correções propostas sem redesenho.  
- Decisões para larguras sem referência Lovable (derivação documentada).  
- Atualizar `LOVABLE-AUDIT.md` (seção responsiva) e referenciar neste backlog.

#### Fora do escopo

Implementar UI Next; alterar o Lovable; inventar novos layouts.

#### Cursor Rules aplicáveis

`18-lovable-design-fidelity.mdc`, `21-responsive-design.mdc`, `13-testing.mdc`, `19-task-workflow.mdc`

#### Critérios de aceite

- [x] Tabela breakpoint → comportamentos confirmada/atualizada  
- [x] Problemas Lovable registrados (ou “nenhum identificado” com método)  
- [x] Recomendações de mapeamento Tailwind/`--breakpoint-*`  
- [x] Viewports efetivamente inspecionadas listadas (CSS vs preview)

#### Definition of Done

Reviewer confirma que a auditoria é utilizável como SSOT responsivo para TASK-034+.

#### Registro de implementação

- Agente: Developer Agent (task-cycle, ciclo 1)  
- Data: 2026-12-05  
- Arquivos alterados: `docs/development/LOVABLE-AUDIT.md` (§8 SSOT + LOV-TOKEN-051–053 + TECH-015 + limitações), `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`  
- Resumo: Completou inventário de 10 MQs em `styles.css` @ `91ca9ee…`; mapa estrutural por faixa/seção; derivações 320/375/768/1024/1440/1920; recomendação `--breakpoint-xs|sm|md|lg|xl` (360/600/800/1100/1600) sem alias Tailwind nativo; registrou LOV-RESP-001–004; CDP overflow limpo nas larguras oficiais.  
- Decisões técnicas: SSOT = MQs Lovable (não inventar 320/768 como breakpoints); Next mobile-first invertendo faixas; nav Sheet em **800** (não 768).  
- Verificações executadas: MCP `get_project` + `read_file`/`grep_files` styles+header; CDP Emulation+evaluate 320→1920; baselines PNG 375/768/1440 L+D + hero MCP.  
- Resultados: auditoria §8 utilizável para TASK-034; sem overflow bloqueante.  
- Evidências: `LOVABLE-AUDIT.md` §8.1–8.7; baselines em `docs/development/baselines/`.  
- Limitações: CDP light-only; PNG ideais 320/390/800/1100/1600 pendentes; sem landscape/zoom/font-size SO.  
- Revisão: `docs/development/reviews/TASK-033.md` (DONE, tentativa 1)  
- Commits: `0e07f176702be2e947579747ad6b8f16f864ff7e` (auditoria); `89cf11e062989ea488930188d853d68d21a6e713` (aprovação); `72bed08ffb2ba3be9b14b859db25b99fe204d40b` (hashes)

---

### TASK-034 — Responsive Design Tokens e breakpoints

**Status:** DONE  
**Fase:** 2 — Design System  
**Prioridade:** P0  
**Complexidade:** M  
**Tipo:** FOUNDATION  
**Dependências:** TASK-006, TASK-033  
**Requisitos relacionados:** TECH-015, LOV-TOKEN-051–053

#### Objetivo

Centralizar breakpoints e tokens de layout responsivo (gutter, max-widths, section spacing/gap, grid-gap, header-height, fluid type/spacing quando derivados do Lovable) e expor ao Tailwind v4.

#### Escopo

- `--breakpoint-*` alinhados ao Lovable (+ Tailwind nativos só se equivalentes).  
- Arquivo dedicado ou módulo coeso (ex. `src/styles/tokens/responsive.css`) sem duplicar spacing/typography.  
- Utilitários semânticos (`px-gutter`, `py-section`, `gap-grid`…) via `@theme`.  
- Documentar fluid vs fixo (quando `clamp` entra).

#### Fora do escopo

Componentes de seção; mudar identidade; instalar deps.

#### Cursor Rules aplicáveis

`15-design-tokens.mdc`, `07-tailwind-design-system.mdc`, `21-responsive-design.mdc`, `18-lovable-design-fidelity.mdc`

#### Critérios de aceite

- [x] Breakpoints Lovable centralizados (sem MQ arbitrárias espalhadas)  
- [x] Tokens de layout consumíveis por Container/Section  
- [x] Valores = Lovable ou derivados documentados na TASK-033  
- [x] Smoke: página mínima em 320 e 1920 sem overflow  

#### Definition of Done

Review independente dos valores vs auditoria + namespaces Tailwind.

#### Registros

### Registro de implementação
- Agente: Developer Agent (task-cycle)
- Data: 2026-12-04
- Arquivos alterados: `src/styles/tokens/responsive.css` (novo), `src/styles/tokens.css`, `src/styles/theme.css`, `src/styles/brand.css`, `src/app/globals.css`, `docs/development/TASKS.md`, `.cursor/workflow/handoff.json`
- Resumo: Centralizou `--breakpoint-xs|sm|md|lg|xl` (360/600/800/1100/1600) e tokens de layout responsivos mobile-first; expôs utilitários `@theme` (`px-gutter`, `py-section`, `gap-grid`, `gap-split`, `gap-nav`, `h-header`); documentou fixed vs fluid (sem clamp — Lovable stepped).
- Decisões técnicas: SSOT §8.5 — **não** aliasar defaults TW 768/1024; overrides via `min-width` rem; ownership dos layout steps em `tokens/responsive.css` (sem duplicar tipografia/spacing de `tokens.css`); wordmark compact via token (removida MQ local de `brand.css`); `--grid-gap` = `.project-grid`, `--split-gap` = `.split-section`, `--nav-gap` = `.desktop-nav`.
- Verificações executadas: `yarn lint`; `yarn build`; smoke CDP `/pt` em 320/601/801/1101/1920 (tokens + overflow).
- Resultados: lint OK; build OK; overflow=false em 320 e 1920; tokens batem com §8.2 (ex.: 320→gutter 18/header 73/section 55; 1920→48/88/86/split 90/nav 30).
- Evidências: CDP `scrollWidth === clientWidth` (320, 1920); ladder 601→24/73/64; 801→48/88/86/nav 20/split 45; 1101→nav 30/split 90.
- Limitações: tipografia hero/section h1–h2 ainda não tokenizada (escopo de seções TASK-012/019); smoke na página stub i18n (sem Container/Section reais); `2xl` TW default permanece sem uso estrutural; sem Playwright (TASK-035).
- Revisão ou commit de referência: `96d8fec` (código); docs/aprovação via Reviewer `/gcp`

### Registro de revisão
- Agente revisor: Reviewer Agent (task-cycle, sessão independente)
- Data: 2026-12-04
- Tentativa de revisão: 1
- Resultado: DONE
- Relatório: docs/development/reviews/TASK-034.md
- Revisão ou commit validado: `96d8fec` + `3d17978` + `3159145` (valores §8.2 + CSS Lovable `91ca9ee…` + `@theme`; lint/build/smoke CDP 320–1920)
- Pendências: nenhuma (obs. 1px boundary @360; TECH-015 permanece PARTIAL até UI/DoD)

---

### TASK-035 — Infraestrutura de testes responsivos

**Status:** PENDING  
**Fase:** 7 — Qualidade  
**Prioridade:** P2  
**Complexidade:** M  
**Tipo:** FOUNDATION  
**Dependências:** TASK-001  
**Requisitos relacionados:** TECH-015

#### Objetivo

Quando autorizado: configurar Playwright (ou equivalente) para smoke responsivo — overflow horizontal, viewports-chave, regressão visual opcional.

#### Escopo

- Autorização explícita de deps/tooling.  
- Suite mínima: 320 / breakpoints Lovable / 1440 / 1920; assert `scrollWidth ≤ clientWidth + 1` no documento.  
- Hooks para screenshots vs baselines quando TASK-003 existir.  
- Documentar como rodar; não bloquear o caminho crítico se não autorizado.

#### Fora do escopo

Cobrir 100% da matriz a cada PR; instalar sem autorização.

#### Cursor Rules aplicáveis

`13-testing.mdc`, `21-responsive-design.mdc`, `19-task-workflow.mdc`

#### Critérios de aceite

- [ ] Autorização registrada **ou** tarefa `BLOCKED` com motivo  
- [ ] Se instalado: script(s) documentados no `package.json`  
- [ ] Pelo menos um teste de overflow + um viewport smoke passando no scaffold/app atual  

#### Definition of Done

Reviewer confirma infra útil e proporcional; sem deps clandestinas.

#### Registros

Template ao final.

---

## Histórico

| Data | Evento |
|---|---|
| 2026-12-04 | Planner criou auditoria + backlog inicial (32 tarefas) + regra `19-task-workflow` |
| 2026-12-04 | Planner: regra `21-responsive-design` + integração nas rules; TASK-033–035; critérios responsivos em UI/DoD |
| 2026-12-04 | Developer: TASK-001 deps de fundação instaladas; IMP-001 resolvido; status READY_FOR_REVIEW |
| 2026-12-04 | Reviewer: TASK-001 aprovada (DONE); lint/build reexecutados; relatório em reviews/TASK-001.md |
| 2026-12-04 | Developer: TASK-002 exportou SVGs oficiais; IMP-002/DEC-002 resolvidos; status READY_FOR_REVIEW |
| 2026-12-04 | Reviewer: TASK-002 aprovada (DONE); parity `/__l5e`+MCP reexecutada; relatório em reviews/TASK-002.md |
| 2026-12-04 | Developer: TASK-003 baselines MCP + procedimento auth-bridge; IMP-003 residual; status READY_FOR_REVIEW |
| 2026-12-04 | Reviewer: TASK-003 BLOCKED (DoD: regressão multi-viewport não viável sem PNGs 375/768/1440); relatório reviews/TASK-003.md; sem `/gcp` |
| 2026-12-05 | Developer: TASK-003 ciclo 2 — URL pública + PNGs light/dark 375/768/1440; IMP-003 resolvido; status READY_FOR_REVIEW; sem commit |
| 2026-12-05 | Reviewer: TASK-003 DONE (tentativa 2); REV-001/002 cleared; DoD PASS; reviews/TASK-003.md; `/gcp` |
| 2026-12-04 | Developer: TASK-004 migrou App Router para `src/` + pastas Feature-Based + alias `@/*`; status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-004 DONE (tentativa 1); estrutura + lint/build OK; reviews/TASK-004.md; TECH-001 → RESOLVED; `/gcp` |
| 2026-12-04 | Developer: TASK-005 inicializou shadcn/ui (new-york, CSS vars, `cn()`); status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-005 DONE (tentativa 1); components.json/cn/lint/build OK; sem UI prematura; reviews/TASK-005.md; TECH-002 parcial; `/gcp` |
| 2026-12-04 | Developer: TASK-007 fontes oficiais via `next/font` (Inter / Space Grotesk / JetBrains Mono); Geist removido; status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-007 DONE (tentativa 1); fonts.ts SSOT + layout/theme; Geist/CDN ausentes; LOV-TOKEN-010–014 OK; lint/build OK; reviews/TASK-007.md; TECH-004 → RESOLVED; `/gcp` |
| 2026-12-04 | Developer: TASK-008 ThemeProvider (next-themes) + anti-FOUC `ramon-theme`/`.dark`; status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-008 DONE (tentativa 1); parity LOV-UX-004 vs Lovable SSOT; layout Server; lint/build OK; reviews/TASK-008.md; TECH-005 parcial (toggle → TASK-016); `/gcp` |
| 2026-12-04 | Developer: TASK-009 Button + Sheet (CVA/Slot/Dialog; CTA lg 48px; radius md 6px); deps cn/radix-ui CLI revertidas; status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-009 DONE (tentativa 1); parity Lovable Button/Sheet @ 91ca9ee…; tokens/a11y/lint/build OK; reviews/TASK-009.md; TECH-002 → RESOLVED; `/gcp` |
| 2026-12-04 | Developer: TASK-010 Brand + favicon oficiais (`--logo-filter`, metadata SVG); status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-010 DONE (tentativa 1); parity Brand/favicon vs Lovable @ 91ca9ee…; logo-filter + lint/build OK; reviews/TASK-010.md; `/gcp` |
| 2026-12-04 | Developer: TASK-011 camada de conteúdo bilíngue (`src/content` portfolio/projects/metadata); parity Lovable SSOT; status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Developer: TASK-014 rotas i18n App Router (`/`, `/pt`, `/en`, cases) + preferência `ramon-locale`; status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-014 DONE (tentativa 1); rotas LOV-UI-001–005 + ramon-locale; notFound; lint/build/smoke OK; reviews/TASK-014.md; `/gcp` |
| 2026-12-05 | Developer: TASK-033 auditoria responsiva Lovable (§8 SSOT, MQs 360/600/800/1100/1600, CDP, mapeamento `--breakpoint-*`); status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-033 DONE (tentativa 1); MQ CSS MCP + CDP URL pública reexecutados; SSOT §8 OK para TASK-034+; reviews/TASK-033.md; `/gcp` |
| 2026-12-04 | Developer: TASK-034 responsive tokens + breakpoints (`tokens/responsive.css`, `@theme` xs–xl Lovable); status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-034 DONE (tentativa 1); breakpoints 360/600/800/1100/1600 + tokens layout vs §8; lint/build/smoke OK; reviews/TASK-034.md; `/gcp` |
| 2026-12-04 | Developer: TASK-012 Container / Section / Heading + layout.css tokens; smoke CDP 320–1920; status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-012 DONE (tentativa 1); parity Lovable Container/Section/Heading @ 91ca9ee…; tokens TASK-034; lint/build/CDP 320–1920 OK; reviews/TASK-012.md; `/gcp` |
| 2026-12-04 | Developer: TASK-015 Header responsivo (sticky/nav/Sheet/skip/observer + PreferencesSlot); status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-015 DONE (tentativa 1); parity Header vs Lovable @ 91ca9ee…; tokens 73/88; Sheet/skip/observer; lint/build/CDP 320–1440 OK; reviews/TASK-015.md; `/gcp` |
| 2026-12-04 | Developer: TASK-013 PendingButton compartilhado (toggle `role=status`, CSS intrínseco); status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-013 DONE (tentativa 1); parity PendingButton vs Lovable @ 91ca9ee…; role=status/a11y/tokens; lint/build OK; reviews/TASK-013.md; `/gcp` |
| 2026-12-04 | Developer: TASK-016 Preferences (PT/EN + tema sol/lua; ramon-locale + ThemeProvider); status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-016 DONE (tentativa 1); parity Preferences vs Lovable @ 91ca9ee…; ramon-locale/theme; lint/build/smoke OK; reviews/TASK-016.md; TECH-005 → RESOLVED; `/gcp` |
| 2026-12-04 | Developer: TASK-017 Footer (Brand + rights/top bilíngue + `#main`; wrap ≤600; shell/cases); status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-017 DONE (tentativa 1); parity Footer vs Lovable @ 91ca9ee…; LOV-UI-022/UX-012; lint/build/CDP 320–1440 OK; reviews/TASK-017.md; `/gcp` |
| 2026-12-04 | Developer: TASK-018 root layout composição global (document shell vs `__root`; metadata scaffold; Server+ThemeProvider); status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-018 DONE (tentativa 1); parity `__root` @ 91ca9ee…; Server+ThemeProvider; metadata scaffold; Instant Nav; lint/build/CDP OK; reviews/TASK-018.md; `/gcp` |
| 2026-12-04 | Developer: TASK-019 Hero Section (feature home, identity-scene, CTAs/social pending, hero.css, shell wiring); status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-019 DONE (tentativa 1); parity Hero vs Lovable @ 91ca9ee…; CDP 320–1600; lint/build OK; reviews/TASK-019.md; `/gcp` |
| 2026-12-04 | Developer: TASK-020 Projects Section (grid Pulse/Nexus, CSS illustrations, shell wiring); status READY_FOR_REVIEW; sem commit |
| 2026-12-04 | Reviewer: TASK-020 DONE (tentativa 1); parity Projects vs Lovable @ 91ca9ee…; CDP 320/600/800/1440/1920; lint/build OK; reviews/TASK-020.md; `/gcp` |
| 2026-12-04 | Developer: TASK-021 Experience Section (split/timeline/details, experience.css, shell wiring); status READY_FOR_REVIEW; sem commit |
| 2026-12-05 | Reviewer: TASK-021 DONE — Experience fiel ao Lovable @ 91ca9ee…; lint/build/CDP OK; review `docs/development/reviews/TASK-021.md`; `/gcp` |
| 2026-12-05 | Developer: TASK-022 Stack Section (core grid/tags/ícones oficiais, stack.css, shell wiring); status READY_FOR_REVIEW; sem commit |
| 2026-12-05 | Reviewer: TASK-022 DONE — Stack fiel ao Lovable @ 91ca9ee…; lint/build/CDP OK; review `docs/development/reviews/TASK-022.md`; `/gcp` |
| 2026-12-05 | Developer: TASK-026 Contact Section (mailto CTA + e-mail + PendingButton LinkedIn/GitHub; contact-band; sem form); status READY_FOR_REVIEW; sem commit |
| 2026-12-05 | Reviewer: TASK-026 DONE (tentativa 1); Contact fiel ao Lovable @ 91ca9ee… (mailto, contact-band, pending socials, sem form); lint/build/CDP 320–1440 OK; reviews/TASK-026.md; `/gcp` |
| 2026-12-05 | Developer: TASK-027 páginas de case study Pulse/Nexus (seções, stack tags, voltar, noindex); status READY_FOR_REVIEW; sem commit |
| 2026-12-05 | Reviewer: TASK-027 DONE (tentativa 1); cases Pulse/Nexus fiéis ao Lovable @ 91ca9ee… (seções, stack, back, casePage, noindex, 404); lint/build/CDP 320–1920 OK; reviews/TASK-027.md; `/gcp` |
| 2026-12-05 | Developer: TASK-028 scroll reveal + animações hero (`use-scroll-reveal`, motion.css, reduced-motion); status READY_FOR_REVIEW; sem commit |
| 2026-12-05 | Reviewer: TASK-028 DONE (tentativa 1); data-reveal + hero entry fiéis ao Lovable @ 91ca9ee…; reduced-motion OK; lint/build/CDP OK; reviews/TASK-028.md; `/gcp` |
| 2026-12-05 | Developer: TASK-029 SEO metadata bilíngue (`portfolioHead` → Metadata API; `/` `/pt` `/en` + cases noindex); status READY_FOR_REVIEW; sem commit |
| 2026-12-05 | Reviewer: TASK-029 DONE (tentativa 1); parity portfolioHead @ 91ca9ee…; lint/build/head :3345 OK; reviews/TASK-029.md; `/gcp` |

---


## Template de registro (obrigatório ao executar)

```text
### Registro de implementação
- Agente:
- Data:
- Arquivos alterados:
- Resumo:
- Decisões técnicas:
- Verificações executadas:
- Resultados:
- Evidências:
- Limitações:
- Revisão ou commit de referência:

### Registro de revisão
- Agente revisor:
- Data:
- Tentativa de revisão:
- Resultado:
- Relatório: docs/development/reviews/TASK-XXX.md
- Revisão ou commit validado:
- Pendências:
```
