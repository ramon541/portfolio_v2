# Baselines visuais — rewrite-v2 (Lovable v2)

**Status:** matriz TASK-032 (2026-12-07) — origem **Next interim** + screenshot MCP oficial  
**Projeto:** Portfólio, Ramon Dias v2  
**Project ID:** `cd23562f-96e5-4679-b5cb-da6622de5e54`  
**Commit SSOT:** `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`  
**Preview Lovable:** https://id-preview--cd23562f-96e5-4679-b5cb-da6622de5e54.lovable.app  
**Editor:** https://lovable.dev/projects/cd23562f-96e5-4679-b5cb-da6622de5e54  
**Publicado:** não (`is_published: false`) — **IMP-V2-001**  
**Relatório final:** [`../VISUAL-VALIDATION.md`](../VISUAL-VALIDATION.md)  
**Captura:** 2026-12-07 (Developer Agent, TASK-032 ciclo 1)

---

## Origem e método

| Fonte | Resultado | Uso |
|---|---|---|
| Preview Lovable (`id-preview--…`) anônimo | **HTTP 401** | `evidence/task-032/preview-401-headers.txt` |
| Preview Lovable / IDE `browser_take_screenshot` | Painel ~566×834; Emulation 1440 **tileia** | **Não usar** para matriz 768/1440 |
| Publicado (slug / project id `.lovable.app`) | **HTTP 404** | `evidence/task-032/published-404-headers.txt` |
| MCP `get_project` → `latest_screenshot_url` | PNG 1920×1080 light desktop | `light/hero-mcp-official.png` |
| Next.js production (`next start` `:4320`) | Matriz home+cases × light/dark × PT/EN | Baselines **interim Next** TASK-032 |

**Método:** Playwright `playwright-core` + Chromium headless (`chromium-1255`) + viewport real + `page.screenshot` + `localStorage ramon-theme` / `data-theme`. Temas: light `#F7F7F7` / `#0369a1`; dark `#101010` / `#22d3ee`. Anti-tile: mse `[0:566]` vs `[566:1132]` ≫ 0. Artefatos `0444` após validação em `/tmp`.

> A matriz `w{N}.png` **não** é captura do sandbox Lovable. Não tratar como pixel-perfect proof do Lovable.

Baselines do ciclo v1: [`docs/archive/rewrite-v1/baselines/`](../../archive/rewrite-v1/baselines/) — **não** usar como SSOT.

---

## Inventário — matriz home (TASK-032)

Valores de **Dimensões** = `identify`; **MD5** = `md5sum` (disco pós-install).

| Viewport | Tema / locale | Arquivo | Dimensões | MD5 |
|---|---|---|---|---|
| MCP official | light PT | [`light/hero-mcp-official.png`](./light/hero-mcp-official.png) | 1920×1080 | `54c632915266ced75aa7a0176722306e` |
| 320×720 | light PT | [`light/w320.png`](./light/w320.png) | 320×720 | `9cf1beee112e5713b656db804bcf9a61` |
| 375×812 | light PT | [`light/w375.png`](./light/w375.png) | 375×812 | `f51f0963bed8ab38f0522f3a804ea16e` |
| 390×844 | light PT | [`light/w390.png`](./light/w390.png) | 390×844 | `4313c2d0f422907a9772e5e92d89029f` |
| 768×1024 | light PT | [`light/w768.png`](./light/w768.png) | 768×1024 | `ac40e01b2bbc8b42d20fe4d063169841` |
| 1440×900 | light PT | [`light/w1440.png`](./light/w1440.png) | 1440×900 | `f6d8a5bba4b69b25ff386eb0e20c4823` |
| 1920×1080 | light PT | [`light/w1920.png`](./light/w1920.png) | 1920×1080 | `54e629cfca188ea8a1240ebe59ef7993` |
| 1440×900 | light EN | [`light/w1440-en.png`](./light/w1440-en.png) | 1440×900 | `e0776ef3c78194463f9513076910eca8` |
| 320×720 | dark PT | [`dark/w320.png`](./dark/w320.png) | 320×720 | `864fe9ae2edd81134bd0bb8401e149a7` |
| 375×812 | dark PT | [`dark/w375.png`](./dark/w375.png) | 375×812 | `fbc5130de3ceb17d7ad24bc90517baf8` |
| 768×1024 | dark PT | [`dark/w768.png`](./dark/w768.png) | 768×1024 | `b4395b9f1f001edce2448914fedc323b` |
| 1440×900 | dark PT | [`dark/w1440.png`](./dark/w1440.png) | 1440×900 | `1ef5d077f13c1df6220075910c5a34ed` |
| 390×844 | dark EN | [`dark/w390-en.png`](./dark/w390-en.png) | 390×844 | `21a41c9a1d2bce9078f9c89af8061923` |

