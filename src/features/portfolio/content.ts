import type { Locale } from "@/config/locale";
import { indexingPolicy } from "@/features/portfolio/presentation";

/**
 * Lovable `content.ts` @ ba27f721… — bilingual copy + projectRecords + caseContent.
 * Locale keys mapped `pt-BR` → `pt` (DEC-V2-010 path locale); string values unchanged.
 */

export const content = {
  pt: {
    nav: {
      projects: "Projetos",
      experience: "Experiência",
      expertise: "Expertise",
      about: "Sobre",
      contact: "Contato",
    },
    skip: "Ir para o conteúdo",
    menu: "Abrir menu",
    close: "Fechar menu",
    navigation: "Navegação",
    theme: "Escolher tema",
    themeAction: "Alternar para",
    homeLabel: "ramon. — Voltar ao início",
    expertiseMeta: "01 / ESPECIALIZAÇÃO · 02 / SISTEMAS · 03 / OPERAÇÕES",
    errors: {
      notFoundTitle: "Página não encontrada",
      notFoundText: "Esta página não existe ou mudou de endereço.",
      failedTitle: "Não foi possível carregar esta página",
      failedText: "Você pode tentar novamente ou voltar ao início.",
      retry: "Tentar novamente",
      home: "Voltar ao início",
    },
    light: "Claro",
    dark: "Escuro",
    system: "Sistema",
    language: "Mudar para inglês",
    hero: {
      eyebrow: "ENGENHARIA DE SOFTWARE · MOBILE",
      role: "Software Engineer",
      specialty: "Mobile Engineering · visão Full Stack",
      description:
        "Desenvolvo soluções mobile com arquitetura clara, qualidade e segurança, conectadas ao produto de ponta a ponta. Uso IA com validação humana e pensamento crítico.",
      projects: "Conheça meus projetos",
      contact: "Entre em contato",
      signature: "Engineering evolution.",
      focus: "React Native / Expo / TypeScript",
      scroll: "Explore o trabalho",
    },
    projects: {
      label: "01 / PROJETOS SELECIONADOS",
      title: "O problema primeiro.\nO código, com propósito.",
      description:
        "Uma seleção de projetos que conecta especialização mobile, visão sistêmica e decisões de engenharia.",
      view: "Explorar estudo de caso",
      pending: "Estado de implementação a confirmar",
      concept: "Composição conceitual · não representa telas do produto",
      real: "Registro real do projeto",
      mockup: "Mockup com captura real do projeto",
      diagram: "Diagrama conceitual",
      confirmed: "Implementação confirmada",
      released: "Publicado",
      conceptual: "Projeto conceitual · implementação não verificada",
      evidence: "Evidências do projeto",
      cineCategory: "Mobile Engineering · Projeto pessoal",
      terraCategory: "Full Stack Engineering · Projeto independente",
      cineTitle: "Uma experiência mobile\npara explorar o cinema.",
      terraTitle: "Engenharia para um\ndomínio agrícola complexo.",
      cineSummary:
        "Uma proposta de descoberta e registro de filmes, conectando experiência mobile, avaliações e listas de interesse.",
      terraSummary:
        "Um sistema de gestão agrícola que reúne modelagem de domínio, autenticação e dados geoespaciais.",
      cineFocus: "Produto mobile / Integração frontend–backend",
      terraFocus: "Arquitetura / Autenticação / Dados geoespaciais",
      privateNote: "Projetos corporativos não são exibidos sem autorização de divulgação.",
    },
    experience: {
      label: "02 / EXPERIÊNCIA",
      title: "Evolução que vai\nalém do código.",
      description:
        "Da construção de funcionalidades à participação em decisões técnicas, com autonomia e responsabilidade crescentes.",
      path: "Estágio → Desenvolvimento Mobile Pleno",
      team: "Aplicações corporativas · Squad Mobile",
      pending: "Empresa, cargos oficiais e períodos aguardam revisão para divulgação.",
      items: [
        {
          title: "Desenvolvimento e evolução mobile",
          text: "Desenvolvimento e manutenção de aplicações corporativas com React Native e Expo, incluindo participação na migração de React Native CLI para Expo.",
        },
        {
          title: "Integrações e confiabilidade",
          text: "Atuação em APIs, notificações push, comunicação em tempo real e autenticação, com atenção à segurança mobile e à observabilidade.",
        },
        {
          title: "Qualidade e colaboração técnica",
          text: "Participação em decisões de arquitetura, componentização, gerenciamento de estado e revisão de código. Apoio técnico e compartilhamento de conhecimento com a equipe.",
        },
      ],
      note: "O impacto é apresentado por contribuições qualitativas, sem indicadores quantitativos não verificados.",
    },
    expertise: {
      label: "03 / EXPERTISE",
      title: "Especialização mobile.\nPerspectiva sistêmica.",
      groups: [
        {
          title: "Mobile Engineering",
          subtitle: "Minha especialização principal",
          text: "Experiência multiplataforma, arquitetura de aplicações e ciclo de distribuição mobile.",
          tech: ["React Native", "Expo", "TypeScript", "React", "Zustand", "Zod"],
        },
        {
          title: "Full Stack & Arquitetura",
          subtitle: "A conexão entre as camadas",
          text: "APIs, modelagem de domínio, autenticação e bancos de dados como parte da solução.",
          tech: [
            "Node.js",
            "NestJS",
            "Next.js",
            "Express",
            "PostgreSQL / PostGIS",
            "Prisma",
            "Keycloak",
            "Socket.IO",
          ],
        },
        {
          title: "Infraestrutura & Ferramentas",
          subtitle: "Do desenvolvimento à operação",
          text: "Distribuição, observabilidade e ferramentas para manter aplicações em evolução.",
          tech: [
            "Docker",
            "Dokploy",
            "Linux",
            "Traefik",
            "Git / GitHub",
            "EAS",
            "Sentry",
            "Cursor",
          ],
        },
      ],
    },
    about: {
      label: "04 / SOBRE & ABORDAGEM",
      title: "Engenharia é também\numa forma de pensar.",
      intro:
        "Gosto de investigar o problema antes de escolher a solução. Na engenharia mobile, encontrei um campo em que arquitetura, experiência de uso e evolução do produto precisam avançar juntas.",
      body: "No trabalho com aplicações corporativas, participo de decisões técnicas, revisões e trocas de conhecimento. Busco soluções que possam evoluir com clareza, segurança desde a concepção e colaboração como parte da qualidade.",
      photo: "Foto profissional",
      photoPending: "Espaço reservado para o retrato profissional.",
      principles: [
        {
          title: "Fundamentos antes de atalhos",
          text: "Tipagem, organização e manutenibilidade orientam minhas decisões.",
        },
        {
          title: "IA com responsabilidade",
          text: "Uso inteligência artificial para potencializar entregas, mantendo validação humana e pensamento crítico.",
        },
        {
          title: "Evolução compartilhada",
          text: "Revisões, troca de conhecimento e apoio técnico contribuem para a evolução da equipe.",
        },
      ],
      knowledge: "Conhecimento compartilhado",
      knowledgeText:
        "Iniciativas internas sobre SOLID, segurança mobile e produtividade fazem parte da minha trajetória. Materiais, datas e permissões de divulgação ainda aguardam confirmação.",
    },
    contact: {
      label: "05 / CONTATO",
      title: "Vamos construir\no que vem a seguir.",
      description:
        "Para oportunidades profissionais, troca de conhecimento ou networking, comece por uma conversa direta.",
      pending: "Demais canais aguardam dados confirmados",
      detail:
        "LinkedIn, GitHub, e-mail e currículo só serão apresentados como links quando os dados reais forem fornecidos.",
      whatsapp: "Conversar pelo WhatsApp",
      whatsappNote: "Abre uma conversa com mensagem inicial. O envio é sempre manual.",
      channels: "Outros canais profissionais",
      unavailable: "Não configurado",
      resume: "Currículo PDF",
      backTop: "Voltar ao início",
    },
    footer: "Software Engineer · Mobile Engineering",
    prototype: "Protótipo em revisão",
    cases: {
      back: "Voltar aos projetos",
      overview: "Visão geral",
      role: "Meu papel",
      status: "Estado atual",
      context: "Contexto & problema",
      scope: "Escopo descrito",
      approach: "Abordagem & arquitetura",
      boundaries: "Restrições & validação",
      learning: "Resultados & aprendizados",
      decisions: "Decisões & trade-offs",
      featureStatus: "Estado das funcionalidades",
      delivered: "Entregue",
      inProgress: "Em desenvolvimento",
      planned: "Planejado",
      stack: "Tecnologias do projeto",
      next: "Próximo estudo de caso",
      pending: "Implementação e materiais a confirmar",
      noLinks: "Demonstração e repositório não disponibilizados",
      repository: "Repositório",
      demo: "Demonstração",
      contact: "Vamos conversar sobre engenharia",
      alternatives: "Alternativas",
      decision: "Decisão",
      tradeoff: "Trade-off",
      validation:
        "As informações abaixo refletem o briefing. Não representam confirmação de lançamento ou de todas as funcionalidades entregues.",
      resultText:
        "Não há métricas verificadas ou resultados consolidados para publicação. O estado de cada funcionalidade, as decisões detalhadas e os aprendizados precisam ser revisados com evidências antes da divulgação definitiva.",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      experience: "Experience",
      expertise: "Expertise",
      about: "About",
      contact: "Contact",
    },
    skip: "Skip to content",
    menu: "Open menu",
    close: "Close menu",
    navigation: "Navigation",
    theme: "Choose theme",
    themeAction: "Switch to",
    homeLabel: "ramon. — Back to home",
    expertiseMeta: "01 / CORE · 02 / SYSTEMS · 03 / OPERATIONS",
    errors: {
      notFoundTitle: "Page not found",
      notFoundText: "This page does not exist or has moved.",
      failedTitle: "This page did not load",
      failedText: "You can try again or return home.",
      retry: "Try again",
      home: "Back to home",
    },
    light: "Light",
    dark: "Dark",
    system: "System",
    language: "Switch to Portuguese",
    hero: {
      eyebrow: "SOFTWARE ENGINEERING · MOBILE",
      role: "Software Engineer",
      specialty: "Mobile Engineering · Full Stack perspective",
      description:
        "I build mobile solutions with clear architecture, quality and security, connected to the product end to end. I use AI with human validation and critical thinking.",
      projects: "Explore my work",
      contact: "Get in touch",
      signature: "Engineering evolution.",
      focus: "React Native / Expo / TypeScript",
      scroll: "Explore the work",
    },
    projects: {
      label: "01 / SELECTED PROJECTS",
      title: "The problem first.\nCode with purpose.",
      description:
        "Selected projects connecting mobile specialization, a systems perspective, and engineering decisions.",
      view: "Explore case study",
      pending: "Implementation status to be confirmed",
      concept: "Conceptual composition · not product screenshots",
      real: "Real project record",
      mockup: "Mockup with a real project screenshot",
      diagram: "Conceptual diagram",
      confirmed: "Implementation confirmed",
      released: "Released",
      conceptual: "Concept project · implementation not verified",
      evidence: "Project evidence",
      cineCategory: "Mobile Engineering · Personal project",
      terraCategory: "Full Stack Engineering · Independent project",
      cineTitle: "A mobile experience\nfor exploring cinema.",
      terraTitle: "Engineering for a\ncomplex agricultural domain.",
      cineSummary:
        "A concept for discovering and logging films, connecting the mobile experience, ratings, and watchlists.",
      terraSummary:
        "An agricultural management system bringing together domain modeling, authentication, and geospatial data.",
      cineFocus: "Mobile product / Frontend–backend integration",
      terraFocus: "Architecture / Authentication / Geospatial data",
      privateNote: "Corporate projects are not shown without disclosure authorization.",
    },
    experience: {
      label: "02 / EXPERIENCE",
      title: "Growth beyond\nthe code.",
      description:
        "From building features to contributing to technical decisions, with growing autonomy and responsibility.",
      path: "Internship → Mid-level Mobile Development",
      team: "Enterprise applications · Mobile Squad",
      pending: "Company, official job titles, and dates await disclosure review.",
      items: [
        {
          title: "Mobile development and evolution",
          text: "Development and maintenance of enterprise applications with React Native and Expo, including participation in a migration from React Native CLI to Expo.",
        },
        {
          title: "Integrations and reliability",
          text: "Work on APIs, push notifications, real-time communication, and authentication, with attention to mobile security and observability.",
        },
        {
          title: "Quality and technical collaboration",
          text: "Participation in architecture decisions, componentization, state management, and code reviews. Technical support and knowledge sharing with the team.",
        },
      ],
      note: "Impact is expressed through qualitative contributions, not unverified quantitative indicators.",
    },
    expertise: {
      label: "03 / EXPERTISE",
      title: "Mobile specialization.\nA systems perspective.",
      groups: [
        {
          title: "Mobile Engineering",
          subtitle: "My core specialization",
          text: "Cross-platform experiences, application architecture, and the mobile distribution lifecycle.",
          tech: ["React Native", "Expo", "TypeScript", "React", "Zustand", "Zod"],
        },
        {
          title: "Full Stack & Architecture",
          subtitle: "Connecting the layers",
          text: "APIs, domain modeling, authentication, and databases as part of the solution.",
          tech: [
            "Node.js",
            "NestJS",
            "Next.js",
            "Express",
            "PostgreSQL / PostGIS",
            "Prisma",
            "Keycloak",
            "Socket.IO",
          ],
        },
        {
          title: "Infrastructure & Tools",
          subtitle: "From development to operations",
          text: "Distribution, observability, and tools that support evolving applications.",
          tech: [
            "Docker",
            "Dokploy",
            "Linux",
            "Traefik",
            "Git / GitHub",
            "EAS",
            "Sentry",
            "Cursor",
          ],
        },
      ],
    },
    about: {
      label: "04 / ABOUT & APPROACH",
      title: "Engineering is also\na way of thinking.",
      intro:
        "I like to investigate the problem before choosing a solution. Mobile engineering brings together architecture, user experience, and product evolution in a way that matches how I think.",
      body: "While working on enterprise applications, I contribute to technical decisions, reviews, and knowledge exchange. I look for solutions that can evolve with clarity, security by design, and collaboration as part of engineering quality.",
      photo: "Professional photo",
      photoPending: "Space reserved for a professional portrait.",
      principles: [
        {
          title: "Foundations before shortcuts",
          text: "Typing, organization, and maintainability guide my decisions.",
        },
        {
          title: "Responsible use of AI",
          text: "I use AI to accelerate delivery while maintaining human validation and critical thinking.",
        },
        {
          title: "Shared evolution",
          text: "Reviews, knowledge exchange, and technical support contribute to the team's growth.",
        },
      ],
      knowledge: "Knowledge sharing",
      knowledgeText:
        "Internal initiatives on SOLID, mobile security, and productivity are part of my experience. Materials, dates, and disclosure permissions are still to be confirmed.",
    },
    contact: {
      label: "05 / CONTACT",
      title: "Let’s build\nwhat’s next.",
      description:
        "For professional opportunities, knowledge exchange, or networking, start with a direct conversation.",
      pending: "Additional channels await confirmed details",
      detail:
        "LinkedIn, GitHub, email, and a résumé will only appear as links once their real details are provided.",
      whatsapp: "Chat on WhatsApp",
      whatsappNote: "Opens a conversation with an initial message. Sending is always manual.",
      channels: "Other professional channels",
      unavailable: "Not configured",
      resume: "PDF résumé",
      backTop: "Back to top",
    },
    footer: "Software Engineer · Mobile Engineering",
    prototype: "Prototype under review",
    cases: {
      back: "Back to projects",
      overview: "Overview",
      role: "My role",
      status: "Current status",
      context: "Context & problem",
      scope: "Described scope",
      approach: "Approach & architecture",
      boundaries: "Constraints & validation",
      learning: "Results & learnings",
      decisions: "Decisions & trade-offs",
      featureStatus: "Feature status",
      delivered: "Delivered",
      inProgress: "In development",
      planned: "Planned",
      stack: "Project technologies",
      next: "Next case study",
      pending: "Implementation and materials to be confirmed",
      noLinks: "Demo and repository not provided",
      repository: "Repository",
      demo: "Live demo",
      contact: "Let’s talk engineering",
      alternatives: "Alternatives",
      decision: "Decision",
      tradeoff: "Trade-off",
      validation:
        "The information below reflects the brief. It does not confirm a release or that all described features have been delivered.",
      resultText:
        "There are no verified metrics or consolidated results for publication. Feature status, detailed decisions, and learnings require evidence-based review before final disclosure.",
    },
  },
} satisfies Record<Locale, unknown>;

