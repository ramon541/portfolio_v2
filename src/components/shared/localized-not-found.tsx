import { Suspense } from "react";

import { LocalizedError } from "@/components/shared/localized-error";
import { getRequestLocale } from "@/lib/request-locale";

async function RequestLocalizedNotFound() {
  const locale = await getRequestLocale();
  return <LocalizedError locale={locale} kind="not-found" />;
}

/**
 * SSR 404 UI. Suspense keeps `/_not-found` prerenderable under Cache Components
 * while resolving path locale from the Proxy header at request time.
 * Fallback stays language-neutral to avoid wrong-locale copy in the shell.
 */
export function LocalizedNotFound() {
  return (
    <Suspense
      fallback={
        <main
          id="main-content"
          className="mx-auto flex min-h-[60vh] w-full max-w-container flex-1 flex-col items-start justify-center gap-6 px-layout-gutter py-section"
          data-error="not-found-pending"
        >
          <p className="font-mono text-xs text-accent-text">404</p>
        </main>
      }
    >
      <RequestLocalizedNotFound />
    </Suspense>
  );
}
