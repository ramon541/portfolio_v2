import { notFound } from "next/navigation";

import { SiteShell } from "@/components/layout/site-shell";
import { ScaffoldPlaceholder } from "@/components/shared/scaffold-placeholder";
import { isLocale, LOCALES, type Locale } from "@/config/locale";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) {
    notFound();
  }

  const locale: Locale = raw;
  return (
    <SiteShell locale={locale} pathname={`/${locale}`}>
      <ScaffoldPlaceholder locale={locale} />
    </SiteShell>
  );
}
