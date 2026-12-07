import Link from "next/link";

import { homePath, LOCALES, projectPath, type Locale } from "@/config/locale";
import { projectIds } from "@/features/portfolio/content";

/**
 * Temporary scaffold smoke for TASK-015 (stable App Router paths).
 */
export function RoutesSmoke({ locale }: { locale: Locale }) {
  const links = [
    { href: "/", label: "/" },
    { href: "/pt", label: "/pt" },
    { href: "/en", label: "/en" },
    ...LOCALES.flatMap((loc) =>
      projectIds.map((id) => ({
        href: projectPath(loc, id),
        label: projectPath(loc, id),
      })),
    ),
    { href: `/${locale}/projects/pulse`, label: "404 slug" },
    { href: "/xx", label: "404 locale" },
  ];

  return (
    <nav
      aria-label="Route smoke"
      className="flex flex-col gap-3 border-t border-border pt-8"
      data-smoke="task-015"
    >
      <p className="font-mono text-xs text-muted-foreground">
        Routes smoke — DEC-V2-010 path locale
      </p>
      <ul className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="text-accent-text underline-offset-4 hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href={homePath(locale)}
            className="text-muted-foreground underline-offset-4 hover:underline"
          >
            home ({locale})
          </Link>
        </li>
      </ul>
    </nav>
  );
}