export const projectIds = ["cinemap", "terra-valor"] as const;
export type ProjectId = (typeof projectIds)[number];

export type ProjectMediaAsset = {
  kind: "screenshot" | "mobile-mockup" | "web-interface" | "diagram";
  src: string;
  approved: boolean;
  width: number;
  height: number;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
};

export type ProjectLink = {
  href: string;
  approved: boolean;
};

export type ProjectRecord = {
  name: string;
  kind: "personal" | "independent";
  disclosure: "allowed";
  implementation: "unconfirmed" | "confirmed";
  released: boolean;
  repository: ProjectLink | null;
  demo: ProjectLink | null;
  stack: readonly string[];
  media: ProjectMediaAsset | null;
  evidence: ProjectMediaAsset[];
};

export const projectRecords: Record<ProjectId, ProjectRecord> = {
  cinemap: {
    name: "CineMap",
    kind: "personal",
    disclosure: "allowed",
    implementation: "unconfirmed",
    released: false,
    repository: null,
    demo: null,
    stack: ["React Native", "Node.js / Express", "TypeScript", "Prisma", "MySQL"],
    media: null,
    evidence: [],
  },
  "terra-valor": {
    name: "Terra Valor",
    kind: "independent",
    disclosure: "allowed",
    implementation: "unconfirmed",
    released: false,
    repository: null,
    demo: null,
    stack: ["Next.js", "NestJS", "Keycloak", "PostgreSQL / PostGIS"],
    media: null,
    evidence: [],
  },
};

