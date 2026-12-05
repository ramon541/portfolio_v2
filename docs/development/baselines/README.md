# Baselines visuais — Lovable SSOT

**Projeto:** Portfólio, Ramon Dias  
**Project ID:** `16d2d058-200e-4499-8a53-81f0c5f97705`  
**Commit SSOT (publicado / `latest_commit_sha`):** `91ca9ee99589a10381055b6a6aaf906457c3f0ae`  
**Commit SSOT (auditoria inicial):** `bde64b41478c880776d4a633ea031f4e9cf4c217` *(drift documentado — preferir o commit publicado atual)*  
**URL pública (produção):** https://bilingual-work-and-wonder.lovable.app/  
**Preview (auth):** https://id-preview--16d2d058-200e-4499-8a53-81f0c5f97705.lovable.app · slug preview `preview--bilingual-work-and-wonder.lovable.app`  
**Editor:** https://lovable.dev/projects/16d2d058-200e-4499-8a53-81f0c5f97705  
**TASK:** TASK-003 · DEC-003 · IMP-003  
**Atualizado:** 2026-12-05 (Developer Agent, ciclo 2)

---

## Resumo do acesso

| Canal | Status | Uso |
|---|---|---|
| URL pública `bilingual-work-and-wonder.lovable.app` | **Acessível** (HTTP 200, `is_published: true`, `publish_audience: public`) | Captura multi-viewport light/dark sem login |
| MCP `get_project` → `latest_screenshot_url` | **Acessível** (público) | Baseline hero light oficial 1920×1080 |
| Preview HTML `id-preview--…` | **Bloqueado** sem login — HTTP 401 → auth-bridge | Staging; não usar para agentes |
| Preview assets `/__l5e/assets-v1/...` | **Acessível** (HTTP 200) | Assets estáticos (TASK-002) |
| Editor Lovable | Requer sessão humana | DevTools / Publish dialog (revelou slug público) |

**IMP-003:** resolvido no ciclo 2 via URL pública publicada. Preview `id-preview` continua 401 (esperado); não é mais necessário para baselines mínimos.

---

## Inventário capturado

| Viewport (CSS px) | Tema | Arquivo | Origem | Dimensões | Status |
|---|---|---|---|---|---|
| ~1920×1080 (hero above-the-fold) | light | [`light/hero-mcp-official.png`](./light/hero-mcp-official.png) | MCP `latest_screenshot_url` | 1920×1080 | **Capturado** |
| 375 | light | [`light/w375.png`](./light/w375.png) | Public URL + CDP emulation | 375×900 | **Capturado** 2026-12-05 |
| 768 | light | [`light/w768.png`](./light/w768.png) | Public URL + CDP emulation | 768×900 | **Capturado** 2026-12-05 |
| 1440 | light | [`light/w1440.png`](./light/w1440.png) | Public URL + CDP emulation | 1440×900 | **Capturado** 2026-12-05 |
| 375 | dark | [`dark/w375.png`](./dark/w375.png) | Public URL + toggle + CDP | 375×900 | **Capturado** 2026-12-05 |
| 768 | dark | [`dark/w768.png`](./dark/w768.png) | Public URL + toggle + CDP | 768×900 | **Capturado** 2026-12-05 |
| 1440 | dark | [`dark/w1440.png`](./dark/w1440.png) | Public URL + toggle + CDP | 1440×900 | **Capturado** 2026-12-05 |
| 320 | light | `light/w320.png` | — | — | Ideal / pendente |
| 390 | light | `light/w390.png` | — | — | Ideal / pendente |
| 800 | light | `light/w800.png` | — | — | Ideal / pendente |
| 1100 | light | `light/w1100.png` | — | — | Ideal / pendente |
| 1600 | light | `light/w1600.png` | — | — | Ideal / pendente |
| 1920 (full page ou viewport) | light | `light/w1920.png` | — | — | Ideal / pendente (MCP cobre hero ~1920) |

### Evidência histórica (bloqueio ciclo 1)

| Arquivo | Descrição |
|---|---|
| [`evidence/auth-bridge-login.png`](./evidence/auth-bridge-login.png) | Browser Cursor em 2026-12-04: redirect do preview → tela “Log in” do auth-bridge |

### Metadados — baseline MCP hero

