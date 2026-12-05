"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LOCALE_STORAGE_KEY } from "@/config/locale";

/**
 * Lovable `/` (`src/routes/index.tsx` @ `91ca9ee…`): if `ramon-locale` is `en`,
 * client-navigate to `/en` with replace; otherwise keep PT portfolio at `/`.
 */
export function LocaleRootRedirect() {
  const router = useRouter();

  useEffect(() => {
    try {
      const locale = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (locale === "en") {
        router.replace("/en");
      }
    } catch {
      // localStorage may be unavailable; stay on `/` (PT).
    }
  }, [router]);

  return null;
}
