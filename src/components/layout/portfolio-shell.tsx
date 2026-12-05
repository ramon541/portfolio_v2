import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { sectionIds } from "@/config/nav";
import { copy, type Locale } from "@/content/portfolio";
import { Hero } from "@/features/home/components/hero";

/**
 * Portfolio page chrome: Header + main#main + Hero + section stubs + Footer.
 * Document shell (html/body/fonts/theme/lang) = root layout; remaining sections = Fase 5.
 */
export function PortfolioShell({ locale }: { locale: Locale }) {
  const labels = copy[locale].nav;

  return (
    <>
      <Header locale={locale} />
      <main
        id="main"
        className="flex flex-1 flex-col overflow-x-clip bg-background text-foreground"
        tabIndex={-1}
      >
        <Hero locale={locale} />
        {sectionIds.map((id, i) => (
          <Section key={id} id={id} aria-label={labels[i]}>
            <Container>
              <p className="font-mono text-sm text-muted-foreground">
                #{id} · stub · TASK-015
              </p>
              <h2 className="mt-2 font-display text-2xl font-medium">
                {labels[i]}
              </h2>
            </Container>
          </Section>
        ))}
      </main>
      <Footer locale={locale} />
    </>
  );
}
