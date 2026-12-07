# Baselines visuais — rewrite-v2 (Lovable v2)

**Status:** matriz mínima capturada (TASK-003 ciclo 3) — origem **Next interim** + screenshot MCP oficial  
**Projeto:** Portfólio, Ramon Dias v2  
**Project ID:** `cd23562f-96e5-4679-b5cb-da6622de5e54`  
**Commit SSOT:** `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`  
**Preview Lovable:** https://id-preview--cd23562f-96e5-4679-b5cb-da6622de5e54.lovable.app  
**Editor:** https://lovable.dev/projects/cd23562f-96e5-4679-b5cb-da6622de5e54  
**Publicado:** não (`is_published: false`) — **IMP-V2-001**  
**Captura:** 2026-12-07 (Developer Agent, ciclo 3 — REV-001/002; REV-003 já ok no ciclo 2)

---

## Origem e método

| Fonte | Resultado | Uso |
|---|---|---|
| Preview Lovable (`id-preview--…`) anônimo | **HTTP 401** | Evidência `evidence/preview-401-headers.txt` |
| Preview Lovable / IDE `browser_take_screenshot` | Painel ~566×834; Emulation 1440 **tileia** no canvas | **Não usar** para matriz 768/1440 |
| Publicado (slug / project id `.lovable.app`) | **HTTP 404** `project_not_found` | Confirmado não publicado |
| MCP `get_project` → `latest_screenshot_url` | PNG 1920×1080 light desktop | `light/hero-mcp-official.png` (única evidência oficial Lovable) |
| Next.js production (`yarn start` `:3640` `/pt`) | Matriz light/dark 375×812 / 768×1024 / 1440×900 | Baselines **interim Next** para TASK-032 |

**Método da matriz Next:** Playwright `playwright-core` + Chromium headless (`chromium-1255`) + `Emulation.setDeviceMetricsOverride` + `Page.captureScreenshot` (`fromSurface: true`) + `localStorage ramon-theme` / `data-theme`. Temas: light `#F7F7F7` / `#0369a1`; dark `#101010` / `#22d3ee`. Anti-tile: mse `[0:566]` vs `[566:1132]` ≫ 0. Artefatos gravados mode `0444` após validação em `/tmp` (evitar overwrite IDE).

> **Importante:** a matriz `w{N}.png` **não** é captura do sandbox Lovable. É o Next alinhado ao SSOT visual. Não tratar como pixel-perfect proof do Lovable.

Baselines do ciclo v1: [`docs/archive/rewrite-v1/baselines/`](../../archive/rewrite-v1/baselines/) — **não** usar como SSOT.

---

## Inventário — matriz mínima (TASK-003)

Valores de **Dimensões** = `identify`; **MD5** = `md5sum` (conferidos no disco após captura ciclo 3).

| Viewport | Tema | Arquivo | Dimensões | MD5 |
|---|---|---|---|---|
| MCP official | light | [`light/hero-mcp-official.png`](./light/hero-mcp-official.png) | 1920×1080 | `54c632915266ced75aa7a0176722306e` |
| 375×812 | light | [`light/w375.png`](./light/w375.png) | 375×812 | `b34165be600dfe870a0f196e5c8636d6` |
| 768×1024 | light | [`light/w768.png`](./light/w768.png) | 768×1024 | `94c6503e12f609cf31a9caa4be4976eb` |
| 1440×900 | light | [`light/w1440.png`](./light/w1440.png) | 1440×900 | `17443ad884490d6d050713205213d4f4` |
| 375×812 | dark | [`dark/w375.png`](./dark/w375.png) | 375×812 | `f64be1e443e7ecb32a8a7aa58d980dbe` |
| 768×1024 | dark | [`dark/w768.png`](./dark/w768.png) | 768×1024 | `7aa7d06df9bbfd943f51546bc6692433` |
| 1440×900 | dark | [`dark/w1440.png`](./dark/w1440.png) | 1440×900 | `de6d7e5d3e969562c005896db2079557` |

### Auxiliar — projects 1440 (REV-003)

| Viewport | Tema | Arquivo | Dimensões | MD5 | Anti-tile mse@566 |
|---|---|---|---|---|---|
| 1440×900 `#projects` | light | [`light/projects-1440.png`](./light/projects-1440.png) | 1440×900 | `f6e088a63a165ea4b7ca963537ce2d6d` | ≈ 1092 |
| 1440×900 `#projects` | dark | [`dark/projects-1440.png`](./dark/projects-1440.png) | 1440×900 | `a3d1494432ca5dcba8e71c4031748245` | ≈ 1451 |

