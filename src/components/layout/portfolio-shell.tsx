import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { sectionIds } from "@/config/nav";
import { copy, type Locale } from "@/content/portfolio";
import { About } from "@/features/home/components/about";
import { AISection } from "@/features/home/components/ai-section";
import { Experience } from "@/features/home/components/experience";
import { Hero } from "@/features/home/components/hero";
import { Projects } from "@/features/home/components/projects";
import { Skills } from "@/features/home/components/skills";
import { Stack } from "@/features/home/components/stack";

/**
 * Portfolio page chrome: Header + main#main + Hero + Projects + Experience +
 * Stack + AI + Skills + About + remaining stubs + Footer.
 * Document shell (html/body/fonts/theme/lang) = root layout; remaining sections = Fase 5.
 * `#stack` / `#ai` are not in nav `sectionIds` but exist in Lovable page order.
 */
export function PortfolioShell({ locale }: { locale: Locale }) {
  const labels = copy[locale].nav;
  const stubIds = sectionIds.filter(
    (id) =>
      id !== "projects" &&
      id !== "experience" &&
      id !== "skills" &&
      id !== "about",
  );

  return (
    <>
      <Header locale={locale} />
      <main
        id="main"
        className="flex flex-1 flex-col overflow-x-clip bg-background text-foreground"
        tabIndex={-1}
      >
        <Hero locale={locale} />
        <Projects locale={locale} />
        <Experience locale={locale} />
        <Stack locale={locale} />
        <AISection locale={locale} />
        <Skills locale={locale} />
        <About locale={locale} />
        {stubIds.map((id) => {
          const labelIndex = sectionIds.indexOf(id);
          return (
            <Section key={id} id={id} aria-label={labels[labelIndex]}>
              <Container>
                <p className="font-mono text-sm text-muted-foreground">
                  #{id} · stub · TASK-015
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium">
                  {labels[labelIndex]}
                </h2>
              </Container>
            </Section>
          );
        })}
      </main>
      <Footer locale={locale} />
    </>
  );
}
