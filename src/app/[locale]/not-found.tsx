"use client";

import { usePathname } from "next/navigation";

import { LocalizedError } from "@/components/shared/localized-error";
import { localeFromPathname } from "@/config/locale";

/** Locale-scoped 404 — locale from pathname (DEC-V2-010). */
export default function LocaleNotFound() {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname ?? "/");
  return <LocalizedError locale={locale} kind="not-found" />;
}
