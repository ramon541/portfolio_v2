import { LocalizedError } from "@/components/shared/localized-error";
import { DEFAULT_LOCALE } from "@/config/locale";

/** Root 404 — default PT (DEC-V2-010). */
export default function NotFound() {
  return <LocalizedError locale={DEFAULT_LOCALE} kind="not-found" />;
}
