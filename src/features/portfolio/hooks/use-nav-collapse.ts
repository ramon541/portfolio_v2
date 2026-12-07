"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Collapse desktop nav when brand + nav + tools exceed header width.
 * Lovable PortfolioHeader measure @ ba27f721… (LOV-UX-004).
 */
export function useNavCollapse(
  headerRef: RefObject<HTMLElement | null>,
  /** Remeasure when locale (or other chrome width drivers) change. */
  remountKey?: string,
  /** Called when measure shows desktop nav fits (closes mobile menu). */
  onExpanded?: () => void,
): boolean {
  const [collapsed, setCollapsed] = useState(true);
  const onExpandedRef = useRef(onExpanded);

  useEffect(() => {
    onExpandedRef.current = onExpanded;
  }, [onExpanded]);

  useEffect(() => {
    const header = headerRef.current;
    const nav = header?.querySelector<HTMLElement>(".desktop-nav");
    const brand = header?.querySelector<HTMLElement>(":scope > a");
    const tools = header?.querySelector<HTMLElement>(".header-tools");
    if (!header || !nav || !brand || !tools) return;

    let disposed = false;
    const measure = () => {
      if (disposed) return;
      const controls = Array.from(tools.children).filter(
        (child) => !child.classList.contains("mobile-menu-trigger"),
      );
      const toolsWidth =
        controls.reduce((width, child) => {
          const style = getComputedStyle(child);
          return (
            width +
            child.getBoundingClientRect().width +
            (parseFloat(style.marginLeft) || 0) +
            (parseFloat(style.marginRight) || 0)
          );
        }, 0) +
        (parseFloat(getComputedStyle(tools).columnGap) || 0) *
          Math.max(controls.length - 1, 0);
      const gap = parseFloat(getComputedStyle(header).columnGap) || 0;
      const requiredWidth =
        brand.getBoundingClientRect().width +
        nav.scrollWidth +
        toolsWidth +
        gap * 2;
      const needsMenu = requiredWidth > header.getBoundingClientRect().width;
      setCollapsed(needsMenu);
      if (!needsMenu) onExpandedRef.current?.();
    };

    const observer = new ResizeObserver(measure);
    [header, nav, brand, tools].forEach((element) => observer.observe(element));
    // Defer initial measure so setState is not sync in the effect body.
    const initial = requestAnimationFrame(measure);
    void document.fonts.ready.then(measure);

    return () => {
      disposed = true;
      cancelAnimationFrame(initial);
      observer.disconnect();
    };
  }, [headerRef, remountKey]);

  return collapsed;
}