Anti-tile `w1440`: mse@566 ≈ **2104** (light) / **2073** (dark).

### Cases

| Viewport | Tema | Arquivo | Dimensões | MD5 | Anti-tile mse@566 |
|---|---|---|---|---|---|
| 1440×900 CineMap | light | [`light/cinemap-1440.png`](./light/cinemap-1440.png) | 1440×900 | `f5718da18d4db69b37a98c7aee77d7df` | ≈ 891 |
| 1440×900 CineMap | dark | [`dark/cinemap-1440.png`](./dark/cinemap-1440.png) | 1440×900 | `1594b9154c2969581b44fd4fc253e151` | ≈ 992 |
| 1440×900 Terra Valor | light | [`light/terra-valor-1440.png`](./light/terra-valor-1440.png) | 1440×900 | `fbb40b22e7aba3561b7d0d75599edc25` | ≈ 970 |
| 1440×900 Terra Valor | dark | [`dark/terra-valor-1440.png`](./dark/terra-valor-1440.png) | 1440×900 | `82b275953fa8aef8d1464e92e0c84c34` | ≈ 1018 |
| 390×844 CineMap | light | [`light/cinemap-390.png`](./light/cinemap-390.png) | 390×844 | `3a14f1e7b25e627f306c2a064f4bf2e3` | — |
| 390×844 Terra Valor | light | [`light/terra-valor-390.png`](./light/terra-valor-390.png) | 390×844 | `2b8066a9c1671a78cd3b8ef9a5d53c5f` | — |

### Evidência TASK-032

| Arquivo | Descrição |
|---|---|
| [`evidence/task-032/matrix-results.json`](./evidence/task-032/matrix-results.json) | 56 checks CDP (overflow, tokens, layout) |
| [`evidence/task-032/matrix-compact.json`](./evidence/task-032/matrix-compact.json) | resumo compacto |
| [`evidence/task-032/layout-probes.json`](./evidence/task-032/layout-probes.json) | CTAs / overlaps / Evolution Lines |
| [`evidence/task-032/matrix-md5.txt`](./evidence/task-032/matrix-md5.txt) | md5sum no install |
| [`evidence/task-032/preview-401-headers.txt`](./evidence/task-032/preview-401-headers.txt) | Lovable preview 401 |
| [`evidence/task-032/published-404-headers.txt`](./evidence/task-032/published-404-headers.txt) | publicado 404 |

### Metadados — baseline MCP hero

| Campo | Valor |
|---|---|
| URL origem | https://screenshot2.lovable.dev/lovp_3jeb8hbkm28nd92g92cwym07ja/dc2d24bb13add93c4371d40c47e6eb46_1796606532966.png |
| Dimensões | 1920×1080 PNG |
| Conteúdo | Hero + header light (PT), above-the-fold |
| Commit alinhado | `ba27f72172ee447ce09385c1d19ffcbc7da4e7be` |

---

## Limitações (IMP-V2-001)

1. Preview anônimo → **401**; publicado → **404**. Sem matriz CDP do sandbox Lovable.  
2. Matriz `w*.png` = **Next interim**, não Lovable preview.  
3. `hero-mcp-official.png` = única imagem oficial Lovable (light desktop); sem dark MCP.  
4. IDE `Page.captureScreenshot` / `browser_take_screenshot` com Emulation 1440 **tileia** ~566px.  
5. Quando houver URL pública/auth estável, re-capturar do Lovable e fechar/atualizar IMP-V2-001.

---

## Como o Reviewer valida

1. `identify` → dims da tabela.  
2. `md5sum` vs tabela **no mesmo instante** da review.  
3. Anti-tile `w1440` / cases 1440: mse(left 566, next 566) ≫ 0.  
4. Tokens: light `#F7F7F7`/`#0369a1`; dark `#101010`/`#22d3ee`.  
5. Relatório: [`VISUAL-VALIDATION.md`](../VISUAL-VALIDATION.md).  
6. Não reabrir PNGs no painel CDP do IDE antes de medir (risco de overwrite).
