"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { LocalizedError } from "@/components/shared/localized-error";
import { localeFromPathname } from "@/config/locale";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname ?? "/");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return <LocalizedError locale={locale} kind="failed" onRetry={reset} />;
}
