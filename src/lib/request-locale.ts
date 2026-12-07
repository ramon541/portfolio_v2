import { headers } from "next/headers";

import {
  DEFAULT_LOCALE,
  isLocale,
  LOCALE_HEADER,
  type Locale,
} from "@/config/locale";

/** Locale for the current request (Proxy header → default PT). */
export async function getRequestLocale(): Promise<Locale> {
  const headerStore = await headers();
  const raw = headerStore.get(LOCALE_HEADER) ?? "";
  return isLocale(raw) ? raw : DEFAULT_LOCALE;
}
