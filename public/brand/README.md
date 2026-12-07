# Assets de marca em produção (`public/brand`)

Cópia byte-a-byte do kit [`ramon-brand-kit-v1/logos/`](../../ramon-brand-kit-v1/logos/) — **sem redesenho**.  
Fonte SSOT do kit: `ramon-brand-kit-v1/` · Manual: `docs/brand/README.md`.

Variantes **light** / **dark** = pares oficiais para os temas do portfólio.  
Demais variantes (sky, cyber, preto, branco, assinatura) permanecem só no kit.

## Paths estáveis

| Uso | Path público | Origem no kit |
|---|---|---|
| Combinada (header) — fundo claro | `/brand/ramon-combinada-light.svg` | `logos/ramon-combinada-light.svg` |
| Combinada (header) — fundo escuro | `/brand/ramon-combinada-dark.svg` | `logos/ramon-combinada-dark.svg` |
| Combinada PNG — fundo claro | `/brand/ramon-combinada-light.png` | `logos/ramon-combinada-light.png` |
| Combinada PNG — fundo escuro | `/brand/ramon-combinada-dark.png` | `logos/ramon-combinada-dark.png` |
| Símbolo RD (footer) — fundo claro | `/brand/ramon-simbolo-light.svg` | `logos/ramon-simbolo-light.svg` |
| Símbolo RD (footer) — fundo escuro | `/brand/ramon-simbolo-dark.svg` | `logos/ramon-simbolo-dark.svg` |
| Símbolo PNG — fundo claro | `/brand/ramon-simbolo-light.png` | `logos/ramon-simbolo-light.png` |
| Símbolo PNG — fundo escuro | `/brand/ramon-simbolo-dark.png` | `logos/ramon-simbolo-dark.png` |

## Favicons (raiz de `public/`)

Alinhados ao Lovable (`__root.tsx`): SVG light/dark com `prefers-color-scheme`.  
Metadata Next: `src/app/layout.tsx` → `/favicon-light.svg` · `/favicon-dark.svg`.

| Uso | Path público | Origem no kit |
|---|---|---|
| Favicon SVG (tema claro / OS light) | `/favicon-light.svg` | `logos/ramon-favicon-light.svg` |
| Favicon SVG (tema escuro / OS dark) | `/favicon-dark.svg` | `logos/ramon-favicon-dark.svg` |
| Favicon ICO (companion) | `/favicon-light.ico` · `/favicon-dark.ico` | `logos/favicon-light.ico` · `favicon-dark.ico` |
| Favicon PNG 32px (companion) | `/favicon-light-32.png` · `/favicon-dark-32.png` | `logos/favicon-light-32.png` · `favicon-dark-32.png` |

## Notas

- Componente React `Brand` (inline SVG + tokens) é escopo da **TASK-011**; estes arquivos são a exportação estática oficial.
- Não otimizar com SVGO nem alterar geometria/fills sem nova versão do kit.
- Atualizar assets: copiar de novo a partir de `ramon-brand-kit-v1/logos/` e validar `cmp` byte-a-byte.
