import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Brand } from "@/components/shared/brand";
import { PendingButton } from "@/components/shared/pending-button";
import { Button } from "@/components/ui/button";
import { copy, type Locale } from "@/content/portfolio";

import { HeroSocial } from "./hero-social";

/**
 * Hero organism — parity with Lovable `Hero` @ 91ca9ee… (LOV-UI-010 / LOV-UI-027).
 * Entrance animations: `motion.css` (LOV-UX-008 / TASK-028).
 */
export function Hero({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <Container as="section" className="hero" aria-label="Hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="small-line" />
            MOBILE DEVELOPER / SOFTWARE ENGINEERING
          </p>
          <p className="hello">{t.hello}</p>
          <h1>
            {t.headline[0]}
            <br />
            {t.headline[1]}
            <br />
            <span>{t.headline[2]}</span>
          </h1>
          <p className="hero-description">{t.intro}</p>
          <div className="hero-actions">
            <Button asChild size="lg">
              <a href="#projects">
                {t.explore}
                <ArrowUpRight aria-hidden />
              </a>
            </Button>
            <PendingButton label={t.resume} message={t.resumePending} />
          </div>
          <HeroSocial linksPending={t.linksPending} />
        </div>
        <div className="identity-scene" aria-label="Android + iOS">
          <span className="scene-index">RD / 001</span>
          <div className="scene-axis axis-top" />
          <div className="scene-axis axis-bottom" />
          <span className="scene-plus top-left">+</span>
          <span className="scene-plus bottom-right">+</span>
          <div className="scene-orbit" />
          <Brand mark className="hero-monogram" />
          <div className="platforms">
            <span>
              <span className="platform-dot" />
              ANDROID
            </span>
            <span className="platform-connector" />
            <span>
              <span className="platform-dot" />
              iOS
            </span>
          </div>
          <span className="scene-caption">CROSS-PLATFORM ENGINEERING</span>
          <span className="scene-coordinate">23° / 46°</span>
        </div>
      </div>
      <div className="hero-bottom">
        <span>{t.heroFoot[0]}</span>
        <span className="hero-principles">{t.heroFoot[1]}</span>
        <a href="#projects">
          {t.scroll}
          <ArrowDown size={15} aria-hidden />
        </a>
      </div>
    </Container>
  );
}
