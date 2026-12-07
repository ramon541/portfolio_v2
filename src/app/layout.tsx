import type { Metadata, Viewport } from "next";

import { fontVariables } from "@/config/fonts";
import { getHtmlLangInitScript } from "@/config/locale";
import { getSiteUrl, siteConfig } from "@/config/site";
import {
  THEME_STORAGE_KEY,
  getThemeInitScript,
} from "@/components/providers/theme-config";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { indexingPolicy } from "@/features/portfolio/presentation";

import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const rootRobots = indexingPolicy().toLowerCase();

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: siteConfig.title,
  description: siteConfig.description,
  authors: [{ name: siteConfig.author }],
  alternates: {
    canonical: "/",
    languages: {
      "pt-BR": "/",
      en: "/en",
      "x-default": "/",
    },
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: !rootRobots.includes("noindex"),
    follow: !rootRobots.includes("nofollow"),
  },
  icons: {
    icon: [
      {
        url: "/favicon-light.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon-dark.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: dark)",
      },
    ],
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
        <script
          dangerouslySetInnerHTML={{
            __html:
              getThemeInitScript(THEME_STORAGE_KEY) + getHtmlLangInitScript(),
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
