import type { Locale } from "./portfolio";

export const demoProjects = [
  {
    slug: "mobile",
    name: "Pulse",
    demo: true,
    stack: ["React Native", "Expo", "TypeScript", "Zustand", "Zod"],
    pt: {
      category: "MOBILE / BEM-ESTAR",
      tagline: "Pequenos hábitos. Grandes mudanças.",
      description:
        "Conceito de aplicativo multiplataforma para organizar hábitos e acompanhar uma rotina mais equilibrada.",
      role: "Papel proposto: engenharia mobile e arquitetura.",
      sections: [
        "Pulse é um projeto fictício de bem-estar. O conceito explora como uma experiência mobile clara pode ajudar pessoas a organizar hábitos sem excesso de informação.",
        "Cenário proposto: pessoas que precisam conciliar rotina, autocuidado e objetivos pessoais em um único aplicativo.",
        "O desafio conceitual é reduzir a fricção do registro diário e manter o histórico acessível, mesmo sem conexão.",
        "Neste cenário demonstrativo, o papel proposto abrange arquitetura mobile, interface, gerenciamento de estado, validação e planejamento de testes. Não representa uma entrega profissional realizada.",
        "Arquitetura proposta organizada por funcionalidades, com separação entre apresentação, domínio e dados. Estado de interface em Zustand e contratos validados com Zod.",
        "React Native e Expo para a experiência multiplataforma, TypeScript para contratos tipados, Zustand para estado e Zod para validação.",
        "Estratégia proposta: testes de regras de hábitos, acessibilidade, validação de entrada e armazenamento local sem dados sensíveis no registro de eventos.",
        "Fluxo conceitual: entendimento do problema, prototipação, implementação incremental e revisão humana de código assistido por IA.",
        "Nenhum resultado real ou métrica é atribuído a este conceito. Hipóteses a validar: clareza do fluxo, facilidade de registro e consistência da sincronização.",
        "A composição de dispositivo no portfólio é uma ilustração criada para este conceito, não uma captura de um produto publicado.",
      ],
    },
    en: {
      category: "MOBILE / WELLNESS",
      tagline: "Small habits. Meaningful change.",
      description:
        "A cross-platform app concept for organizing habits and building a more balanced routine.",
      role: "Proposed role: mobile engineering and architecture.",
      sections: [
        "Pulse is a fictional wellness project. The concept explores how a clear mobile experience can help people organize habits without information overload.",
        "Proposed scenario: people balancing daily routines, self-care, and personal goals in one application.",
        "The conceptual challenge is to reduce friction in daily logging and keep history accessible, including offline.",
        "In this demonstration, the proposed role covers mobile architecture, interface, state management, validation, and test planning. This is not a completed professional engagement.",
        "Proposed feature-based architecture separates presentation, domain, and data. Interface state uses Zustand, with contracts validated by Zod.",
        "React Native and Expo for cross-platform experiences, TypeScript for typed contracts, Zustand for state, and Zod for validation.",
        "Proposed strategy: habit rule tests, accessibility, input validation, and local storage without sensitive data in event logs.",
        "Conceptual flow: problem discovery, prototyping, incremental implementation, and human review of AI-assisted code.",
        "No real results or metrics are attributed to this concept. Hypotheses to validate: flow clarity, ease of logging, and synchronization consistency.",
        "The device composition is an illustration created for this concept, not a screenshot of a published product.",
      ],
    },
  },
  {
    slug: "engineering",
    name: "Nexus",
    demo: true,
    stack: ["NestJS", "PostgreSQL", "Prisma", "Docker", "TypeScript"],
    pt: {
      category: "BACKEND / ARQUITETURA",
      tagline: "Conexões simples. Sistemas sólidos.",
      description:
        "Conceito de plataforma de serviços que conecta aplicações mobile a uma arquitetura modular e segura.",
      role: "Papel proposto: arquitetura de serviços e integrações.",
      sections: [
        "Nexus é um projeto fictício de arquitetura de serviços para produtos mobile. O conceito demonstra uma abordagem modular de integração.",
        "Cenário proposto: um produto digital que precisa de contratos consistentes entre diferentes aplicações e serviços.",
        "Os desafios conceituais incluem evolução de contratos, isolamento de responsabilidades, autenticação e observabilidade.",
        "Papel proposto neste cenário: modelagem de domínio, contratos, camada de persistência e estratégia de implantação. Nenhuma contribuição profissional real é atribuída.",
        "Arquitetura proposta com módulos por domínio, fronteiras de serviço explícitas, DTOs validados e repositórios isolando a persistência.",
        "NestJS para serviços, PostgreSQL para persistência, Prisma para acesso a dados, Docker para ambientes reproduzíveis e TypeScript para contratos.",
        "Plano proposto: validação de entradas, autorização por recurso, testes de integração e registros sem credenciais ou informações pessoais.",
        "Processo conceitual: mapear requisitos, definir limites de domínio, implementar um fluxo vertical e validar contratos de ponta a ponta.",
        "O conceito não possui métricas ou resultados reais. A evolução prevista inclui validação de contratos, testes de recuperação e revisão da complexidade operacional.",
        "O diagrama apresentado é uma ilustração conceitual de camadas, não a arquitetura de um sistema em produção.",
      ],
    },
    en: {
      category: "BACKEND / ARCHITECTURE",
      tagline: "Simple connections. Solid systems.",
      description:
        "A service platform concept connecting mobile applications to a modular, secure architecture.",
      role: "Proposed role: service architecture and integrations.",
      sections: [
        "Nexus is a fictional service architecture project for mobile products. The concept demonstrates a modular integration approach.",
        "Proposed scenario: a digital product requiring consistent contracts across applications and services.",
        "Conceptual challenges include contract evolution, responsibility isolation, authentication, and observability.",
        "Proposed role: domain modeling, contracts, persistence, and deployment strategy. No real professional contribution is attributed.",
        "Proposed architecture: domain-based modules, explicit service boundaries, validated DTOs, and repositories isolating persistence.",
        "NestJS for services, PostgreSQL for persistence, Prisma for data access, Docker for reproducible environments, and TypeScript for contracts.",
        "Proposed plan: input validation, per-resource authorization, integration tests, and logs without credentials or personal information.",
        "Conceptual process: map requirements, define domain boundaries, implement a vertical flow, and validate contracts end to end.",
        "This concept has no real metrics or results. Planned evolution includes contract validation, recovery tests, and operational complexity review.",
        "The diagram is a conceptual layer illustration, not the architecture of a production system.",
      ],
    },
  },
];

export function getProject(slug: string) {
  return demoProjects.find((project) => project.slug === slug);
}

export function demoLabel(locale: Locale) {
  return locale === "pt" ? "Projeto demonstrativo" : "Demonstration project";
}
