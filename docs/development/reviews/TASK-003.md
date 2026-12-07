# Review — TASK-003

**Tarefa:** Baselines preview / evidências visuais v2  
**Revisor:** Reviewer Agent (task-cycle, sessão independente)  
**Data:** 2026-12-07  
**Tentativa:** 3  
**Resultado:** DONE

---

## Escopo revisado

- `docs/development/baselines/README.md` (ciclo 3)
- Matriz `docs/development/baselines/{light,dark}/w{375,768,1440}.png`
- `docs/development/baselines/{light,dark}/projects-1440.png` (REV-003)
- `docs/development/baselines/light/hero-mcp-official.png`
- IMP-V2-001 + honestidade Next interim
- SSOT Lovable `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`
- Rules: `18`, `19`; DoD TASK-032 (baselines utilizáveis)
- Medição **somente shell** (`identify` / `md5sum` / PIL) — sem IDE `browser_take_screenshot` / CDP `Page.captureScreenshot` antes da medição

---

## Verificação dos critérios (tentativa 3)

| Critério | Resultado | Evidência |
|---|---|---|
| PNGs em `docs/development/baselines/` | **PASS** | Matriz mínima + auxiliar presentes |
| README com origem + commit SSOT + dims/`md5sum` reais | **PASS** | SSOT `ba27f721…`; tabela = disco (9/9); Next interim documentado |
| IMP-V2-001 atualizado | **PASS** | Mitigado (parcial); MCP `is_published: false`; preview 401 / pub 404 |
| DoD: baselines utilizáveis na TASK-032 | **PASS** | dims corretas; anti-tile mse@566 ≫ 0; temas brand |
| Sem alegar parity Lovable publicado | **PASS** | README + IMP honestos |

---

## Evidências — tentativa 3 (disco, shell-only)

### Dimensões (`identify`) + MD5 (`md5sum`) vs README

| Arquivo | Dimensão disco | MD5 disco | README | Match |
|---|---|---|---|---|
| `light/hero-mcp-official.png` | 1920×1080 | `54c632915266ced75aa7a0176722306e` | igual | PASS |
| `light/w375.png` | 375×812 | `b34165be600dfe870a0f196e5c8636d6` | igual | PASS |
| `light/w768.png` | 768×1024 | `94c6503e12f609cf31a9caa4be4976eb` | igual | PASS |
| `light/w1440.png` | 1440×900 | `17443ad884490d6d050713205213d4f4` | igual | PASS |
| `dark/w375.png` | 375×812 | `f64be1e443e7ecb32a8a7aa58d980dbe` | igual | PASS |
| `dark/w768.png` | 768×1024 | `7aa7d06df9bbfd943f51546bc6692433` | igual | PASS |
| `dark/w1440.png` | 1440×900 | `de6d7e5d3e969562c005896db2079557` | igual | PASS |
| `light/projects-1440.png` | 1440×900 | `f6e088a63a165ea4b7ca963537ce2d6d` | igual | PASS |
| `dark/projects-1440.png` | 1440×900 | `a3d1494432ca5dcba8e71c4031748245` | igual | PASS |

Claims Developer (`light/w1440` `17443ad8…`, `dark/w1440` `de6d7e5d…`, w375 375×812) **confirmados**.

### Anti-tile (PIL mse colunas `[0:566]` vs `[566:1132]`)

| Arquivo | mse@566 | identical strips? | Resultado |
|---|---|---|---|
| `light/w1440.png` | **2086.99** | False | **PASS** (≃ claim ≈2087) |
| `dark/w1440.png` | **2054.33** | False | **PASS** (≃ claim ≈2054) |
| `light/projects-1440.png` | **1091.80** | False | **PASS** |
| `dark/projects-1440.png` | **1450.77** | False | **PASS** |

`w768` (half-split 384): light mse≈2218 / dark≈2155 — não tileados; dims 768×1024.

### Temas (corner median + amostragem accent)

| Tema | BG esperado | BG medido | Accent esperado | Hits accent |
|---|---|---|---|---|
| light (`w*`) | `#F7F7F7` (247,247,247) | (247,247,247) | `#0369a1` (3,105,161) | presentes |
| dark (`w*`) | `#101010` (16,16,16) | (16,16,16) | `#22d3ee` (34,211,238) | presentes |

### Lovable / honestidade

- Evidence files: `preview-401-headers.txt` HTTP/2 **401**; `published-404-headers.txt` HTTP/2 **404** (`project_not_found`)
- Visão (Read PNG): `w1440` light/dark desktop contínuo sem colunas @566; `w375` mobile hamburger; `hero-mcp-official` desktop Lovable
- MCP `get_project`: `is_published: false`; `latest_commit_sha` = SSOT `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`
- README: matriz = **Next interim**; `hero-mcp-official` = única evidência oficial Lovable — coerente com IMP-V2-001

### Nota (não bloqueante)

- `w768`/`w1440` light/dark no disco estavam `0644` (não `0444`); mtime ≈40s após README. Conteúdo MD5/mse **corretos** (sem overwrite tileado do ciclo 2). Preferível manter `0444` pós-validação, mas **não** falha de critério.

---

## Issues

### REV-001 — high — **RESOLVIDO**

Matriz `w768`/`w1440` light/dark: dims 768×1024 / 1440×900; anti-tile mse@566 ≫ 0; temas brand OK.

### REV-002 — medium — **RESOLVIDO**

Tabela README dims+MD5 = disco (9/9) no instante da review.

### REV-003 — low — **RESOLVIDO** (reconfirmado)

`projects-1440` light/dark: mse@566 ≈ 1092 / 1451; MD5 = README.

---

## Histórico

### Tentativa 1 — CHANGES_REQUESTED
- REV-001/002/003 abertos (tile @566; README drift; projects tileados)

### Tentativa 2 — CHANGES_REQUESTED
- REV-003 fechado; REV-001/002 persistiram (overwrite IDE pós-captura)

### Tentativa 3 — DONE
- REV-001/002/003 resolvidos com evidência shell-only no disco final

---

## O que passou

- Matriz mínima utilizável para TASK-032 (dims + anti-tile + temas)
- README fiel ao disco + honestidade Next interim / IMP-V2-001
- `hero-mcp-official.png` 1920×1080 preservado
- `projects-1440` anti-tile mantido

---

## Veredito

**DONE** — ciclo 3 (teto `maxCorrectionCycles`). Handoff `approved` → skill `/gcp` (commits atômicos + push do escopo TASK-003). Não alterar bytes de produto/PNG além deste relatório e metadados de workflow.
