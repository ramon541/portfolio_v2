"use client";

import { useEffect } from "react";

import { LocalizedError } from "@/components/shared/localized-error";
import { DEFAULT_LOCALE } from "@/config/locale";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <LocalizedError locale={DEFAULT_LOCALE} kind="failed" onRetry={reset} />
  );
}
