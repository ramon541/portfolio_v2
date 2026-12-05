import { Layers } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Heading } from "@/components/shared/heading";
import {
  complementary,
  copy,
  coreStack,
  tools,
  type Locale,
} from "@/content/portfolio";

/**
 * Stack organism — parity with Lovable `Stack` @ 91ca9ee… (LOV-UI-013 / LOV-UI-030).
 * Official tech SVGs from `public/tech/*` (TASK-002 / LOV-ASSET-003–006).
 * Zustand uses Lucide `Layers` (no SVG in SSOT). Scroll reveal = TASK-028.
 */

const OFFICIAL_ICONS: Record<string, string> = {
  "React Native": "/tech/tech-react.svg",
  React: "/tech/tech-react.svg",
  Expo: "/tech/tech-expo.svg",
  TypeScript: "/tech/tech-typescript.svg",
  Zod: "/tech/tech-zod.svg",
};

export function Stack({ locale }: { locale: Locale }) {
  const s = copy[locale].stack;

  return (
    <Container as="section" id="stack" className="section">
      <Heading
        number="03"
        label={s.label}
        title={s.title}
        description={s.description}
      />
      <div className="group-caption">
        <span>01 / CORE STACK</span>
        <span>{s.core}</span>
      </div>
      <div className="core-grid">
        {coreStack.map((tech, i) => {
          const iconSrc = OFFICIAL_ICONS[tech.name];

          return (
            <div className="tech-item" key={tech.name}>
              <span className={`tech-icon tech-icon-${i}`}>
                {tech.name === "Zustand" ? (
                  <Layers aria-hidden />
                ) : (
                  // Native img: SVG + CSS `--official-icon-filter` (parity Brand / Lovable)
                  // eslint-disable-next-line @next/next/no-img-element -- intentional; filter + SVG
                  <img
                    className="official-tech-icon"
                    src={iconSrc}
                    alt=""
                    width={29}
                    height={29}
                  />
                )}
              </span>
              <h3>{tech.name}</h3>
              <p>{tech[locale]}</p>
            </div>
          );
        })}
      </div>
      <div className="stack-lower">
        <div>
          <div className="group-caption">
            <span>02 / COMPLEMENTARY</span>
          </div>
          <h3>{s.complementary}</h3>
          <div className="tech-tags">
            {complementary.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </div>
        <div>
          <div className="group-caption">
            <span>03 / INFRASTRUCTURE & TOOLS</span>
          </div>
          <h3>{s.tools}</h3>
          <div className="tech-tags">
            {tools.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
