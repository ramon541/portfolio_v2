# ramon. — Brand Kit v1.0

Identidade Hidden Identity / Cyber Cyan.

## Decisões aprovadas
- Light: fundo `#F7F7F7`, primary e accent-text `#0369A1`, texto do botão `#FFFFFF`.
- Dark: fundo `#101010`, primary e accent-text `#22D3EE`, texto do botão `#101010`.
- Cor institucional `#22D3EE`; marca prioritariamente monocromática.

## Conteúdo
- `logos/`: SVGs com os caminhos originais aprovados, versões PNG transparentes, favicons.
- `tokens/`: CSS, JSON e mapeamento Tailwind v4.
- `aplicacoes/`: capas LinkedIn, GitHub e avatares nos dois temas. As capas usam Lato como fonte substituta local.
- `preview.html`: protótipo autônomo e alternância de temas; pode ser aberto offline.
- `ramon-manual-de-marca.pdf`: manual de uso.

## Integração
No CSS global, importe `tailwindcss`, `ramon.tokens.css` e `ramon.tailwind.css` nessa ordem (ajuste os caminhos locais). Não mantenha definições conflitantes de shadcn/ui; use as variáveis semânticas deste pacote. Aplique `.dark` ou `data-theme="dark"` no elemento raiz. Use `text-accent-text` para links, `bg-primary text-primary-foreground` para CTAs e `ring-ring` para foco. Os estilos `accent`/`accent-foreground` são superfícies e texto em superfícies, não links.

Fontes: Space Grotesk (display), Geist (corpo), Geist Mono (técnica). Carregue-as via next/font ou arquivos licenciados; não estão incluídas. Links: https://fonts.google.com/specimen/Space+Grotesk ; https://fonts.google.com/specimen/Geist ; https://fonts.google.com/specimen/Geist+Mono .

As cores de estado, espaçamento, raio e tipografia são decisões complementares de direção de arte. Os valores são sRGB. Para impressão, use conversão com perfil ICC indicado pela gráfica e prova física. Os vetores provêm da vetorização automatizada da arte aprovada; não houve revisão óptica manual adicional nem pesquisa jurídica.

Contraste: https://www.w3.org/TR/WCAG22/#contrast-minimum e https://www.w3.org/TR/WCAG22/#non-text-contrast . Os testes de pares não garantem conformidade integral da interface.
