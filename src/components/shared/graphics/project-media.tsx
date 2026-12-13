import Image from "next/image";
import type { ReactNode } from "react";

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
import { ProjectImageViewer } from "@/components/shared/graphics/project-image-viewer";

type ProjectMediaProps = {
  project: ProjectId;
  locale: Locale;
  placement?: "preview" | "case";
};

/** Lovable `ProjectMedia` sizes @ ba27f721… (desktop-first MQs preserved). */
const PREVIEW_SIZES =
  "(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 50vw, 640px";

const EVIDENCE_SIZES = "(max-width: 767px) calc(100vw - 40px), 50vw";

function DesktopFrame({ children }: { children: ReactNode }) {
  return (
    <div className="project-desktop">
      <div className="project-desktop__bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="project-desktop__screen">{children}</div>
    </div>
  );
}

function DesktopCapture({
  media,
  locale,
  preload = false,
}: {
  media: ProjectMediaAsset;
  locale: Locale;
  preload?: boolean;
}) {
  return (
    <DesktopFrame>
      <Image
        src={media.src}
        alt={media.alt[locale]}
        width={media.width}
        height={media.height}
        className="project-desktop__img"
        unoptimized
        {...(preload ? { preload: true } : { loading: "lazy" as const })}
      />
    </DesktopFrame>
  );
}

function isRemoteSrc(src: string): boolean {
  return src.startsWith("https://");
}

export function ProjectMedia({
  project,
  locale,
  placement = "preview",
}: ProjectMediaProps) {
  const record = projectRecords[project];
  const media = approvedMedia(record.media);
  if (!media) return null;

  const isCaseCover = placement === "case";

  const cover = media.device === "desktop" ? (
    <div className="project-capture project-capture--cover" data-visual data-enter-media>
      <DesktopCapture media={media} locale={locale} preload={isCaseCover} />
    </div>
  ) : (
    <div
      className={`project-real-media project-real-media--${placement}`}
      data-graphic="real-media"
    >
      <Image
        src={media.src}
        alt={media.alt[locale]}
        fill
        sizes={isCaseCover ? "(max-width: 767px) 100vw, 1000px" : PREVIEW_SIZES}
        className="project-real-media__img"
        data-media-kind={media.kind}
        unoptimized={isRemoteSrc(media.src)}
        {...(isCaseCover
          ? { preload: true }
          : { loading: "lazy" as const })}
      />
    </div>
  );

  return isCaseCover ? (
    <ProjectImageViewer asset={media} locale={locale}>
      {cover}
    </ProjectImageViewer>
  ) : cover;
}

export function EvidenceGallery({
  media,
  locale,
  title,
  inspectDesktopCaptures = false,
}: {
  media: ProjectMediaAsset[];
  locale: Locale;
  title: string;
  inspectDesktopCaptures?: boolean;
}) {
  const approved = media.filter((asset) => approvedMedia(asset));
  if (approved.length === 0) return null;

  return (
    <section
      className={`evidence-section${inspectDesktopCaptures ? " evidence-section--captures" : ""}`}
      aria-labelledby="case-evidence"
    >
      <h2 id="case-evidence">{title}</h2>
      <div className="evidence-grid">
        {approved.map((asset) =>
          inspectDesktopCaptures && asset.device === "desktop" ? (
            <figure key={asset.src}>
              <h3 className="case-capture-heading">{asset.caption[locale]}</h3>
              <ProjectImageViewer asset={asset} locale={locale}>
                <div className="project-capture project-capture--device" data-visual>
                  <DesktopCapture media={asset} locale={locale} />
                </div>
              </ProjectImageViewer>
            </figure>
          ) : (
            <figure key={asset.src}>
              <ProjectImageViewer asset={asset} locale={locale}>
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
              </ProjectImageViewer>
              <figcaption className="technical">
                {mediaCaption(asset, locale)}
              </figcaption>
            </figure>
          ),
        )}
      </div>
    </section>
  );
}
