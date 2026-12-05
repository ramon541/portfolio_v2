import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ScrollRevealMain } from "@/components/layout/scroll-reveal-main";
import { About } from "@/features/home/components/about";
import { AISection } from "@/features/home/components/ai-section";
import { Contact } from "@/features/home/components/contact";
import { Experience } from "@/features/home/components/experience";
import { Hero } from "@/features/home/components/hero";
import { Projects } from "@/features/home/components/projects";
import { Skills } from "@/features/home/components/skills";
import { Stack } from "@/features/home/components/stack";
import type { Locale } from "@/content/portfolio";

/**
 * Portfolio page chrome: Header + main#main + home sections + Footer.
 * Document shell (html/body/fonts/theme/lang) = root layout.
 * `#stack` / `#ai` are not in nav `sectionIds` but exist in Lovable page order.
 * Scroll reveal = client boundary on `main` only (TASK-028 / LOV-UX-007).
 */
export function PortfolioShell({ locale }: { locale: Locale }) {
  return (
    <>
      <Header locale={locale} />
      <ScrollRevealMain
        locale={locale}
        className="flex flex-1 flex-col overflow-x-clip bg-background text-foreground"
      >
        <Hero locale={locale} />
        <Projects locale={locale} />
        <Experience locale={locale} />
        <Stack locale={locale} />
        <AISection locale={locale} />
        <Skills locale={locale} />
        <About locale={locale} />
        <Contact locale={locale} />
      </ScrollRevealMain>
      <Footer locale={locale} />
    </>
  );
}
