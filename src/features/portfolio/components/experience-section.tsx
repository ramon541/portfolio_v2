import { Container } from "@/components/layout/container";
import { SectionLabel } from "@/components/layout/section-label";
import type { Locale } from "@/config/locale";
import { getContent } from "@/features/portfolio/content";
import {
  verifiedExperience,
  type VerifiedExperienceEntry,
} from "@/features/portfolio/experience";
import { isReview } from "@/features/portfolio/presentation";

/**
 * Experience - Lovable `PortfolioHome` experience-band @ ba27f721…
 * Qualitative path when `verifiedExperience()` is empty; no invented employers/dates.
 */
export function ExperienceSection({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const experiences = verifiedExperience();

  return (
    <section
      id="experience"
      className="experience-band"
      aria-labelledby="experience-title"
      data-section="experience"
    >
      <Container className="experience-layout">
        <div className="experience-intro" data-reveal>
          <SectionLabel>{t.experience.label}</SectionLabel>
          <h2 id="experience-title">{t.experience.title}</h2>
          <p>{t.experience.description}</p>
          {experiences.length === 0 ? (
            <p className="experience-note technical">{t.experience.note}</p>
          ) : null}
        </div>
        <div
          className="experience-content"
          data-reveal
          style={{ ["--reveal-delay" as string]: "80ms" }}
        >
          {experiences.length === 0 ? (
            <QualitativeExperience locale={locale} />
          ) : (
            <VerifiedExperienceList
              locale={locale}
              experiences={experiences}
            />
          )}
        </div>
      </Container>
    </section>
  );
}

function QualitativeExperience({ locale }: { locale: Locale }) {
  const t = getContent(locale);

  return (
    <>
      <div className="experience-path">
        <span className="path-dot" aria-hidden="true" />
        <h3>{t.experience.path}</h3>
        <p>{t.experience.team}</p>
      </div>
      <ol className="experience-contributions">
        {t.experience.items.map((item, i) => (
          <li className="experience-item" key={item.title}>
            <span className="technical">{`0${i + 1}`}</span>
            <div>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {isReview() ? (
        <p className="pending-note technical" role="note">
          {t.experience.pending}
        </p>
      ) : null}
    </>
  );
}

function VerifiedExperienceList({
  locale,
  experiences,
}: {
  locale: Locale;
  experiences: VerifiedExperienceEntry[];
}) {
  const presentLabel = locale === "en" ? "Present" : "Atualmente";
  const dateFormat = new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const formatMonth = (month: string) =>
    dateFormat.format(new Date(`${month}-01T00:00:00Z`));

  return (
    <ol className="experience-contributions">
      {experiences.map((entry) => (
        <li className="experience-item" key={entry.id}>
          <span className="technical">
            <time dateTime={entry.start}>{formatMonth(entry.start)}</time>
            {" - "}
            {entry.end === "current" ? (
              presentLabel
            ) : (
              <time dateTime={entry.end}>{formatMonth(entry.end)}</time>
            )}
          </span>
          <div>
            <h3>{entry.role[locale]}</h3>
            {entry.company ? <p>{entry.company}</p> : null}
            <ul className="experience-responsibilities">
              {entry.responsibilities[locale].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {entry.evidence[locale].map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}
