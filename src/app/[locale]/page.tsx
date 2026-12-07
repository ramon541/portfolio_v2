import { Suspense } from "react";
import { notFound } from "next/navigation";

import { ScaffoldPlaceholder } from "@/components/shared/scaffold-placeholder";
import { isLocale, LOCALES } from "@/config/locale";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <LocalePageContent params={params} />
    </Suspense>
  );
}

async function LocalePageContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) {
    notFound();
  }

  return <ScaffoldPlaceholder locale={raw} />;
}
