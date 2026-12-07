# Marca — ramon. (Brand Kit v1)

**Conceito:** Hidden Identity / Cyber Cyan  
**Fonte oficial do kit:** [`ramon-brand-kit-v1/`](../../ramon-brand-kit-v1/) (raiz do repo; **versionado no git**, não ignorado)  
**Manual:** [`ramon-brand-kit-v1/ramon-manual-de-marca.pdf`](../../ramon-brand-kit-v1/ramon-manual-de-marca.pdf)  
**Protótipo UI (SSOT visual):** Lovable **Portfólio, Ramon Dias v2**  
- Project ID: `cd23562f-96e5-4679-b5cb-da6622de5e54`  
- Commit SSOT: `ba27f72172ee447ce09385c1d19ffcbc7da4e7be`  
- Detalhes: [`docs/development/LOVABLE-AUDIT.md`](../development/LOVABLE-AUDIT.md)  
**Arquivo v1:** [`docs/archive/rewrite-v1/`](../archive/rewrite-v1/) — **não** é SSOT de marca nem de UI

## Prioridade de referências

1. Pedidos explícitos do responsável  
2. Protótipo Lovable v2 (commit SSOT)  
3. Manual + kit `ramon-brand-kit-v1`  
4. Design System extraído no Next  
5. shadcn/ui (técnico — nunca prevalece sobre a marca)

## Decisões aprovadas (kit)

| Tema | Fundo | Primary / accent-text | Botão (texto) |
|---|---|---|---|
| Light | `#F7F7F7` | `#0369A1` (sky-700) | `#FFFFFF` |
| Dark | `#101010` | `#22D3EE` (cyan-400) | `#101010` |

- Cor institucional: `#22D3EE`  
- Marca prioritariamente monocromática (`--logo`); ponto do wordmark usa `--primary` no Lovable  
- Fontes: **Space Grotesk** (display), **Geist** (corpo), **Geist Mono** (técnica)  
- Tokens: `tokens/ramon.tokens.css` + `ramon.tailwind.css` + `ramon.tokens.json`  
- Logos: símbolo RD, assinatura, combinada (RD + ramon.), favicons light/dark — SVG + PNG  

## Integração no Next

1. Importar tokens do kit (ou cópia em `src/styles/` derivada sem drift) na ordem: Tailwind → `ramon.tokens.css` → `ramon.tailwind.css`  
2. Temas via `.dark` / `data-theme="dark"`  
3. CTAs: `bg-primary text-primary-foreground`; links: `text-accent-text`; foco: `ring-ring`  
4. Assets de produção: cópia oficial do kit em [`public/brand/`](../../public/brand/) + favicons na raiz de `public/` (ver README local)

## Paths estáveis (`public/`)

Inventário e origem byte-a-byte: [`public/brand/README.md`](../../public/brand/README.md).

| Uso | Path |
|---|---|
| Combinada light/dark (SVG/PNG) | `/brand/ramon-combinada-light.svg` (e `-dark`; `.png` equivalentes) |
| Símbolo light/dark (SVG/PNG) | `/brand/ramon-simbolo-light.svg` (e `-dark`; `.png` equivalentes) |
| Favicon SVG (primário; Lovable + `layout.tsx`) | `/favicon-light.svg` · `/favicon-dark.svg` |
| Favicon ICO / PNG 32 (companions do kit) | `/favicon-light.ico` · `/favicon-dark.ico` · `/favicon-light-32.png` · `/favicon-dark-32.png` |

## Uso no header/footer (Lovable)

- Header / menu mobile: assinatura **combinada** (RD + ramon.)  
- Footer / favicons: **símbolo** RD isolado  
- Wordmark: paths oficiais; letras `--logo`, ponto `--primary`  
