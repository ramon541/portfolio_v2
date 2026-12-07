# Validação visual + responsiva final — TASK-032

**Data:** 2026-12-07  
**Branch:** `rewrite-v2`  
**Next:** produção local `yarn build` + `next start :4320`  
**SSOT Lovable:** commit `ba27f72172ee447ce09385c1d19ffcbc7da4e7be` · Project ID `cd23562f-96e5-4679-b5cb-da6622de5e54`  
**Kit:** `ramon-brand-kit-v1` · light `#F7F7F7`/`#0369A1` · dark `#101010`/`#22D3EE`  
**Matriz responsiva:** [LOVABLE-RESP.md](./LOVABLE-RESP.md)  
**Baselines:** [baselines/](./baselines/) · evidências [baselines/evidence/task-032/](./baselines/evidence/task-032/)

> **Não alegar pixel-perfect.** Preview Lovable anônimo → HTTP **401**; app publicado → **404** (**IMP-V2-001**). Comparação visual direta CDP Lovable↔Next **indisponível**. Referência oficial disponível: `baselines/light/hero-mcp-official.png` (MCP, light desktop PT). Matriz abaixo = **Next interim** alinhado ao SSOT estrutural/tokens.

---

## 1. Método

| Item | Valor |
|---|---|
| Runtime | Chromium headless `chromium-1255` + Playwright `playwright-core` |
| Emulation | viewport CSS real + `deviceScaleFactor: 1` |
| Screenshot | `page.screenshot` (surface real — anti-tile) |
| Tema | `localStorage ramon-theme` + `data-theme` / classe `dark` |
| Anti-tile | mse esquerda 566 vs 566–1132 ≫ 0 em capturas ≥1440 |
| Artefatos | gravados `install -m 444` após validação em `/tmp` |

### Cobertura executada

| Eixo | Valores |
|---|---|
| Páginas | home `/pt` `/en` · cases CineMap · Terra Valor (PT/EN) |
| Temas | light · dark |
| Viewports chave | **320×720**, **375×812**, **390×844**, **768×1024**, **1440×900**, **1920×1080** |
| Checks totais | **56** combinações rota×tema×viewport (ver `matrix-results.json`) |
| Capturas PNG | 26+ instaladas em `baselines/light|dark` |

---

## 2. Critério: overflow / overlap

| Check | Resultado | Evidência |
|---|---|---|
| `documentElement.scrollWidth > clientWidth` | **0/56** com overflow-X | `matrix-results.json` → `overflowXAny: []` |
| Overlaps AABB entre header/sections/footer/hero/cases | **nenhum** | `layout-probes.json` |
| Offenders `getBoundingClientRect` past edge | 8 hits em **320** | Falso positivo: link `.desktop-nav a` (“Contato”) com `visibility: hidden` + pai `overflow: hidden` (nav colapsada). `scrollWidth === clientWidth` |
| Tipografia mínima | ≥ **12px** em todos os checks | `minFontPx` |
| Container @1920 | `max-width: 1200px`, largura efetiva 1200, gutter 48 | probe 1920 |

**Conclusão overflow/overlap:** PASS — sem correção de produto necessária neste ciclo.

---

## 3. Paridade estrutural vs LOV-RESP / kit

Medições CDP home PT light (amostra):

| Viewport | Gutter (`paddingLeft`) | Hero cols | Hero art H | CTAs | Nav |
|---|---|---|---|---|---|
| 320 (≤389) | **16px** | 1 col | **112px** + overflow hidden | full-width (~288) | menu visível; desktop nav hidden |
| 390 (≤767) | **20px** | 1 col | **128px** | intrínsecos (não 100%) | menu + Evolution Lines 340×280 / right -24 / top -64 |
| 768 | **32px** | 2 cols (~3fr/2fr) | **380px** | intrínsecos | nav desktop; menu `display:none` |
| 1440 (≥1200) | **48px** | **616 / 440** (~7/5) | **460px** | intrínsecos | nav desktop |
| 1920 | **48px** · max **1200** | 616 / 440 | 460px | — | conteúdo não estica |

| Tema | `background` | `--primary` / `--accent-text` |
|---|---|---|
| light | `rgb(247,247,247)` = `#F7F7F7` | `#0369a1` |
| dark | `rgb(16,16,16)` = `#101010` | `#22d3ee` |

| Locale | Evidência |
|---|---|
| PT | copy/nav PT (`Projetos`, `Conheça meus projetos`, …) · `lang=pt-BR` |
| EN | copy/nav EN (`Projects`, `Explore my work`, …) · `lang=en` · baseline `w1440-en.png` |

| Cases | 390 | 1440 |
|---|---|---|
| CineMap / Terra Valor | stack; sem overflow | grid 12 cols; hero/cover OK; anti-tile mse@566 ≫ 0 |

`hero-scroll span` oculto em 320 (LOV-RESP-004) e visível em ≥390 — confirmado.

---

## 4. Divergências honestas (Next vs Lovable/kit)