export type FeatureState = "delivered" | "in-progress" | "planned";
export type CaseText = {
  category: string;
  title: string;
  description: string;
  role: string;
  context: string;
  problem: string;
  scope: string[];
  architecture: { title: string; text: string }[];
  boundaries: string;
  decisions: {
    title: string;
    context: string;
    alternatives: string[];
    decision: string;
    tradeoff: string;
    result: string;
  }[];
  features: { title: string; state: FeatureState; evidence: string }[];
  outcomes: string[];
  learnings: string[];
};

export const caseContent: Record<Locale, Record<ProjectId, CaseText>> = {
  pt: {
    cinemap: {
      category: "Mobile Engineering · Projeto pessoal",
      title: "Uma experiência mobile para explorar o cinema.",
      description:
        "Da descoberta de filmes ao registro de experiências: uma proposta de produto que conecta interface mobile e serviços backend.",
      role: "Concepção de produto mobile e integração entre frontend e backend, conforme o escopo descrito.",
      context:
        "CineMap é um projeto de aplicativo inspirado em experiências de descoberta e registro de filmes. A proposta reúne detalhes de títulos, avaliações, reviews e listas de interesse em uma jornada mobile.",
      problem:
        "O desafio de produto proposto é conectar descoberta, organização e registro de filmes em uma experiência consistente. A implementação e os fluxos disponíveis ainda precisam de confirmação.",
      scope: [
        "Descoberta e detalhes de filmes",
        "Avaliações e reviews",
        "Listas de interesse",
        "Integração da aplicação mobile com o backend",
      ],
      architecture: [
        {
          title: "Experiência mobile",
          text: "React Native é a tecnologia descrita para o aplicativo. A proposta permite explorar navegação, organização de conteúdo e experiência de uso mobile.",
        },
        {
          title: "Serviços e dados",
          text: "O backend descrito utiliza Node.js/Express, TypeScript, Prisma e MySQL. Validação e arquitetura fazem parte dos temas a documentar com exemplos reais.",
        },
      ],
      boundaries:
        "Telas próprias, funcionalidades disponíveis e decisões detalhadas ainda precisam de revisão. Não há confirmação de publicação, usuários ativos ou links públicos. A composição visual desta página é conceitual.",
      decisions: [],
      features: [],
      outcomes: [],
      learnings: [],
    },
    "terra-valor": {
      category: "Full Stack Engineering · Projeto independente",
      title: "Engenharia para um domínio agrícola complexo.",
      description:
        "Gestão agrícola como contexto para conectar modelagem de domínio, autenticação, dados geoespaciais e infraestrutura.",
      role: "Atuação na estruturação de uma solução Full Stack e no domínio descrito; detalhes de implementação a validar.",
      context:
        "Terra Valor é um sistema de gestão agrícola cujo domínio envolve propriedades, talhões, safras, ciclos e operações agrícolas. O projeto reúne diferentes camadas de engenharia em uma solução integrada.",
      problem:
        "O domínio exige organizar entidades e relações complexas, considerando acesso por perfis, auditoria e informações geográficas. O estado de cada funcionalidade precisa ser separado do escopo planejado.",
      scope: [
        "Propriedades, talhões, safras e ciclos",
        "Operações agrícolas",
        "Controle de acesso por perfis e auditoria",
        "Dados geoespaciais e armazenamento de arquivos",
      ],
      architecture: [
        {
          title: "Aplicação e domínio",
          text: "O briefing descreve frontend em Next.js e backend em NestJS, com foco na modelagem do domínio agrícola e na estruturação das aplicações.",
        },
        {
          title: "Identidade e dados",
          text: "Keycloak é descrito para autenticação; PostgreSQL/PostGIS para dados e recursos geoespaciais. Autorização, auditoria e arquivos integram o escopo a validar.",
        },
      ],
      boundaries:
        "Não serão expostos dados de clientes ou ambientes privados. Funcionalidades implementadas, lançamento, demonstrações e disponibilidade pública precisam ser confirmados. O diagrama é conceitual, não uma documentação validada de produção.",
      decisions: [],
      features: [],
      outcomes: [],
      learnings: [],
    },
  },
  en: {
    cinemap: {
      category: "Mobile Engineering · Personal project",
      title: "A mobile experience for exploring cinema.",
      description:
        "From film discovery to logging experiences: a product concept connecting a mobile interface and backend services.",
      role: "Mobile product conception and frontend–backend integration, according to the described scope.",
      context:
        "CineMap is an application project inspired by film discovery and logging experiences. Its concept brings title details, ratings, reviews, and watchlists into a mobile journey.",
      problem:
        "The proposed product challenge is to connect discovery, organization, and film logging in a consistent experience. Implementation and available flows still need confirmation.",
      scope: [
        "Film discovery and details",
        "Ratings and reviews",
        "Watchlists",
        "Mobile application and backend integration",
      ],
      architecture: [
        {
          title: "Mobile experience",
          text: "React Native is the described application technology. The concept provides a setting for exploring navigation, content organization, and mobile user experience.",
        },
        {
          title: "Services and data",
          text: "The described backend uses Node.js/Express, TypeScript, Prisma, and MySQL. Validation and architecture are topics to document with real examples.",
        },
      ],
      boundaries:
        "Original screens, available features, and detailed decisions still need review. Release, active users, and public links are not confirmed. This page's visual composition is conceptual.",
      decisions: [],
      features: [],
      outcomes: [],
      learnings: [],
    },
    "terra-valor": {
      category: "Full Stack Engineering · Independent project",
      title: "Engineering for a complex agricultural domain.",
      description:
        "Agricultural management as a context for connecting domain modeling, authentication, geospatial data, and infrastructure.",
      role: "Work on structuring a Full Stack solution and the described domain; implementation details to be validated.",
      context:
        "Terra Valor is an agricultural management system covering properties, plots, harvests, cycles, and agricultural operations. The project connects multiple engineering layers in an integrated solution.",
      problem:
        "The domain requires organizing complex entities and relationships while considering role-based access, auditing, and geographic information. Delivered features need to be distinguished from planned scope.",
      scope: [
        "Properties, plots, harvests, and cycles",
        "Agricultural operations",
        "Role-based access and auditing",
        "Geospatial data and file storage",
      ],
      architecture: [
        {
          title: "Application and domain",
          text: "The brief describes a Next.js frontend and NestJS backend, with a focus on agricultural domain modeling and application structure.",
        },
        {
          title: "Identity and data",
          text: "Keycloak is described for authentication; PostgreSQL/PostGIS for data and geospatial capabilities. Authorization, auditing, and files are part of the scope awaiting validation.",
        },
      ],
      boundaries:
        "No client data or private environments will be exposed. Implemented features, release, demos, and public availability need confirmation. The diagram is conceptual, not validated production documentation.",
      decisions: [],
      features: [],
      outcomes: [],
      learnings: [],
    },
  },
};

export function portfolioMeta(page: "home" | ProjectId, locale: Locale) {
  const title =
    page === "home"
      ? "Ramon Dias — Software Engineer · ramon."
      : `${projectRecords[page].name} — Ramon Dias · ramon.`;
  const description =
    page === "home"
      ? locale === "en"
        ? "Ramon Dias: Software Engineer specializing in mobile, with an end-to-end perspective. Projects, experience, and engineering approach."
        : "Ramon Dias: Software Engineer especializado em mobile, com visão de ponta a ponta. Projetos, experiência e abordagem de engenharia."
      : caseContent[locale][page].description;
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: indexingPolicy() },
  ];
}

export function getContent(locale: Locale) {
  return content[locale];
}

export function isProjectId(value: string): value is ProjectId {
  return (projectIds as readonly string[]).includes(value);
}
