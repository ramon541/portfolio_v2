import type { Locale } from "@/config/locale";
import {
  approvedHttps,
  portfolioPresentation,
  type PresentationMode,
} from "@/features/portfolio/presentation";

/**
 * Centralized contacts — Lovable `contacts.ts` @ ba27f721…
 * WhatsApp + future channels via env (IMP-V2-002 / IMP-V2-005). Empty → no action link.
 * TASK-034 documents `.env.example` without committing real numbers in docs.
 */

export type ContactChannel =
  | "whatsapp"
  | "linkedin"
  | "github"
  | "email"
  | "resume";

/** Env keys for professional channels (values never committed). */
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

/**
 * Public professional channels from env/config only.
 * LinkedIn / GitHub / email / résumé remain null until real values are supplied (IMP-V2-002).
 * Static `process.env.NEXT_PUBLIC_*` reads required for client-bundle inlining (hydration parity).
 */
export const professionalContacts: Record<ContactChannel, string | null> = {
  whatsapp: envValue(process.env.NEXT_PUBLIC_WHATSAPP_E164),
  linkedin: envValue(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  github: envValue(process.env.NEXT_PUBLIC_GITHUB_URL),
  email: envValue(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  resume: envValue(process.env.NEXT_PUBLIC_RESUME_URL),
};

export const contactPermissions: Record<
  ContactChannel,
  { approved: boolean; public: boolean }
> = {
  whatsapp: { approved: true, public: true },
  linkedin: { approved: false, public: false },
  github: { approved: false, public: false },
  email: { approved: false, public: false },
  resume: { approved: false, public: false },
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
  return contactHref(
    channel,
    locale,
    professionalContacts[channel],
    contactPermissions[channel],
    mode,
  );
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
