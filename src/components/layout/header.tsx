"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Brand } from "@/components/shared/brand";
import { PreferencesSlot } from "@/components/shared/preferences-slot";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { sectionIds } from "@/config/nav";
import { copy, type Locale } from "@/content/portfolio";

export interface HeaderProps {
  locale: Locale;
  /** Case study pages: brand/nav link back to locale home + hash. */
  casePage?: boolean;
}

/**
 * Sticky site header — parity with Lovable `header.tsx` @ 91ca9ee…
 * LOV-UI-021 / LOV-UX-001–003. Preferences via PreferencesSlot (TASK-016).
 */
export function Header({ locale, casePage = false }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const t = copy[locale];
  const homeHref = `/${locale}`;

  useEffect(() => {
    if (casePage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [casePage]);

  const navigation = t.nav.map((name, i) => {
    const id = sectionIds[i];
    const href = casePage ? `${homeHref}#${id}` : `#${id}`;

    return (
      <a
        key={id}
        href={href}
        aria-current={active === id ? "location" : undefined}
        onClick={() => setOpen(false)}
      >
        {name}
      </a>
    );
  });

  return (
    <>
      <a href="#main" className="skip-link">
        {t.skip}
      </a>
      <header className="site-header">
        <Container className="header-inner">
          <Link href={homeHref} aria-label="Ramon Dias">
            <Brand />
          </Link>
          <nav className="desktop-nav" aria-label={t.menu}>
            {navigation}
          </nav>
          <div className="header-controls">
            <PreferencesSlot locale={locale} />
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  className="mobile-menu"
                  variant="ghost"
                  size="icon"
                  aria-label={t.menu}
                >
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent closeLabel={t.close}>
                <SheetTitle>{t.menu}</SheetTitle>
                <SheetDescription className="sr-only">
                  Ramon Dias
                </SheetDescription>
                <nav className="mobile-nav" aria-label={t.menu}>
                  {navigation}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </Container>
      </header>
    </>
  );
}
