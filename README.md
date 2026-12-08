# ramon. — Portfólio

Portfólio profissional de **Ramon Dias** (Software Engineer · Mobile Engineering), com foco em apresentação de trabalhos selecionados, autoridade técnica e conversão via canais profissionais.

Identidade visual: **Hidden Identity / Cyber Cyan** (`ramon.`). A UI segue o protótipo Lovable **Portfólio, Ramon Dias v2** com arquitetura Next.js Feature-Based.

## Preview

### Desktop — Light / Dark

<p align="center">
  <img src="docs/development/baselines/light/hero-1440.png" alt="Hero desktop em tema claro" width="820" />
</p>

<p align="center">
  <img src="docs/development/baselines/dark/hero-1440.png" alt="Hero desktop em tema escuro" width="820" />
</p>

### Mobile — Light (PT) / Dark (EN)

<p align="center">
  <img src="docs/development/baselines/light/w390.png" alt="Home mobile em tema claro (PT)" width="280" />
  &nbsp;&nbsp;
  <img src="docs/development/baselines/dark/w390-en.png" alt="Home mobile em tema escuro (EN)" width="280" />
</p>

### Projetos e contato

<p align="center">
  <img src="docs/development/baselines/light/projects-1440.png" alt="Seção de projetos selecionados" width="820" />
</p>

<p align="center">
  <img src="docs/development/baselines/dark/contact-1440.png" alt="Seção de contato em tema escuro" width="820" />
</p>

## O que o site entrega

- Home com seções: Hero, Projetos, Experiência, Expertise, Sobre e Contato
- Cases detalhados (ex.: CineMap, Terra Valor) em rotas localizadas
- Temas **light** e **dark**
- Locales **pt** e **en**
- CTAs e canais via variáveis de ambiente (sem dados sensíveis no código)
- SEO preparado (`metadata`, `sitemap.xml`, `robots.txt`)

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | [Next.js](https://nextjs.org/) **16** (App Router) |
| UI | [React](https://react.dev/) **19** |
| Linguagem | [TypeScript](https://www.typescriptlang.org/) (strict) |
| Estilos | [Tailwind CSS](https://tailwindcss.com/) **4** (CSS-first) |
| Componentes | [shadcn/ui](https://ui.shadcn.com/) + Radix (base técnica) |
| Temas | [next-themes](https://github.com/pacocoursey/next-themes) |
| Validação | [Zod](https://zod.dev/) **4** |
| Testes | [Vitest](https://vitest.dev/) |
| Tipografia | Space Grotesk · Geist · Geist Mono |
| Deploy | Docker (standalone) · Dokploy |

## Arquitetura (resumo)

```text
src/
├── app/           # rotas, layouts, metadata
├── components/    # ui · shared · layout · providers
├── features/      # domínio do portfólio (conteúdo, seções, cases)
├── config/        # site, locale, fonts
├── styles/        # tokens, temas, CSS de componentes
└── lib/           # utilitários (cn, metadata helpers)
```

Design System baseado em tokens semânticos derivados do brand kit e do protótipo Lovable. Detalhes em [`docs/brand/README.md`](docs/brand/README.md).

## Começando

Pré-requisitos: **Node.js 20+** e **Yarn**.

```bash
yarn install
cp .env.example .env.local   # preencha os NEXT_PUBLIC_* conforme necessário
yarn dev
```

Abra [http://localhost:3000](http://localhost:3000).

### Scripts

| Comando | Descrição |
|---|---|
| `yarn dev` | Servidor de desenvolvimento |
| `yarn build` | Build de produção (standalone) |
| `yarn start` | Serve o build |
| `yarn lint` | ESLint |
| `yarn test` | Vitest |

### Variáveis de ambiente

Keys documentadas em [`.env.example`](.env.example):

- `NEXT_PUBLIC_SITE_URL` — origem canônica (sitemap, robots, metadata)
- `NEXT_PUBLIC_WHATSAPP_E164` — WhatsApp (E.164, só dígitos)
- `NEXT_PUBLIC_LINKEDIN_URL` · `NEXT_PUBLIC_GITHUB_URL` · `NEXT_PUBLIC_CONTACT_EMAIL` · `NEXT_PUBLIC_RESUME_URL`

Valores reais ficam no host (ex.: Dokploy) ou em `.env.local` — nunca no repositório. `NEXT_PUBLIC_*` são bakeados no **build**.

### Docker

```bash
docker build -t portfolio_v2 \
  --build-arg NEXT_PUBLIC_SITE_URL=https://seu-dominio.com \
  .

docker run --rm -p 3000:3000 portfolio_v2
```

## Marca

| Tema | Fundo | Primary |
|---|---|---|
| Light | `#F7F7F7` | `#0369A1` |
| Dark | `#101010` | `#22D3EE` |

Kit oficial: [`ramon-brand-kit-v1/`](ramon-brand-kit-v1/) · assets de produção em [`public/brand/`](public/brand/).

## Documentação

- [`docs/development/TASKS.md`](docs/development/TASKS.md) — backlog e progresso
- [`docs/development/PUBLISH.md`](docs/development/PUBLISH.md) — publicação / domínio / SEO
- [`docs/development/LOVABLE-AUDIT.md`](docs/development/LOVABLE-AUDIT.md) — SSOT visual e auditoria
- [`docs/development/baselines/`](docs/development/baselines/) — capturas de regressão visual

## Licença

Projeto privado. Todos os direitos reservados.
