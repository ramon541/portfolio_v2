import Link from "next/link";

import { BrandSmoke } from "@/components/shared/brand-smoke";
import { EditorialPrimitivesSmoke } from "@/components/shared/editorial-primitives-smoke";
import { GraphicsSmoke } from "@/components/shared/graphics-smoke";
import { LayoutSmoke } from "@/components/shared/layout-smoke";
import { RoutesSmoke } from "@/components/shared/routes-smoke";
import type { Locale } from "@/config/locale";
import { homePath, LOCALES } from "@/config/locale";

const copy = {
  pt: {
    brand: "ramon.",
    title: "Portfólio em reconstrução",
    body: "A interface legada foi removida. A próxima implementação segue o Lovable Portfólio, Ramon Dias v2 e o brand kit oficial.",
    localeLabel: "Idioma",
  },
  en: {
    brand: "ramon.",
    title: "Portfolio under reconstruction",
    body: "Legacy UI was removed. The next implementation follows Lovable Portfólio, Ramon Dias v2 and the official brand kit.",
    localeLabel: "Language",
  },
} as const;

export function ScaffoldPlaceholder({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-full w-full max-w-container flex-1 flex-col justify-center gap-8 px-layout-gutter py-section"
    >
      <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent-text uppercase">
        {t.brand}
      </p>
      <div className="max-w-2xl space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {t.title}
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {t.body}
        </p>
      </div>
      <nav aria-label={t.localeLabel} className="flex gap-3 font-mono text-sm">
        {LOCALES.map((code) => (
          <Link
            key={code}
            href={homePath(code)}
            className={
              code === locale
                ? "text-foreground underline underline-offset-4"
                : "text-muted-foreground hover:text-accent-text"
            }
            aria-current={code === locale ? "page" : undefined}
          >
            {code.toUpperCase()}
          </Link>
        ))}
      </nav>
      <RoutesSmoke locale={locale} />
      <LayoutSmoke />
      <GraphicsSmoke locale={locale} />
      <EditorialPrimitivesSmoke />
      <BrandSmoke />
    </main>
  );
}
