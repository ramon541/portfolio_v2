import { LocalizedNotFound } from "@/components/shared/localized-not-found";

/** Root 404 — locale from path via Proxy header (DEC-V2-010). */
export default function NotFound() {
  return <LocalizedNotFound />;
}
