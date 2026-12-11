import Image from "next/image";

import type { Locale } from "@/config/locale";
import {
  projectRecords,
  type ProjectId,
  type ProjectMediaAsset,
} from "@/features/portfolio/content";
import {
  approvedMedia,
  mediaCaption,
} from "@/features/portfolio/project-state";
import { ProjectGraphic } from "@/components/shared/graphics/project-graphic";

type ProjectMediaProps = {
  project: ProjectId;
  locale: Locale;
  placement?: "preview" | "case";
};

/** Lovable `ProjectMedia` sizes @ ba27f721… (desktop-first MQs preserved). */
const PREVIEW_SIZES =
  "(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 50vw, 640px";

const EVIDENCE_SIZES = "(max-width: 767px) calc(100vw - 40px), 50vw";

function isRemoteSrc(src: string): boolean {
  return src.startsWith("https://");
}

/**
 * Project cover — real approved media (`next/image`) or conceptual `ProjectGraphic`.
 * Lovable `ProjectMedia` @ ba27f721…; SVG covers stay inline (no raster LCP).
 */
export function ProjectMedia({
  project,
  locale,
  placement = "preview",
}: ProjectMediaProps) {
  const media = approvedMedia(projectRecords[project].media);
  if (!media) {
    return <ProjectGraphic project={project} locale={locale} />;
  }

  const isCaseCover = placement === "case";

  return (
    <div
      className={`project-real-media project-real-media--${placement}`}
      data-graphic="real-media"
    >
      <Image
        src={media.src}
        alt={media.alt[locale]}
        fill
        sizes={PREVIEW_SIZES}
        className="project-real-media__img"
        data-media-kind={media.kind}
        unoptimized={isRemoteSrc(media.src)}
        {...(isCaseCover
          ? { preload: true }
          : { loading: "lazy" as const })}
      />
    </div>
  );
}

export function EvidenceGallery({
  media,
  locale,
  title,
}: {
  media: ProjectMediaAsset[];
  locale: Locale;
  title: string;
}) {
  const approved = media.filter((asset) => approvedMedia(asset));
  if (approved.length === 0) return null;

  return (
    <section className="evidence-section" aria-labelledby="case-evidence">
      <h2 id="case-evidence">{title}</h2>
      <div className="evidence-grid">
        {approved.map((asset) => (
          <figure key={asset.src}>
            <div className="evidence-frame" data-device={asset.device}>
              <Image
                src={asset.src}
                alt={asset.alt[locale]}
                width={asset.width}
                height={asset.height}
                sizes={asset.device === "mobile" ? "224px" : EVIDENCE_SIZES}
                className="evidence-grid__img"
                loading="lazy"
                unoptimized={isRemoteSrc(asset.src)}
              />
            </div>
            <figcaption className="technical">
              {mediaCaption(asset, locale)}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
