import { notFound } from "next/navigation";

/**
 * Case routes will return with Lovable v2 (CineMap / Terra Valor).
 * Legacy Pulse/Nexus pages removed with the old UI.
 */
export default function LegacyCaseRemoved() {
  notFound();
}
