import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Heading } from "@/components/shared/heading";
import { copy, type Locale } from "@/content/portfolio";
import { demoLabel, getProject } from "@/content/projects";

/**
 * Case study page — parity with Lovable `$locale.projects.$slug.tsx` @ 91ca9ee…
 * (LOV-UI-004 / LOV-UI-005 / LOV-UI-035). Header `casePage` + Footer.
 * No product image gallery (content pending in Lovable). WebMCP omitted (Next shell).
 */
export function CaseStudy({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const project = getProject(slug);

  if (!project) {
    return null;
  }

  const t = copy[locale];
  const content = project[locale];
  const disclaimer =
    locale === "pt"
      ? "Projeto fictício criado para demonstrar a estrutura do portfólio. Não representa uma entrega profissional real."
      : "A fictional project created to demonstrate the portfolio structure. It does not represent a real professional engagement.";

  return (
    <>
      <Header locale={locale} casePage />
      <Container
        as="main"
        id="main"
        className="case-page flex-1 overflow-x-clip"
        tabIndex={-1}
      >
        <Link className="text-link" href={`/${locale}#projects`}>
          <ArrowLeft size={17} aria-hidden />
          {t.caseBack}
        </Link>
        <Heading
          number="01"
          label={demoLabel(locale).toUpperCase()}
          title={`${project.name} — ${content.tagline}`}
          description={disclaimer}
        />
        <div className="tech-tags">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <p className="section-description">{content.role}</p>
        <div className="case-sections">
          {t.caseSections.map((title, i) => (
            <section key={title}>
              <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2>{title}</h2>
                <p>{content.sections[i]}</p>
              </div>
            </section>
          ))}
        </div>
      </Container>
      <Footer locale={locale} />
    </>
  );
}
