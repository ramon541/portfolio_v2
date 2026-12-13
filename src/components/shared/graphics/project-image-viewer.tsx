"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Minus, Plus, RotateCcw, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";

import type { Locale } from "@/config/locale";
import type { ProjectMediaAsset } from "@/features/portfolio/content";
import styles from "./project-image-viewer.module.css";

const zoomLevels = [1, 1.25, 1.5, 2, 3, 4];

const labels = {
  pt: {
    open: "Ampliar imagem",
    close: "Fechar visualização",
    zoomIn: "Aumentar zoom",
    zoomOut: "Diminuir zoom",
    fit: "Ajustar à janela",
    viewport: "Área da imagem",
    description: "Depois de ampliar, arraste a imagem ou use as setas do teclado na área da imagem.",
  },
  en: {
    open: "Enlarge image",
    close: "Close viewer",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    fit: "Fit to window",
    viewport: "Image area",
    description: "After zooming in, drag the image or use the arrow keys in the image area.",
  },
};

type ProjectImageViewerProps = {
  locale: Locale;
  children: ReactNode;
  asset: ProjectMediaAsset;
};

type ImageDrag = {
  pointerId: number;
  x: number;
  y: number;
  scrollLeft: number;
  scrollTop: number;
};

export function ProjectImageViewer({
  locale,
  children,
  asset,
}: ProjectImageViewerProps) {
  const t = labels[locale];
  const name = asset.caption[locale] || asset.alt[locale];
  const [step, setStep] = useState(0);
  const [dragging, setDragging] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<ImageDrag | null>(null);
  const scrollCenter = useRef<{ x: number; y: number } | null>(null);
  const zoom = zoomLevels[step];

  function changeZoom(nextStep: number) {
    const viewport = viewportRef.current;
    if (!viewport || nextStep === step || nextStep < 0 || nextStep >= zoomLevels.length) {
      return;
    }

    scrollCenter.current = {
      x: (viewport.scrollLeft + viewport.clientWidth / 2) / viewport.scrollWidth,
      y: (viewport.scrollTop + viewport.clientHeight / 2) / viewport.scrollHeight,
    };
    setStep(nextStep);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    const viewport = viewportRef.current;
    if (
      !viewport ||
      dragRef.current ||
      step === 0 ||
      !event.isPrimary ||
      event.button !== 0 ||
      (viewport.scrollWidth <= viewport.clientWidth && viewport.scrollHeight <= viewport.clientHeight)
    ) {
      return;
    }

    event.preventDefault();
    viewport.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      scrollLeft: viewport.scrollLeft,
      scrollTop: viewport.scrollTop,
    };
    setDragging(true);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const viewport = viewportRef.current;
    const drag = dragRef.current;
    if (!viewport || drag?.pointerId !== event.pointerId) return;

    viewport.scrollLeft = drag.scrollLeft + drag.x - event.clientX;
    viewport.scrollTop = drag.scrollTop + drag.y - event.clientY;
  }

  function stopDrag(event: PointerEvent<HTMLDivElement>) {
    if (dragRef.current?.pointerId !== event.pointerId) return;

    dragRef.current = null;
    setDragging(false);
  }

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const center = scrollCenter.current;
    if (!viewport || !center) return;

    viewport.scrollTo({
      left: center.x * viewport.scrollWidth - viewport.clientWidth / 2,
      top: center.y * viewport.scrollHeight - viewport.clientHeight / 2,
    });
    scrollCenter.current = null;
  }, [step]);

  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (!open) {
          scrollCenter.current = null;
          dragRef.current = null;
          setDragging(false);
          setStep(0);
        }
      }}
    >
      <div className={styles.preview}>
        {children}
        <Dialog.Trigger className={styles.trigger} aria-label={`${t.open} · ${name}`}>
          <span className={styles.triggerIcon}>
            <ZoomIn aria-hidden="true" />
          </span>
        </Dialog.Trigger>
      </div>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.dialog} aria-modal="true">
          <div className={styles.header}>
            <Dialog.Title className={styles.title}>{name}</Dialog.Title>
            <Dialog.Close className={styles.control} aria-label={t.close} title={t.close}>
              <X aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">{t.description}</Dialog.Description>
          <div
            ref={viewportRef}
            className={styles.viewport}
            role="region"
            aria-label={t.viewport}
            tabIndex={0}
          >
            <div
              className={styles.canvas}
              data-zoomed={step > 0 ? "" : undefined}
              data-dragging={dragging ? "" : undefined}
              onPointerDown={startDrag}
              onPointerMove={moveDrag}
              onPointerUp={stopDrag}
              onPointerCancel={stopDrag}
              onLostPointerCapture={stopDrag}
              style={{
                "--image-ratio": asset.width / asset.height,
                "--image-width": `${asset.width}px`,
                "--image-zoom": zoom,
              } as CSSProperties}
            >
              <Image
                className={styles.image}
                src={asset.src}
                alt={asset.alt[locale]}
                width={asset.width}
                height={asset.height}
                loading="eager"
                unoptimized
                draggable={false}
              />
            </div>
          </div>
          <div className={styles.toolbar}>
            <button
              type="button"
              className={styles.control}
              aria-label={t.zoomOut}
              aria-disabled={step === 0}
              title={t.zoomOut}
              onClick={() => changeZoom(step - 1)}
            >
              <Minus aria-hidden="true" />
            </button>
            <output className={styles.zoomLevel}>{zoom * 100}%</output>
            <button
              type="button"
              className={styles.control}
              aria-label={t.zoomIn}
              aria-disabled={step === zoomLevels.length - 1}
              title={t.zoomIn}
              onClick={() => changeZoom(step + 1)}
            >
              <Plus aria-hidden="true" />
            </button>
            <button
              type="button"
              className={styles.control}
              aria-label={t.fit}
              aria-disabled={step === 0}
              title={t.fit}
              onClick={() => changeZoom(0)}
            >
              <RotateCcw aria-hidden="true" />
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
