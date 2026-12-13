import type { Locale } from "@/config/locale";
import { indexingPolicy } from "@/features/portfolio/presentation";
import type { ProjectId } from "@/features/portfolio/project-ids";

export { isProjectId, projectIds, type ProjectId } from "@/features/portfolio/project-ids";

/**
 * Lovable `content.ts` @ ba27f721… - bilingual copy + projectRecords + caseContent.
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
    homeLabel: "ramon. - Voltar ao início",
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
      real: "Registro real do projeto",
      mockup: "Mockup com captura real do projeto",
      diagram: "Diagrama conceitual",
      confirmed: "Implementação confirmada",
      released: "Publicado",
      inProduction: "Em produção",
      openProduction: "Acessar o aplicativo",
      captureGallery: "Capturas do aplicativo",
      productionScope: "Funcionalidades entregues",
      productionArchitecture: "Arquitetura e DevOps",
      productionDelivery: "Entrega em produção",
      conceptual: "Projeto conceitual · implementação não verificada",
      evidence: "Evidências do projeto",
      cards: {
        "lms-evolog": {
          category: "Aplicativo Android · Logística",
          title: "Registro de atividades no armazém.",
          summary:
            "Desenvolvi e publiquei um app para operadores registrarem suas atividades e gestores acompanharem a execução no armazém.",
          focus: "Arquitetura mobile · Cache de buscas",
        },
        "evolog-comercial": {
          category: "Aplicativo Android e iOS · Logística",
          title: "Acompanhamento de entregas, notas fiscais e estoque.",
          summary:
            "Migrei o aplicativo de React Native CLI para Expo e reduzi o tempo da busca de clientes de cerca de 25 s para 2,5 s.",
          focus: "Migração para Expo · Desempenho de busca",
        },
      },
      privateNote: "Projetos corporativos não são exibidos sem autorização de divulgação.",
    },
    experience: {
      label: "02 / EXPERIÊNCIA",
      title: "Experiência profissional",
      description:
        "Minha trajetória na engenharia de software é marcada pela evolução contínua das minhas responsabilidades técnicas. Comecei no desenvolvimento e na manutenção de aplicações mobile e evoluí para a definição de arquiteturas, modernização de sistemas e condução do ciclo de desenvolvimento, da concepção à publicação de aplicativos.",
      path: "Estágio → Desenvolvimento Mobile Pleno",
      team: "Aplicações corporativas · Squad Mobile",
      pending: "Empresa, cargos e períodos oficiais serão publicados após revisão.",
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
      photo: "Retrato de Ramon Dias",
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
        "Artigos em português sobre desenvolvimento mobile, React e arquitetura de software.",
      allArticles: "Ver todos os artigos no Medium",
    },
    contact: {
      label: "05 / CONTATO",
      title: "Vamos construir\no que vem a seguir.",
      description:
        "Para oportunidades profissionais, troca de conhecimento ou networking, comece por uma conversa direta.",
      pending: "Canais adicionais em preparação",
      detail:
        "Outros canais aparecem aqui assim que estiverem disponíveis.",
      whatsapp: "Conversar pelo WhatsApp",
      whatsappNote: "Abre uma conversa com mensagem inicial. O envio é sempre manual.",
      channels: "Outros canais profissionais",
      unavailable: "Em breve",
      resume: "Ver currículo",
      backTop: "Voltar ao topo",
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
      openGooglePlay: "Ver na Google Play",
      openAppStore: "Ver na App Store",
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
    homeLabel: "ramon. - Back to home",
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
      real: "Real project record",
      mockup: "Mockup with a real project screenshot",
      diagram: "Conceptual diagram",
      confirmed: "Implementation confirmed",
      released: "Released",
      inProduction: "In production",
      openProduction: "Open the app",
      captureGallery: "App screenshots",
      productionScope: "Delivered features",
      productionArchitecture: "Architecture and DevOps",
      productionDelivery: "Production release",
      conceptual: "Concept project · implementation not verified",
      evidence: "Project evidence",
      cards: {
        "lms-evolog": {
          category: "Android app · Logistics",
          title: "Activity tracking for warehouse operations.",
          summary:
            "I built and released an app for warehouse operators to log activities and managers to track their progress.",
          focus: "Mobile architecture · Search caching",
        },
        "evolog-comercial": {
          category: "Android and iOS app · Logistics",
          title: "Delivery, invoice, and inventory tracking.",
          summary:
            "I migrated the app from React Native CLI to Expo and cut customer search time from about 25 seconds to 2.5 seconds.",
          focus: "Expo migration · Search performance",
        },
      },
      privateNote: "Corporate projects are not shown without disclosure authorization.",
    },
    experience: {
      label: "02 / EXPERIENCE",
      title: "Professional Experience",
      description:
        "My software engineering journey has been shaped by continuously expanding technical responsibilities. I started by developing and maintaining mobile applications and progressed into defining architectures, modernizing systems, and managing the development lifecycle, from initial design to application release.",
      path: "Internship → Mid-level Mobile Development",
      team: "Enterprise applications · Mobile Squad",
      pending: "Company, titles, and dates will be published after review.",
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
      photo: "Portrait of Ramon Dias",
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
        "Articles in Portuguese on mobile development, React, and software architecture.",
      allArticles: "View all articles on Medium",
    },
    contact: {
      label: "05 / CONTACT",
      title: "Let’s build\nwhat’s next.",
      description:
        "For professional opportunities, knowledge exchange, or networking, start with a direct conversation.",
      pending: "Additional channels in preparation",
      detail:
        "Additional channels appear here as they become available.",
      whatsapp: "Chat on WhatsApp",
      whatsappNote: "Opens a conversation with an initial message. Sending is always manual.",
      channels: "Other professional channels",
      unavailable: "Coming soon",
      resume: "View résumé",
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
      openGooglePlay: "View on Google Play",
      openAppStore: "View on the App Store",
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

export const mediumProfile = "https://medium.com/@ramondiasmonteiro";

export const featuredArticles = [
  {
    href: `${mediumProfile}/react-native-com-expo-como-implementar-dark-light-mode-usando-unistyles-671783a4951b`,
    pt: {
      title: "Dark e Light Mode com Expo e Unistyles",
      description: "Como implementar temas claro e escuro em um aplicativo React Native.",
    },
    en: {
      title: "Light and dark themes with Expo and Unistyles",
      description: "How to implement light and dark themes in a React Native app.",
    },
  },
  {
    href: `${mediumProfile}/dominando-o-useeffect-no-react-conceitos-boas-pr%C3%A1ticas-e-erros-comuns-d8c318256098`,
    pt: {
      title: "Dominando o useEffect no React",
      description: "Como usar efeitos, lidar com dependências e evitar erros comuns.",
    },
    en: {
      title: "Mastering useEffect in React",
      description: "How to use effects, handle dependencies, and avoid common mistakes.",
    },
  },
  {
    href: `${mediumProfile}/entendendo-o-d-do-solid-dependency-inversion-principle-02d8280f0fdf`,
    pt: {
      title: "O D do SOLID - Inversão de Dependência",
      description: "Como usar abstrações para reduzir o acoplamento entre módulos.",
    },
    en: {
      title: "The D in SOLID - Dependency Inversion",
      description: "How abstractions reduce coupling between modules.",
    },
  },
] as const;

export type ProjectMediaAsset = {
  kind: "screenshot" | "mobile-mockup" | "web-interface" | "diagram";
  device?: "desktop" | "mobile";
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
  kind: "personal" | "independent" | "corporate";
  disclosure: "allowed";
  implementation: "unconfirmed" | "confirmed";
  released: boolean;
  repository: ProjectLink | null;
  demo: ProjectLink | null;
  production?: ProjectLink;
  googlePlay?: ProjectLink;
  appStore?: ProjectLink;
  stack: readonly string[];
  media: ProjectMediaAsset | null;
  evidence: ProjectMediaAsset[];
};

export const projectRecords: Record<ProjectId, ProjectRecord> = {
  "lms-evolog": {
    name: "Evolog LMS",
    kind: "corporate",
    disclosure: "allowed",
    implementation: "confirmed",
    released: true,
    repository: null,
    demo: null,
    googlePlay: {
      href: "https://play.google.com/store/apps/details?id=com.lms.evolog",
      approved: true,
    },
    stack: ["React Native", "Expo", "React Query", "Zod", "MMKV"],
    media: {
      kind: "mobile-mockup",
      src: "/projects/lms-evolog/capa.webp",
      approved: true,
      width: 1800,
      height: 1280,
      alt: {
        pt: "Dois mockups do Evolog LMS mostram o registro de uma atividade e a lista de atividades do gestor.",
        en: "Two Evolog LMS mockups show an activity being logged and the manager's activity list.",
      },
      caption: {
        pt: "Telas de operador e gestor divulgadas na Google Play",
        en: "Operator and manager screens from Google Play",
      },
    },
    evidence: [
      {
        kind: "mobile-mockup",
        src: "/projects/lms-evolog/operador.webp",
        approved: true,
        width: 1242,
        height: 2688,
        alt: {
          pt: "Tela do operador com a atividade em andamento, os horários e o botão para finalizar o registro.",
          en: "Operator screen with an activity in progress, its timing, and a button to finish logging it.",
        },
        caption: {
          pt: "Registro de atividade pelo operador, na Google Play",
          en: "Operator activity logging, from Google Play",
        },
      },
      {
        kind: "mobile-mockup",
        src: "/projects/lms-evolog/gestor.webp",
        approved: true,
        width: 1242,
        height: 2688,
        alt: {
          pt: "Tela do gestor com filtros, lista de atividades e botão para atribuir uma atividade.",
          en: "Manager screen with filters, an activity list, and a button to assign an activity.",
        },
        caption: {
          pt: "Acompanhamento de atividades pelo gestor, na Google Play",
          en: "Activity tracking for managers, from Google Play",
        },
      },
    ],
  },
  "evolog-comercial": {
    name: "Evolog",
    kind: "corporate",
    disclosure: "allowed",
    implementation: "confirmed",
    released: true,
    repository: null,
    demo: null,
    googlePlay: {
      href: "https://play.google.com/store/apps/details?id=com.comercial",
      approved: true,
    },
    appStore: {
      href: "https://apps.apple.com/br/app/evolog/id1558292870",
      approved: true,
    },
    stack: ["React Native", "Expo", "Zod", "MMKV"],
    media: {
      kind: "mobile-mockup",
      src: "/projects/evolog-comercial/capa.webp",
      approved: true,
      width: 1800,
      height: 1280,
      alt: {
        pt: "Dois mockups do Evolog mostram a busca de clientes e o painel de estoque do armazém.",
        en: "Two Evolog mockups show the customer search and warehouse inventory dashboard.",
      },
      caption: {
        pt: "Busca de clientes e estoque do Evolog, na Google Play",
        en: "Evolog customer search and inventory, from Google Play",
      },
    },
    evidence: [
      {
        kind: "mobile-mockup",
        src: "/projects/evolog-comercial/busca-de-clientes.webp",
        approved: true,
        width: 1320,
        height: 2868,
        alt: {
          pt: "Tela do Evolog com filtros de filial e de cliente e uma lista de clientes encontrados.",
          en: "Evolog screen with branch and customer filters and a list of matching customers.",
        },
        caption: {
          pt: "Busca de clientes, na Google Play",
          en: "Customer search, from Google Play",
        },
      },
      {
        kind: "mobile-mockup",
        src: "/projects/evolog-comercial/estoque.webp",
        approved: true,
        width: 1320,
        height: 2868,
        alt: {
          pt: "Tela do Evolog com indicadores de estoque e movimentação no armazém.",
          en: "Evolog screen with inventory and stock movement indicators for a warehouse.",
        },
        caption: {
          pt: "Painel de estoque, na Google Play",
          en: "Inventory dashboard, from Google Play",
        },
      },
    ],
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
    "lms-evolog": {
      category: "Aplicativo Android · Logística",
      title: "Registro e acompanhamento de atividades no armazém",
      description:
        "O Evolog LMS reúne o apontamento de tarefas operacionais, o tempo gasto em cada atividade e a distribuição de trabalho em um app para operadores e gestores de armazém.",
      role: "Defini a arquitetura, desenvolvi o aplicativo de ponta a ponta, fiz a publicação na Google Play e sigo implementando melhorias.",
      context:
        "O app atende equipes de armazém que precisam registrar tarefas diretas sem medição por volume e atividades indiretas.",
      problem:
        "O operador precisa registrar quando iniciou e concluiu uma atividade. O gestor precisa atribuir tarefas e acompanhar o que a equipe já executou.",
      scope: [],
      architecture: [
        {
          title: "Arquitetura do aplicativo",
          text: "Defini a arquitetura mobile em React Native e Expo. Usei Zod para validação de dados e MMKV para armazenamento local.",
        },
        {
          title: "Cache de resultados de busca",
          text: "Usei React Query para guardar os resultados das buscas no aplicativo. Ao repetir uma busca, o app pode mostrar de imediato os dados já carregados. Quando esses dados ainda estão válidos, o app evita uma nova requisição à API e reduz a carga sobre o servidor.",
        },
      ],
      boundaries: "",
      decisions: [],
      features: [
        {
          title: "Apontamento e histórico do operador",
          state: "delivered",
          evidence: "O operador pode iniciar, pausar e concluir atividades, acompanhar o tempo gasto e consultar o histórico. A galeria mostra uma atividade em andamento.",
        },
        {
          title: "Atribuição e acompanhamento pelo gestor",
          state: "delivered",
          evidence: "O gestor pode atribuir tarefas aos operadores e consultar os registros da equipe. A tela publicada mostra a lista de atividades e os filtros de acompanhamento.",
        },
      ],
      outcomes: ["Publiquei o app Android na Google Play e sigo entregando melhorias."],
      learnings: [],
    },
    "evolog-comercial": {
      category: "Aplicativo Android e iOS · Logística",
      title: "Migração para Expo e melhoria de desempenho nas buscas",
      description:
        "O Evolog reúne o acompanhamento de entregas, a consulta de notas fiscais e estoque e o contato com o atendimento em um aplicativo para Android e iOS.",
      role: "Refatorei o aplicativo, defini a nova arquitetura mobile e conduzi a migração para Expo. Sou responsável pelas publicações na Google Play e na App Store e sigo entregando melhorias.",
      context:
        "Clientes usam o app para consultar informações de suas operações logísticas e acompanhar o andamento das entregas.",
      problem:
        "A base legada em React Native CLI dificultava a manutenção, e a busca de clientes demorava a retornar os resultados.",
      scope: [],
      architecture: [
        {
          title: "Arquitetura mobile",
          text: "Defini a nova arquitetura em React Native com Expo para facilitar a manutenção e a evolução do código. A stack inclui Zod para validação de dados e MMKV para armazenamento local.",
        },
      ],
      boundaries:
        "Comparei os planos de execução antes e depois do ajuste e validei que a consulta retornava o mesmo resultado.",
      decisions: [],
      features: [
        {
          title: "Migração do aplicativo para Expo",
          state: "delivered",
          evidence: "Reestruturei a base de código que vinha do React Native CLI para reduzir a complexidade da manutenção.",
        },
        {
          title: "Otimização da busca de clientes",
          state: "delivered",
          evidence: "Ajustei a consulta de busca de clientes no banco de dados.",
        },
      ],
      outcomes: [
        "Na comparação antes e depois do ajuste, o tempo da busca de clientes caiu de cerca de 25 s para 2,5 s.",
      ],
      learnings: [],
    },
  },
  en: {
    "lms-evolog": {
      category: "Android app · Logistics",
      title: "Logging and tracking warehouse activities",
      description:
        "Evolog LMS brings task logging, time tracking, and work assignments into one app for warehouse operators and managers.",
      role: "I defined the architecture, built the app end to end, published it on Google Play, and continue to ship improvements.",
      context:
        "The app serves warehouse teams that need to log direct tasks that lack a volume-based measure, as well as indirect activities.",
      problem:
        "Operators need to record when they start and finish an activity. Managers need to assign work and track what their teams have completed.",
      scope: [],
      architecture: [
        {
          title: "App architecture",
          text: "I designed the mobile architecture with React Native and Expo. I used Zod for data validation and MMKV for local storage.",
        },
        {
          title: "Caching search results",
          text: "I used React Query to cache search results in the app. Users can see previously loaded results immediately when they repeat a search. If the cached data is still fresh, the app can skip another API request and reduce server load.",
        },
      ],
      boundaries: "",
      decisions: [],
      features: [
        {
          title: "Operator activity logging and history",
          state: "delivered",
          evidence: "Operators can start, pause, and finish activities, track time spent, and review their history. The gallery shows an activity in progress.",
        },
        {
          title: "Task assignment and tracking for managers",
          state: "delivered",
          evidence: "Managers can assign tasks to operators and review team records. The published screen shows the activity list and tracking filters.",
        },
      ],
      outcomes: ["I released the Android app on Google Play and continue to deliver improvements."],
      learnings: [],
    },
    "evolog-comercial": {
      category: "Android and iOS app · Logistics",
      title: "Expo migration and faster search",
      description:
        "Evolog brings delivery tracking, invoice and inventory lookup, and customer support into one app for Android and iOS.",
      role: "I refactored the app, designed its new mobile architecture, and led the migration to Expo. I manage releases on Google Play and the App Store and continue to ship improvements.",
      context:
        "Customers use the app to check information about their logistics operations and track the progress of deliveries.",
      problem:
        "The legacy React Native CLI codebase was difficult to maintain, and customer searches were slow to return results.",
      scope: [],
      architecture: [
        {
          title: "Mobile architecture",
          text: "I designed a new React Native and Expo architecture to make the app easier to maintain and extend. The stack includes Zod for data validation and MMKV for local storage.",
        },
      ],
      boundaries:
        "I compared the execution plans before and after tuning the query and verified that it returned the same results.",
      decisions: [],
      features: [
        {
          title: "App migration to Expo",
          state: "delivered",
          evidence: "I restructured the React Native CLI codebase to simplify ongoing maintenance.",
        },
        {
          title: "Customer search optimization",
          state: "delivered",
          evidence: "I tuned the database query behind the customer search.",
        },
      ],
      outcomes: [
        "In the before-and-after comparison, customer search time fell from about 25 seconds to 2.5 seconds.",
      ],
      learnings: [],
    },
  },
};

export function portfolioMeta(page: "home" | ProjectId, locale: Locale) {
  const title =
    page === "home"
      ? "Ramon Dias - Software Engineer · ramon."
      : `${projectRecords[page].name} - Ramon Dias · ramon.`;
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