### Evidência — bloqueio sem autenticação

| Arquivo | Descrição |
|---|---|
| [`evidence/preview-401-headers.txt`](./evidence/preview-401-headers.txt) | `curl -sI` preview → HTTP/2 401 |

### Metadados — baseline MCP hero

| Campo | Valor |
|---|---|
| URL origem | https://screenshot2.lovable.dev/lovp_3jeb8hbkm28nd92g92cwym07ja/dc2d24bb13add93c4371d40c47e6eb46_1796606532966.png |
| Dimensões | 1920×1080 PNG |
| Conteúdo | Hero + header light (PT), above-the-fold |
| Commit alinhado | `ba27f72172ee447ce09385c1d19ffcbc7da4e7be` |

---

## Baselines por seção (Next — auxiliar)

Arquivos `light|dark/{hero,projects,contact,about,experience,expertise}-*.png` das tasks 020–025. Preferir viewport real 1440×900 (não painel IDE ~566×834). A matriz SSOT desta TASK para TASK-032 é `hero-mcp-official` + `w{375,768,1440}` light/dark.

### Auxiliar — case studies (TASK-026)

| Viewport | Tema | Arquivo | Dimensões | MD5 | Anti-tile mse@566 |
|---|---|---|---|---|---|
| 1440×900 CineMap | light | [`light/cinemap-1440.png`](./light/cinemap-1440.png) | 1440×900 | `f5718da18d4db69b37a98c7aee77d7df` | ≈ 891 |
| 1440×900 CineMap | dark | [`dark/cinemap-1440.png`](./dark/cinemap-1440.png) | 1440×900 | `1594b9154c2969581b44fd4fc253e151` | ≈ 992 |
| 1440×900 Terra Valor | light | [`light/terra-valor-1440.png`](./light/terra-valor-1440.png) | 1440×900 | `fbb40b22e7aba3561b7d0d75599edc25` | ≈ 970 |
| 1440×900 Terra Valor | dark | [`dark/terra-valor-1440.png`](./dark/terra-valor-1440.png) | 1440×900 | `82b275953fa8aef8d1464e92e0c84c34` | ≈ 1018 |
| 390×844 CineMap | light | [`light/cinemap-390.png`](./light/cinemap-390.png) | 390×844 | `3a14f1e7b25e627f306c2a064f4bf2e3` | — |

---

## Limitações (IMP-V2-001)

1. Preview anônimo → **401**; publicado → **404**. Sem matriz CDP do sandbox Lovable utilizável.  
2. Matriz `w*.png` = **Next interim**, não Lovable preview.  
3. `hero-mcp-official.png` = única imagem oficial Lovable (light desktop); sem dark MCP.  
4. IDE `Page.captureScreenshot` / `browser_take_screenshot` com Emulation 1440 **tileia** ~566px — baselines 1440 válidas só via Chromium headless com surface real.  
5. Ciclos 1–2: overwrite pós-captura por tooling IDE corrompeu `w*.png` (dims/MD5 drift). Ciclo 3: captura validada em `/tmp` + install `0444`.  
6. Quando houver URL pública/auth estável, re-capturar do Lovable e fechar/atualizar IMP-V2-001.

---

## Como o Reviewer valida

1. `identify` → 375×812 / 768×1024 / 1440×900 (MCP 1920×1080).  
2. `md5sum` vs tabela acima **no mesmo instante** da review.  
3. Anti-tile `w1440` / `projects-1440`: mse(left 566, next 566) ≫ 0.  
4. Tokens: light `#F7F7F7`/`#0369a1`; dark `#101010`/`#22d3ee`.  
5. Não reabrir PNGs no painel CDP do IDE antes de medir (risco de overwrite).

---

## Verificações (TASK-003 ciclo 3)

| Check | Resultado |
|---|---|
| Chromium CDP matrix | 375×812 / 768×1024 / 1440×900 × light/dark; temas OK |
| Anti-tile w1440 | mse@566 ≈ 2087 (light) / 2054 (dark) |
| Anti-tile projects-1440 | mse@566 ≈ 1092 (light) / 1451 (dark) |
| `identify` / `md5sum` | Conferidos (tabela) |
| `hero-mcp-official` | 1920×1080 preservado |
