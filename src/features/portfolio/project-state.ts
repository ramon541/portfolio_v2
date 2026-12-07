/**
 * Project presentation helpers — Lovable `project-state.ts` @ ba27f721…
 * Media CDN paths adapted for Next public assets (`/` paths) instead of Lovable `__l5e`.
 */

import {
  caseContent,
  content,
  type ProjectId,
  type ProjectLink,
  type ProjectMediaAsset,
  type ProjectRecord,
} from "@/features/portfolio/content";
import {
  approvedHttps,
  isReview,
  portfolioPresentation,
  type PresentationMode,
} from "@/features/portfolio/presentation";
import type { Locale } from "@/config/locale";

export function projectLink(link: ProjectLink | null): string | null {
  return link?.approved ? approvedHttps(link.href) : null;
}

function isSafePublicPath(src: string): boolean {
  return (
    src.startsWith("/") &&
    !src.startsWith("//") &&
    !src.includes("://") &&
    !src.includes("..")
  );
}

export function approvedMedia(
  media: ProjectMediaAsset | null,
): ProjectMediaAsset | null {
  if (
    !media?.approved ||
    !Number.isFinite(media.width) ||
    !Number.isFinite(media.height) ||
    media.width <= 0 ||
    media.height <= 0 ||
    !media.alt.pt.trim() ||
    !media.alt.en.trim()
  ) {
    return null;
  }
  if (!isSafePublicPath(media.src) && !approvedHttps(media.src)) return null;
  return media;
}

export function mediaCaption(
  media: ProjectMediaAsset | null,
  locale: Locale,
): string {
  const asset = approvedMedia(media);
  const t = content[locale].projects;
  if (!asset) return t.concept;
  const type =
    asset.kind === "diagram"
      ? t.diagram
      : asset.kind === "mobile-mockup"
        ? t.mockup
        : t.real;
  return asset.caption[locale] ? `${type} · ${asset.caption[locale]}` : type;
}

export function projectState(
  record: ProjectRecord,
  locale: Locale,
  mode: PresentationMode = portfolioPresentation.mode,
) {
  const t = content[locale].projects;
  return {
    status:
      record.implementation !== "confirmed"
        ? isReview(mode)
          ? t.pending
          : t.conceptual
        : record.released
          ? t.released
          : t.confirmed,
    repository: projectLink(record.repository),
    demo: projectLink(record.demo),
    media: approvedMedia(record.media),
    evidence: record.evidence.filter((asset) => approvedMedia(asset) !== null),
    needsReview: record.implementation !== "confirmed",
  };
}

const publicNotes = {
  pt: {
    cinemap: {
      role: "Concepção de produto mobile e proposta de integração entre aplicativo e serviços.",
      problem:
        "A proposta conecta descoberta, organização e registro de filmes em uma experiência mobile consistente.",
      boundaries:
        "Projeto apresentado como proposta de produto. A composição é conceitual; não há confirmação de lançamento ou de funcionalidades entregues.",
      architecture: [
        {
          title: "Experiência mobile",
          text: "A proposta utiliza React Native para explorar navegação, organização de conteúdo e experiência mobile.",
        },
        {
          title: "Serviços e dados",
          text: "Node.js/Express, TypeScript, Prisma e MySQL compõem a stack proposta para os serviços e os dados.",
        },
      ],
    },
    "terra-valor": {
      role: "Estruturação proposta de uma solução Full Stack para o domínio agrícola.",
      problem:
        "O domínio combina entidades e relações complexas, acesso por perfis, auditoria e informações geográficas.",
      boundaries:
        "Escopo apresentado como proposta de engenharia, sem confirmação de lançamento ou de funcionalidades entregues. O diagrama é conceitual; dados de clientes e ambientes privados não são expostos.",
      architecture: [
        {
          title: "Aplicação e domínio",
          text: "A stack proposta conecta Next.js e NestJS à modelagem do domínio agrícola.",
        },
        {
          title: "Identidade e dados",
          text: "A proposta reúne Keycloak, PostgreSQL/PostGIS e recursos de autorização, auditoria e armazenamento.",
        },
      ],
    },
  },
  en: {
    cinemap: {
      role: "Mobile product conception and proposed integration between application and services.",
      problem:
        "The proposal connects film discovery, organization and logging in a consistent mobile experience.",
      boundaries:
        "Presented as a product proposal. The composition is conceptual; release and delivered features are not verified.",
      architecture: [
        {
          title: "Mobile experience",
          text: "The proposal uses React Native to explore navigation, content organization and mobile experience.",
        },
        {
          title: "Services and data",
          text: "Node.js/Express, TypeScript, Prisma and MySQL form the proposed service and data stack.",
        },
      ],
    },
    "terra-valor": {
      role: "Proposed structure of a Full Stack solution for the agricultural domain.",
      problem:
        "The domain combines complex entities and relationships, role-based access, auditing and geographic information.",
      boundaries:
        "Presented as an engineering proposal, without verified release or delivered features. The diagram is conceptual; client data and private environments are not disclosed.",
      architecture: [
        {
          title: "Application and domain",
          text: "The proposed stack connects Next.js and NestJS to agricultural domain modeling.",
        },
        {
          title: "Identity and data",
          text: "The proposal brings together Keycloak, PostgreSQL/PostGIS, authorization, auditing and storage.",
        },
      ],
    },
  },
} as const;

export function projectText(
  project: ProjectId,
  locale: Locale,
  mode: PresentationMode = portfolioPresentation.mode,
  confirmed = false,
) {
  const original = caseContent[locale][project];
  return isReview(mode) || confirmed
    ? original
    : { ...original, ...publicNotes[locale][project] };
}
