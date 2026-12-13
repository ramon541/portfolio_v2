/**
 * Project presentation helpers - Lovable `project-state.ts` @ ba27f721…
 * Media CDN paths adapted for Next public assets (`/` paths) instead of Lovable `__l5e`.
 */

import {
  content,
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
  if (!asset) return "";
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
  const { cases, projects: t } = content[locale];
  const media = approvedMedia(record.media);
  const production =
    record.implementation === "confirmed" && record.released
      ? projectLink(record.production ?? null)
      : null;
  const storeLinks = [
    { href: projectLink(record.googlePlay ?? null), label: cases.openGooglePlay },
    { href: projectLink(record.appStore ?? null), label: cases.openAppStore },
  ].flatMap(({ href, label }) => (href ? [{ href, label }] : []));

  return {
    status:
      record.implementation !== "confirmed"
        ? isReview(mode)
          ? t.pending
          : t.conceptual
        : production
          ? t.inProduction
          : record.released
            ? t.released
            : t.confirmed,
    production,
    repository: projectLink(record.repository),
    demo: projectLink(record.demo),
    storeLinks,
    hasCover: media !== null,
    media,
    evidence: record.evidence.filter((asset) => approvedMedia(asset) !== null),
    needsReview: record.implementation !== "confirmed",
  };
}
