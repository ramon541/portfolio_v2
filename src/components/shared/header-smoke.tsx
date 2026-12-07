import { Header } from "@/components/layout/header";
import type { Locale } from "@/config/locale";

/** Optional isolated mount for CDP; scaffold already includes Header. */
export function HeaderSmoke({ locale }: { locale: Locale }) {
  return (
    <div data-smoke="header">
      <Header locale={locale} />
    </div>
  );
}
