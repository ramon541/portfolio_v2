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

/**
 * Project cover — real approved media or conceptual `ProjectGraphic`.
 * Lovable `ProjectMedia` @ ba27f721… (sizes desktop-first MQs preserved).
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

  return (
    <div
      className={`project-real-media project-real-media--${placement}`}
      data-graphic="real-media"
    >
      {/* native img: conceptual parity + CSS filters later if needed; next/image in TASK-031 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={media.src}
        alt={media.alt[locale]}
        width={media.width}
        height={media.height}
        loading="lazy"
        decoding="async"
        sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 50vw, 640px"
        data-media-kind={media.kind}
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset.src}
              alt={asset.alt[locale]}
              width={asset.width}
              height={asset.height}
              loading="lazy"
              decoding="async"
              sizes="(max-width: 767px) calc(100vw - 40px), 50vw"
            />
            <figcaption className="technical">
              {mediaCaption(asset, locale)}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