| Campo | Valor |
|---|---|
| URL origem | https://screenshot2.lovable.dev/lovp_5nwpcvxdqn9hdbwtd9j5m23mp6/36932623b5d88f7ee852a088c7fa21ef_1796432974627.png |
| Dimensões | 1920×1080 PNG |
| sha256 | `78c18ded14595018987b16490dea77797846cc9e15c810ec44119f54005ae8e1` |
| Conteúdo | Hero + header light (PT), above-the-fold — **não** página inteira |
| Commit alinhado | `91ca9ee99589a10381055b6a6aaf906457c3f0ae` |

### Metadados — matriz mínima (ciclo 2)

| Arquivo | sha256 | Notas |
|---|---|---|
| `light/w375.png` | `26df7fde406d952f8d6afcc20318027cabd4271fabcb6ca2e0c6064bea67e308` | PT, light, hero+header; viewport 375×900 |
| `light/w768.png` | `daa9f699da1cc2b16f70120e545e80273f7eb09978a646b278d9613c40af4355` | PT, light; 768×900 |
| `light/w1440.png` | `978a3781c1bdd62da62cb866d3f5f433f02583501dc78ca356f3b6feb2d115ce` | PT, light; 1440×900 |
| `dark/w375.png` | `a3123400463f7c337bb76f3e04bd41eec21e7c963804dbcc297b41b1908938b0` | PT, dark; 375×900 |
| `dark/w768.png` | `7bf80d89f933f5f7cbe83b7faacc65d7286b36672f30936bba88a90341eae8f7` | PT, dark; 768×900 |
| `dark/w1440.png` | `db1ec1e320c976b330ad0f38ccd0b78bb61d8ba8b26a759c9203a4880c15512a` | PT, dark; 1440×900 |

**Método:** `cursor-ide-browser` em https://bilingual-work-and-wonder.lovable.app/ → `Emulation.setDeviceMetricsOverride` (width alvo, height 900, DPR 1) → `Page.captureScreenshot` (PNG). Tema via botão “Alternar tema”. Locale PT.

---

## Nota dark mode

Matriz mínima dark **capturada** (375 / 768 / 1440) na URL pública. Ideais dark adicionais ainda pendentes (mesmo padrão `dark/w{width}.png`).

---

## Procedimento — capturar matriz de viewports (DEC-003)

### Preferência atual (agentes)

1. Abrir https://bilingual-work-and-wonder.lovable.app/ (sem login).  
2. Locale **PT**; tema light ou dark via toggle.  
3. Emular larguras CSS; capturar viewport ≥ 800 de altura (ou full-page se documentar).  
4. Salvar em `light/` ou `dark/` como `w{width}.png` e atualizar este inventário.

### Preview autenticado (alternativa)

1. Abrir https://id-preview--16d2d058-200e-4499-8a53-81f0c5f97705.lovable.app  
2. Completar auth-bridge se necessário.  
3. Mesmo fluxo de captura.

### Convenção de nomes

```text
docs/development/baselines/
├── README.md
├── evidence/
├── light/
│   ├── hero-mcp-official.png
│   └── w{width}.png
└── dark/
    └── w{width}.png
```

Não versionar placeholders vazios nem imagens inventadas.

---

## Como agentes/Reviewer usam isto

1. Comparar UI Next vs commit SSOT **publicado** (`91ca9ee…`); hero MCP + matriz 375/768/1440 light (e dark) no disco.  
2. Pixel-compare multi-viewport: usar os PNGs `w{width}.png` existentes.  
3. Ideais 320/390/… ainda pendentes → marcar só essas larguras como UNVERIFIED se exigidas.  
4. TASK-032 / regressão visual: matriz mínima light+dark **viável**.

---

## Verificações executadas (TASK-003 ciclo 2)

| Check | Resultado |
|---|---|
| `get_project` | `is_published: true`; `publish_audience: public`; `latest_commit_sha` = `91ca9ee…`; screenshot MCP atualizado |
| Publish dialog (editor autenticado) | Website URL = `bilingual-work-and-wonder.lovable.app` |
| `curl` URL pública `/` | HTTP 200; title “Ramon Dias — Portfólio…” |
| `curl` preview `id-preview--…` | HTTP 401 (inalterado) |
| CDP screenshots 375/768/1440 light+dark | PNGs no disco com dims CSS corretas |
| `identify` / `sha256sum` | Conferidos (tabelas acima) |
