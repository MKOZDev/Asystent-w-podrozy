"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type TransitionEvent,
} from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { useMenu } from "@/components/site/menu-context";
import { useActiveSection } from "@/components/site/use-active-section";
import { mainNav, orderLink, sectionHref } from "@/content/navigation";
import { cn } from "@/lib/utils";

const MOBILE_MENU_ID = "menu-mobilne";
const SECTION_IDS = mainNav.map((item) => item.section);
const DESKTOP_QUERY = "(min-width: 67.5rem)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const EXIT_FALLBACK_MS = 400;
const FOCUS_TRAP_SELECTOR = "[data-menu-focus]";

function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function BurgerIcon({ open }: { open: boolean }) {
  const line =
    "absolute inset-x-0 top-1/2 -mt-px h-0.5 rounded-full bg-current transition-[transform,opacity] duration-250 ease-out motion-reduce:transition-none";
  return (
    <span aria-hidden="true" className="relative block size-4">
      <span className={cn(line, open ? "translate-y-0 rotate-45" : "-translate-y-1.25")} />
      <span className={cn(line, open ? "scale-x-0 opacity-0" : "opacity-100")} />
      <span className={cn(line, open ? "translate-y-0 -rotate-45" : "translate-y-1.25")} />
    </span>
  );
}

function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeSection = useActiveSection(SECTION_IDS, isHome);
  const { open, setOpen } = useMenu();
  const [rendered, setRendered] = useState(false);
  const [visible, setVisible] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const exitTimer = useRef<number | undefined>(undefined);
  const enterFrame = useRef<number | undefined>(undefined);

  const finishClose = useCallback(() => {
    window.clearTimeout(exitTimer.current);
    setRendered(false);
  }, []);

  const closeMenu = useCallback(
    (restoreFocus: boolean) => {
      if (enterFrame.current !== undefined) cancelAnimationFrame(enterFrame.current);
      setOpen(false);
      setVisible(false);
      if (prefersReducedMotion()) finishClose();
      else exitTimer.current = window.setTimeout(finishClose, EXIT_FALLBACK_MS);
      if (restoreFocus) toggleRef.current?.focus();
    },
    [finishClose, setOpen],
  );

  const openMenu = () => {
    window.clearTimeout(exitTimer.current);
    setRendered(true);
    setOpen(true);
    const focusFirstLink = () => panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    if (prefersReducedMotion()) {
      setVisible(true);
      enterFrame.current = requestAnimationFrame(focusFirstLink);
      return;
    }
    enterFrame.current = requestAnimationFrame(() => {
      enterFrame.current = requestAnimationFrame(() => {
        setVisible(true);
        focusFirstLink();
      });
    });
  };

  useEffect(
    () => () => {
      window.clearTimeout(exitTimer.current);
      if (enterFrame.current !== undefined) cancelAnimationFrame(enterFrame.current);
    },
    [],
  );

  useEffect(() => {
    if (!open) return;
    const header = headerRef.current;
    if (!header) return;

    const root = document.documentElement;
    root.classList.add("overflow-hidden");
    const siblings = Array.from(header.parentElement?.children ?? []).filter(
      (element) => element !== header && !element.hasAttribute("inert"),
    );
    for (const element of siblings) element.setAttribute("inert", "");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(header.querySelectorAll<HTMLElement>(FOCUS_TRAP_SELECTOR));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      const current = document.activeElement;
      if (event.shiftKey && (current === first || !header.contains(current))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (current === last || !header.contains(current))) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.classList.remove("overflow-hidden");
      for (const element of siblings) element.removeAttribute("inert");
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open, closeMenu]);

  const onPanelTransitionEnd = (event: TransitionEvent<HTMLElement>) => {
    if (event.target === event.currentTarget && event.propertyName === "opacity" && !visible) {
      finishClose();
    }
  };

  const onToggleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" && !open) {
      event.preventDefault();
      openMenu();
    }
  };

  const linkState = (section: string) => {
    const active = activeSection === section;
    return {
      "aria-current": active ? ("location" as const) : undefined,
      "data-active": active ? "" : undefined,
    };
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 h-header border-b border-line-500 bg-cream-50"
    >
      <div className="relative z-20 mx-auto flex h-full max-w-page items-center justify-between gap-5 bg-cream-50 px-gutter">
        <Link
          href="/"
          aria-label="Asystent w Podróży – strona główna"
          data-menu-focus=""
          className="flex items-center no-underline"
          onClick={() => (open ? closeMenu(false) : undefined)}
        >
          <Logo />
        </Link>

        <div className="hidden items-center gap-8 nav:flex">
          <nav aria-label="Menu główne">
            <ul className="flex items-center gap-6 text-ui leading-none font-medium whitespace-nowrap">
              {mainNav.map((item) => (
                <li key={item.section}>
                  <Link
                    href={sectionHref(item, pathname)}
                    {...linkState(item.section)}
                    className="text-ink-900 no-underline decoration-2 underline-offset-8 hover:text-coral-600 data-active:text-coral-600 data-active:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Button
            asChild
            variant="cta"
            className="min-h-11.5 px-5.5 leading-none whitespace-nowrap"
          >
            <Link href={sectionHref(orderLink, pathname)}>{orderLink.label}</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 nav:hidden">
          <Button asChild variant="cta" size="sm" className="leading-none">
            <Link
              href={sectionHref(orderLink, pathname)}
              onClick={() => (open ? closeMenu(false) : undefined)}
              data-menu-focus=""
            >
              {orderLink.label}
            </Link>
          </Button>
          <button
            ref={toggleRef}
            data-menu-focus=""
            type="button"
            aria-label={open ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={open}
            aria-controls={MOBILE_MENU_ID}
            onClick={() => (open ? closeMenu(false) : openMenu())}
            onKeyDown={onToggleKeyDown}
            className="grid size-11 cursor-pointer place-items-center rounded-full border-[1.5px] border-line-800 bg-white p-0 text-navy-900"
          >
            <BurgerIcon open={open} />
          </button>
        </div>
      </div>

      <div className="nav:hidden">
        <div
          aria-hidden="true"
          data-testid="menu-backdrop"
          hidden={!rendered}
          onClick={() => closeMenu(false)}
          className={cn(
            "fixed inset-x-0 top-header bottom-0 z-0 bg-navy-950/50 transition-opacity duration-250 ease-out motion-reduce:transition-none",
            visible ? "opacity-100" : "opacity-0",
          )}
        />
        <nav
          ref={panelRef}
          id={MOBILE_MENU_ID}
          aria-label="Menu mobilne"
          hidden={!rendered}
          inert={!open}
          onTransitionEnd={onPanelTransitionEnd}
          className={cn(
            "fixed inset-x-0 top-header z-10 max-h-[calc(100dvh-var(--spacing-header))] overflow-y-auto overscroll-contain border-b border-line-500 bg-cream-50 px-4 pt-2 pb-5 shadow-panel transition-[opacity,transform] duration-250 ease-out motion-reduce:transition-none",
            visible ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0",
          )}
        >
          <ul className="grid text-step-title leading-none font-medium">
            {mainNav.map((item, index) => (
              <li
                key={item.section}
                className={index < mainNav.length - 1 ? "border-b border-line-500" : undefined}
              >
                <Link
                  href={sectionHref(item, pathname)}
                  onClick={() => closeMenu(false)}
                  data-menu-focus=""
                  {...linkState(item.section)}
                  className="block px-1 py-4 text-ink-900 no-underline decoration-2 underline-offset-6 hover:text-coral-600 data-active:text-coral-600 data-active:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export { SiteHeader };
