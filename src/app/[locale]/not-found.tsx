import { LocalizedNotFound } from "@/components/shared/localized-not-found";

/** Locale-scoped 404 — SSR locale from Proxy header (DEC-V2-010). */
export default function LocaleNotFound() {
  return <LocalizedNotFound />;
}
