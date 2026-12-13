import type { Locale } from "@/config/locale";

/**
 * Experience model - Lovable `experience.ts` @ ba27f721…
 * No dates, employers or milestones inferred from narrative copy.
 */

export type ExperienceEntry = {
  id: string;
  approved: boolean;
  role: Record<Locale, string>;
  company: string | null;
  start: string | null;
  end: string | "current" | null;
  responsibilities: Record<Locale, string[]>;
  evidence: Record<Locale, string[]>;
};

const bravo = "Bravo - Serviços Logísticos";

export const professionalExperience: ExperienceEntry[] = [
  {
    id: "bravo-pleno-iii",
    approved: true,
    role: {
      pt: "Desenvolvedor Mobile Pleno III",
      en: "Mid-Level Mobile Developer III",
    },
    company: bravo,
    start: "2026-10",
    end: "current",
    responsibilities: {
      pt: [
        "Defini a nova arquitetura do Evolog Comercial, refatorei sua base legada em React Native CLI e conduzi a migração para Expo, modernizando a estrutura do aplicativo. Sou responsável pelas publicações na Google Play e na App Store.",
        "Com a migração para Expo, os builds passaram de cerca de 1 hora na máquina local para até 25 minutos na nuvem. A equipe pode continuar usando o computador enquanto o build roda.",
        "Otimizei a consulta de clientes do Evolog Comercial, reduzindo o tempo de resposta observado de aproximadamente 25 segundos para 2,5 segundos - uma redução de 90%. Analisei os planos de execução e validei a equivalência dos resultados retornados.",
        "Defini a arquitetura e desenvolvi o Evolog LMS de ponta a ponta, conduzindo o projeto desde sua concepção técnica até a publicação na Google Play.",
        "Implementei estratégias de cache com React Query no Evolog LMS, reduzindo chamadas repetidas à API e tornando mais rápida a exibição de dados previamente carregados.",
      ],
      en: [
        "Defined the new architecture for Evolog Comercial, refactored its legacy React Native CLI codebase, and led its migration to Expo, modernizing the application structure. I am responsible for releases to Google Play and the App Store.",
        "After the Expo migration, builds went from about an hour on a local machine to at most 25 minutes in the cloud. Developers can keep using their computers while a build runs.",
        "Optimized Evolog Comercial's customer lookup query, reducing the observed response time from approximately 25 seconds to 2.5 seconds - a 90% reduction. I analyzed query execution plans and verified that the optimized query returned equivalent results.",
        "Defined the architecture and developed Evolog LMS end-to-end, taking the project from initial technical design through its release on Google Play.",
        "Implemented caching strategies with React Query in Evolog LMS, reducing redundant API requests and improving the display speed of previously loaded data.",
      ],
    },
    evidence: { pt: [], en: [] },
  },
  {
    id: "bravo-pleno-ii",
    approved: true,
    role: {
      pt: "Desenvolvedor Mobile Pleno II",
      en: "Mid-Level Mobile Developer II",
    },
    company: bravo,
    start: "2025-09",
    end: "2026-10",
    responsibilities: {
      pt: [
        "Desenvolvi e mantive aplicações Android e iOS com React Native, Expo e TypeScript, participando de decisões arquiteturais e da evolução técnica dos projetos.",
        "Estruturei soluções de gerenciamento de estado com Zustand e Redux, validação de dados com Zod e persistência local com MMKV, buscando maior previsibilidade e manutenibilidade.",
        "Apliquei princípios SOLID e padrões de arquitetura na implementação de funcionalidades, refatorações e modernização de aplicações em produção.",
      ],
      en: [
        "Developed and maintained Android and iOS applications using React Native, Expo, and TypeScript, contributing to architectural decisions and the technical evolution of existing projects.",
        "Structured state management solutions with Zustand and Redux, schema validation with Zod, and local persistence with MMKV, focusing on predictability and maintainability.",
        "Applied SOLID principles and architectural patterns when implementing features, refactoring code, and modernizing production applications.",
      ],
    },
    evidence: { pt: [], en: [] },
  },
  {
    id: "bravo-junior-iv",
    approved: true,
    role: {
      pt: "Desenvolvedor Mobile Júnior IV",
      en: "Junior Mobile Developer IV",
    },
    company: bravo,
    start: "2024-11",
    end: "2025-09",
    responsibilities: {
      pt: [
        "Desenvolvi funcionalidades para aplicações Android e iOS utilizando React Native, JavaScript e TypeScript.",
        "Participei da migração de projetos React Native CLI para Expo, contribuindo para a modernização da estrutura das aplicações e a padronização do desenvolvimento.",
        "Contribuí para a reutilização de componentes, organização do código, correção de problemas e evolução contínua das aplicações.",
      ],
      en: [
        "Developed features for Android and iOS applications using React Native, JavaScript, and TypeScript.",
        "Participated in React Native CLI to Expo migrations, contributing to application modernization and standardized development practices.",
        "Contributed to component reusability, code organization, bug fixing, and continuous application improvements.",
      ],
    },
    evidence: { pt: [], en: [] },
  },
  {
    id: "bravo-estagio",
    approved: true,
    role: {
      pt: "Desenvolvedor Mobile - Estágio",
      en: "Mobile Developer Intern",
    },
    company: bravo,
    start: "2023-12",
    end: "2024-11",
    responsibilities: {
      pt: [
        "Desenvolvi e mantive funcionalidades de aplicações Android e iOS utilizando React Native CLI, JavaScript e Redux.",
        "Contribuí para a estabilidade das aplicações por meio de correções de bugs e melhorias em funcionalidades existentes.",
        "Apoiei iniciativas de segurança mobile, incluindo a ofuscação de código para ambientes de produção.",
      ],
      en: [
        "Developed and maintained Android and iOS application features using React Native CLI, JavaScript, and Redux.",
        "Contributed to application stability through bug fixes and improvements to existing features.",
        "Supported mobile security initiatives, including code obfuscation for production environments.",
      ],
    },
    evidence: { pt: [], en: [] },
  },
  {
    id: "n-solucoes-estagio",
    approved: true,
    role: {
      pt: "Analista de Software - Estágio",
      en: "Software Analyst Intern",
    },
    company: "N Soluções Agência Digital",
    start: "2023-10",
    end: "2023-11",
    responsibilities: {
      pt: [
        "Elaborei documentação de software e participei de atividades de levantamento e alinhamento de requisitos.",
        "Apoiei a equipe de desenvolvimento no acompanhamento de demandas, contribuindo para a organização das informações e o alinhamento entre requisitos e implementação.",
      ],
      en: [
        "Created software documentation and participated in requirements gathering and alignment activities.",
        "Supported the development team in tracking tasks, organizing project information, and aligning requirements with technical implementation.",
      ],
    },
    evidence: { pt: [], en: [] },
  },
];

export type VerifiedExperienceEntry = ExperienceEntry & {
  start: string;
  end: string;
};

export function verifiedExperience(
  entries = professionalExperience,
): VerifiedExperienceEntry[] {
  return entries.filter((entry): entry is VerifiedExperienceEntry => {
    if (!entry.approved || !entry.start || !entry.end) return false;
    const validDate = (value: string) =>
      /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
    return (
      validDate(entry.start) &&
      (entry.end === "current" ||
        (validDate(entry.end) && entry.end >= entry.start))
    );
  });
}
