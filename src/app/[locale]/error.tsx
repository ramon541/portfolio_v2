"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";

import { LocalizedError } from "@/components/shared/localized-error";
import { DEFAULT_LOCALE, isLocale } from "@/config/locale";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams();
  const raw = typeof params?.locale === "string" ? params.locale : "";
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return <LocalizedError locale={locale} kind="failed" onRetry={reset} />;
}
