import type { Locale } from "@/config/locale";
import {
  approvedHttps,
  portfolioPresentation,
  type PresentationMode,
} from "@/features/portfolio/presentation";

export type ContactChannel =
  | "whatsapp"
  | "linkedin"
  | "github"
  | "email"
  | "resume";

/** Env keys for professional channels, including the Portuguese résumé override. */
export const contactEnvKeys = {
  whatsapp: "NEXT_PUBLIC_WHATSAPP_E164",
  linkedin: "NEXT_PUBLIC_LINKEDIN_URL",
  github: "NEXT_PUBLIC_GITHUB_URL",
  email: "NEXT_PUBLIC_CONTACT_EMAIL",
  resume: "NEXT_PUBLIC_RESUME_URL",
} as const satisfies Record<ContactChannel, string>;

/** Trim empty env; Next only inlines static `process.env.NEXT_PUBLIC_*` access. */
function envValue(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

const resumeUrls: Record<Locale, string> = {
  pt:
    envValue(process.env.NEXT_PUBLIC_RESUME_URL) ??
    "https://resume.ramondias.dev.br/ramondiasmonteiro/ramon-dias-desenvolvedor-mobile-pt",
  en:
    envValue(process.env.NEXT_PUBLIC_RESUME_URL_EN) ??
    "https://resume.ramondias.dev.br/ramondiasmonteiro/ramon-dias-mobile-developer-en",
};

export const professionalContacts: Record<
  Exclude<ContactChannel, "resume">,
  string | null
> & { resume: Record<Locale, string> } = {
  whatsapp: envValue(process.env.NEXT_PUBLIC_WHATSAPP_E164),
  linkedin: envValue(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  github: envValue(process.env.NEXT_PUBLIC_GITHUB_URL),
  email: envValue(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  resume: resumeUrls,
};

export const contactPermissions: Record<
  ContactChannel,
  { approved: boolean; public: boolean }
> = {
  whatsapp: { approved: true, public: true },
  // Channels authorized after real NEXT_PUBLIC_* values were provided by the owner.
  linkedin: { approved: true, public: true },
  github: { approved: true, public: true },
  email: { approved: true, public: true },
  resume: { approved: true, public: true },
};

export const whatsAppMessages: Record<Locale, string> = {
  pt: "Olá, Ramon! Conheci seu portfólio e gostaria de conversar sobre uma oportunidade profissional.",
  en: "Hi Ramon! I came across your portfolio and would like to discuss a professional opportunity.",
};

export function buildWhatsAppUrl(
  number: string | null,
  locale: Locale,
): string | null {
  if (!number || !/^[1-9]\d{7,14}$/.test(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(whatsAppMessages[locale])}`;
}

export function contactHref(
  channel: ContactChannel,
  locale: Locale,
  value: string | null,
  permission: { approved: boolean; public: boolean },
  mode: PresentationMode = portfolioPresentation.mode,
): string | null {
  if (!permission.approved || (mode === "public" && !permission.public)) {
    return null;
  }
  if (channel === "whatsapp") return buildWhatsAppUrl(value, locale);
  if (channel === "email") {
    return value && /^[^\s@?]+@[^\s@?]+\.[^\s@?]+$/.test(value)
      ? `mailto:${value}`
      : null;
  }
  return approvedHttps(value);
}

export function getContactHref(
  channel: ContactChannel,
  locale: Locale,
  mode: PresentationMode = portfolioPresentation.mode,
): string | null {
  const value = channel === "resume"
    ? professionalContacts.resume[locale]
    : professionalContacts[channel];
  return contactHref(channel, locale, value, contactPermissions[channel], mode);
}

export function availableContacts(
  locale: Locale,
  mode: PresentationMode = portfolioPresentation.mode,
) {
  return (Object.keys(professionalContacts) as ContactChannel[]).flatMap(
    (id) => {
      const href = getContactHref(id, locale, mode);
      return href ? [{ id, href }] : [];
    },
  );
}
