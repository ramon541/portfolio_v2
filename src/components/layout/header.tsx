"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Check, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";

import { PreferencesSlot } from "@/components/layout/preferences-slot";
import { Brand } from "@/components/shared/brand";
import { Preferences } from "@/components/shared/preferences";
import { Button } from "@/components/ui/button";
import { homePath, type Locale } from "@/config/locale";
import { content } from "@/features/portfolio/content";
import { useActiveSection } from "@/features/portfolio/hooks/use-active-section";
import { useNavCollapse } from "@/features/portfolio/hooks/use-nav-collapse";
import {
  portfolioSections,
  type SectionId,
} from "@/features/portfolio/navigation";

function homeBase(locale: Locale, pathname: string): string {
  if (pathname === "/pt" || pathname.startsWith("/pt/")) return "/pt";
  return homePath(locale);
}

function isHomePathname(pathname: string, locale: Locale): boolean {
  const base = homeBase(locale, pathname);
  return pathname === base || pathname === `${base}/`;
}

function sectionHref(
  locale: Locale,
  pathname: string,
  section: SectionId,
): string {
  return `${homeBase(locale, pathname)}#${section}`;
}

function scrollBehavior(): ScrollBehavior {
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return "instant";
  }
  return "smooth";
}

function scrollToDestination(destination: SectionId | "top", base: string) {
  const targetId = destination === "top" ? "top" : destination;
  const hash = destination === "top" ? base : `${base}#${destination}`;
  window.history.pushState(null, "", hash);
  // Wait a frame so the sheet unmounts before animating the page scroll.
  requestAnimationFrame(() => {
    document
      .getElementById(targetId)
      ?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  });
}

/**
 * Site header — Lovable `PortfolioHeader` @ ba27f721…
 * LOV-UX-001–004: skip, active section, mobile menu a11y, measure collapse.
 * Preferences (idioma + tema) = TASK-017 via PreferencesSlot.
 */
export function Header({ locale }: { locale: Locale }) {
  const t = content[locale];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);
  const menuDestination = useRef<SectionId | "top" | null>(null);
  const active = useActiveSection();
  const closeMenu = useCallback(() => setOpen(false), []);
  const collapsed = useNavCollapse(headerRef, locale, closeMenu);
  const base = homeBase(locale, pathname);

  return (
    <>
      <div id="top" />
      <a href="#main-content" className="skip-link">
        {t.skip}
      </a>
      <header className="site-header">
        <div
          ref={headerRef}
          className="portfolio-container header-inner mx-auto w-full max-w-container px-layout-gutter"
          data-nav-collapsed={collapsed}
        >
          <Link href={base} aria-label={t.homeLabel}>
            <Brand />
          </Link>
          <nav
            className="desktop-nav"
            aria-label={t.navigation}
            aria-hidden={collapsed}
            inert={collapsed || undefined}
          >
            {portfolioSections.map((section) => (
              <Link
                key={section}
                href={sectionHref(locale, pathname, section)}
                aria-current={active === section ? "location" : undefined}
              >
                {t.nav[section]}
              </Link>
            ))}
          </nav>
          <div className="header-tools">
            <PreferencesSlot>
              <Preferences locale={locale} />
            </PreferencesSlot>
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger asChild>
                <Button
                  ref={menuTriggerRef}
                  className="mobile-menu-trigger"
                  variant="editorialGhost"
                  size="icon"
                  aria-label={t.menu}
                >
                  <Menu aria-hidden />
                </Button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="menu-overlay" />
                <Dialog.Content
                  className="mobile-menu"
                  onOpenAutoFocus={(event) => {
                    event.preventDefault();
                    menuCloseRef.current?.focus({ preventScroll: true });
                  }}
                  onCloseAutoFocus={(event) => {
                    event.preventDefault();
                    menuTriggerRef.current?.focus({ preventScroll: true });
                    const destination = menuDestination.current;
                    menuDestination.current = null;
                    if (destination) {
                      scrollToDestination(destination, base);
                    }
                  }}
                >
                  <div className="mobile-menu-top">
                    <Link
                      href={base}
                      aria-label={t.homeLabel}
                      onClick={(event) => {
                        if (isHomePathname(pathname, locale)) {
                          event.preventDefault();
                          menuDestination.current = "top";
                        }
                        setOpen(false);
                      }}
                    >
                      <Brand />
                    </Link>
                    <Dialog.Close asChild>
                      <Button
                        ref={menuCloseRef}
                        variant="editorialGhost"
                        size="icon"
                        aria-label={t.close}
                      >
                        <X aria-hidden />
                      </Button>
                    </Dialog.Close>
                  </div>
                  <Dialog.Title className="technical text-muted-foreground">
                    {t.navigation}
                  </Dialog.Title>
                  <Dialog.Description className="sr-only">
                    {t.footer}
                  </Dialog.Description>
                  <nav aria-label={t.navigation}>
                    {portfolioSections.map((section, i) => (
                      <Link
                        key={section}
                        href={sectionHref(locale, pathname, section)}
                        aria-current={
                          active === section ? "location" : undefined
                        }
                        onClick={(event) => {
                          if (isHomePathname(pathname, locale)) {
                            // Avoid native hash jump while the sheet closes.
                            event.preventDefault();
                            menuDestination.current = section;
                          }
                          setOpen(false);
                        }}
                      >
                        <span className="technical">0{i + 1}</span>
                        {t.nav[section]}
                        <Check className="menu-link-mark" aria-hidden />
                      </Link>
                    ))}
                  </nav>
                  <p className="menu-signature">Engineering evolution.</p>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </header>
    </>
  );
}