| ID | Severidade | Descrição | Notas |
|---|---|---|---|
| DIV-032-001 | **Bloqueio de prova** | Preview Lovable **401**; publicado **404** — sem matriz CDP Lovable | **IMP-V2-001**; evidência `evidence/task-032/preview-401-headers.txt` |
| DIV-032-002 | Conteúdo / env | Link **WhatsApp** do hero (e CTA de contato) **ausente** sem `NEXT_PUBLIC_WHATSAPP_E164` | Presente no MCP official Lovable; Next renderiza só com env (DEC-V2-012 / IMP-V2-005 / TASK-034). **Não inventar número** |
| DIV-032-003 | Conteúdo | Canais LinkedIn/GitHub/e-mail/currículo = “Não configurado” | **IMP-V2-002**; esperado |
| DIV-032-004 | Conteúdo / mídia | Evidências reais de cases ausentes — mídia conceitual | **IMP-V2-003** |
| DIV-032-005 | Prova limitada | Única imagem oficial Lovable = light desktop MCP; **sem** dark/mobile/cases oficiais | Comparação pixel a pixel multi-viewport **não** possível |
| DIV-032-006 | Micro | Diff visual fino (kerning/antialias/subpixel) Next vs `hero-mcp-official` não quantificado | Estrutura/hierarquia/tokens alinhados por inspeção; sem claim pixel-perfect |
| DIV-032-007 | Observação | Experience/cargos “pending review” / placeholders honestos | **IMP-V2-004** — não é regressão visual de layout |

Nenhuma divergência de **layout overflow/overlap** corrigível sem redesenhar foi encontrada.

---

## 5. Baselines atualizadas (TASK-032)

Valores `identify` + `md5sum` no disco após install `0444` (conferir de novo na review).

### Matriz home (PT, salvo onde indicado)

| Arquivo | Dims | MD5 |
|---|---|---|
| `light/w320.png` | 320×720 | `9cf1beee112e5713b656db804bcf9a61` |
| `light/w375.png` | 375×812 | `f51f0963bed8ab38f0522f3a804ea16e` |
| `light/w390.png` | 390×844 | `4313c2d0f422907a9772e5e92d89029f` |
| `light/w768.png` | 768×1024 | `ac40e01b2bbc8b42d20fe4d063169841` |
| `light/w1440.png` | 1440×900 | `f6d8a5bba4b69b25ff386eb0e20c4823` |
| `light/w1920.png` | 1920×1080 | `54e629cfca188ea8a1240ebe59ef7993` |
| `light/w1440-en.png` | 1440×900 | `e0776ef3c78194463f9513076910eca8` |
| `dark/w320.png` | 320×720 | `864fe9ae2edd81134bd0bb8401e149a7` |
| `dark/w375.png` | 375×812 | `fbc5130de3ceb17d7ad24bc90517baf8` |
| `dark/w768.png` | 768×1024 | `b4395b9f1f001edce2448914fedc323b` |
| `dark/w1440.png` | 1440×900 | `1ef5d077f13c1df6220075910c5a34ed` |
| `dark/w390-en.png` | 390×844 | `21a41c9a1d2bce9078f9c89af8061923` |
| `light/hero-mcp-official.png` | 1920×1080 | `54c632915266ced75aa7a0176722306e` *(preservado)* |

### Cases (amostra)

| Arquivo | Dims | MD5 | mse@566 |
|---|---|---|---|
| `light/cinemap-1440.png` | 1440×900 | `f5718da18d4db69b37a98c7aee77d7df` | ≈ 891 |
| `dark/cinemap-1440.png` | 1440×900 | `1594b9154c2969581b44fd4fc253e151` | ≈ 992 |
| `light/terra-valor-1440.png` | 1440×900 | `fbb40b22e7aba3561b7d0d75599edc25` | ≈ 970 |
| `dark/terra-valor-1440.png` | 1440×900 | `82b275953fa8aef8d1464e92e0c84c34` | ≈ 1018 |
| `light/cinemap-390.png` | 390×844 | `3a14f1e7b25e627f306c2a064f4bf2e3` | — |
| `light/terra-valor-390.png` | 390×844 | `2b8066a9c1671a78cd3b8ef9a5d53c5f` | — |

Anti-tile home 1440: light mse≈**2104** · dark mse≈**2073**.

Inventário completo: `baselines/evidence/task-032/matrix-md5.txt`.

---

## 6. Verificações técnicas

| Check | Resultado |
|---|---|
| `yarn build` | OK (Next 16.5.0; exit 0) — `evidence/task-032/build.txt` |
| Matriz CDP | 56 checks; 0 overflow-X; 0 overlaps reais |
| Preview Lovable | HTTP 401 (reconfirmado 2026-12-07) |
| Publicado | HTTP 404 `project_not_found` |
| Correção de produto | Nenhuma (sem overflow/overlap óbvio) |

Lint: ver evidência do Developer em TASKS (ciclo 1).

---

## 7. Como o Reviewer valida (independente)

1. **Não** confiar só neste relatório — reabrir evidências e/ou reexecutar probes.
2. `identify` + `md5sum` vs tabela §5 **no disco**.
3. Anti-tile `w1440` / cases 1440: mse@566 ≫ 0.
4. Confirmar tokens light/dark e gutters LOV-RESP nas viewports 320/390/768/1440.
5. Confirmar PT/EN copy em home + ao menos um case.
6. Tratar DIV-032-001…007 como limitações conhecidas — **não** enfraquecer critério de overflow.
7. Evitar `browser_take_screenshot` IDE em 1440 (tile ~566) antes de medir baselines.

---

## 8. Veredito Developer (não é aprovação)

- Critérios overflow/overlap: **atendidos** com evidência CDP.
- Divergências: **listadas** (§4); nenhuma exige redesenho neste ciclo.
- DoD relatório + baselines: **entregue**.
- Pixel-perfect Lovable multi-viewport: **não reivindicado** (IMP-V2-001).

Status sugerido: `READY_FOR_REVIEW` → Reviewer independente.
