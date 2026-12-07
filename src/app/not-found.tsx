"use client";

import { usePathname } from "next/navigation";

import { LocalizedError } from "@/components/shared/localized-error";
import { localeFromPathname } from "@/config/locale";

/** Root 404 — locale from pathname (DEC-V2-010). */
export default function NotFound() {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname ?? "/");
  return <LocalizedError locale={locale} kind="not-found" />;
}
