"use client";

import { useId } from "react";

import type { Locale } from "@/config/locale";
import type { ProjectId } from "@/features/portfolio/content";

/**
 * Conceptual project cover — Lovable `ProjectGraphic` @ ba27f721…
 * Honest conceptual composition (not product screenshots).
 */
export function ProjectGraphic({
  project,
  locale,
}: {
  project: ProjectId;
  locale: Locale;
}) {
  const id = useId();
  const en = locale === "en";

  if (project === "cinemap") {
    return (
      <div className="project-art cine-art" aria-hidden="true" data-graphic="cinemap">
        <div className="art-topline">
          <span>
            {en ? "MOBILE / PRODUCT CONCEPT" : "MOBILE / CONCEITO DE PRODUTO"}
          </span>
          <span>CM—01</span>
        </div>
        <svg viewBox="0 0 560 340" className="cine-orbit" fill="none">
          <ellipse cx="280" cy="170" rx="195" ry="125" />
          <ellipse
            cx="280"
            cy="170"
            rx="142"
            ry="125"
            transform="rotate(-35 280 170)"
          />
          <ellipse
            cx="280"
            cy="170"
            rx="142"
            ry="125"
            transform="rotate(35 280 170)"
          />
          <path d="M85 170H475M280 45V295" className="art-axis" />
          <circle cx="280" cy="170" r="58" className="art-center" />
          <path d="M269 150L301 170L269 190Z" className="art-play" />
          <circle cx="85" cy="170" r="7" className="art-dot" />
          <circle cx="421" cy="84" r="5" className="art-dot" />
          <circle cx="346" cy="280" r="5" className="art-dot" />
        </svg>
        <div className="art-bottomline">
          <span>CineMap</span>
          <span>
            {en ? "DISCOVER / LOG / CONNECT" : "DESCOBRIR / REGISTRAR / CONECTAR"}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="project-art terra-art" aria-hidden="true" data-graphic="terra-valor">
      <div className="art-topline">
        <span>
          {en ? "FULL STACK / DOMAIN CONCEPT" : "FULL STACK / CONCEITO DE DOMÍNIO"}
        </span>
        <span>TV—02</span>
      </div>
      <svg viewBox="0 0 560 340" className="terra-map" fill="none">
        <defs>
          <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" />
          </pattern>
        </defs>
        <rect width="560" height="340" fill={`url(#${id})`} className="map-grid" />
        <g className="map-fields">
          <path d="M108 119L240 61L288 118L215 203L100 191Z" />
          <path d="M253 58L412 99L446 164L303 169L286 119Z" />
          <path d="M110 207L214 218L276 293L174 276L95 251Z" />
          <path d="M228 216L299 184L454 181L426 266L294 291Z" />
        </g>
        <path
          d="M98 274L179 249L217 184L299 172L335 123L435 95"
          className="map-route"
        />
        <circle cx="217" cy="184" r="7" className="art-dot" />
        <circle cx="335" cy="123" r="5" className="art-dot" />
        <path d="M275 164V180M267 172H283" className="map-cross" />
      </svg>
      <div className="art-bottomline">
        <span>Terra Valor</span>
        <span>
          {en ? "DOMAIN / IDENTITY / DATA" : "DOMÍNIO / IDENTIDADE / DADOS"}
        </span>
      </div>
    </div>
  );
}
