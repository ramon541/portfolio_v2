import type { Metadata, Viewport } from "next";

import { fontVariables } from "@/config/fonts";
import { getHtmlLangInitScript } from "@/config/locale";
import { siteConfig } from "@/config/site";
import {
  THEME_STORAGE_KEY,
  getThemeInitScript,
} from "@/components/providers/theme-config";
import { ThemeProvider } from "@/components/providers/theme-provider";

import "./globals.css";

/**
 * Root document shell — parity Lovable `__root.tsx` @ `91ca9ee…`.
 * Server Component; client boundary only via ThemeProvider.
 * Header/Footer compose on locale/home/case pages (PortfolioShell / case page).
 * Instant Navigations: lang via blocking script (no await params here);
 * `data-scroll-behavior` for smooth scroll + router history.
 *
 * Viewport: width + initialScale only — never maximumScale / userScalable=false
 * (WCAG 2.2 AA / rule 11: user zoom must remain enabled).
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  authors: [{ name: siteConfig.author }],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${fontVariables} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Lovable-parity anti-FOUC + html lang (see `__root.tsx` @ 91ca9ee…) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              getThemeInitScript(THEME_STORAGE_KEY) + getHtmlLangInitScript(),
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
