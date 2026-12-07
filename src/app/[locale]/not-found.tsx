"use client";

import { useParams } from "next/navigation";

import { LocalizedError } from "@/components/shared/localized-error";
import { DEFAULT_LOCALE, isLocale } from "@/config/locale";

/** Locale-scoped 404 — reads `[locale]` via `useParams` when available. */
export default function LocaleNotFound() {
  const params = useParams();
  const raw = typeof params?.locale === "string" ? params.locale : "";
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return <LocalizedError locale={locale} kind="not-found" />;
}
