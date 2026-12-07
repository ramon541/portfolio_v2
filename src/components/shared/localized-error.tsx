import Link from "next/link";

import { homePath, type Locale } from "@/config/locale";
import { getContent } from "@/features/portfolio/content";

type LocalizedErrorProps = {
  locale: Locale;
  kind: "not-found" | "failed";
  onRetry?: () => void;
};

export function LocalizedError({ locale, kind, onRetry }: LocalizedErrorProps) {
  const t = getContent(locale).errors;
  const title = kind === "not-found" ? t.notFoundTitle : t.failedTitle;
  const text = kind === "not-found" ? t.notFoundText : t.failedText;

  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[60vh] w-full max-w-container flex-1 flex-col items-start justify-center gap-6 px-layout-gutter py-section"
      data-error={kind}
    >
      {kind === "not-found" ? (
        <p className="font-mono text-xs text-accent-text">404</p>
      ) : null}
      <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="max-w-xl text-muted-foreground">{text}</p>
      <div className="flex flex-wrap gap-3">
        {kind === "failed" && onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="editorial-button editorial-button-primary inline-flex min-h-11 items-center px-5 text-sm"
          >
            {t.retry}
          </button>
        ) : null}
        <Link
          href={homePath(locale)}
          className="editorial-button editorial-button-outline inline-flex min-h-11 items-center px-5 text-sm"
        >
          {t.home}
        </Link>
      </div>
    </main>
  );
}
