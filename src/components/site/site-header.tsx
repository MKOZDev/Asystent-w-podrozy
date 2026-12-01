"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type TransitionEvent,
} from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/site/external-link";
import { SocialIcon } from "@/components/site/icons";
import { Logo } from "@/components/site/logo";
import { useMenu } from "@/components/site/menu-context";
import { useActiveSection } from "@/components/site/use-active-section";
import { mainNav, orderLink, sectionHref } from "@/content/navigation";
import type { SocialLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const MOBILE_MENU_ID = "menu-mobilne";
const SECTION_IDS = mainNav.map((item) => item.section);
const DESKTOP_QUERY = "(min-width: 67.5rem)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const CLOSE_FALLBACK_MS = 800;
const REDUCED_CLOSE_FALLBACK_MS = 250;
const FOCUS_TRAP_SELECTOR = "[data-menu-focus]";
const STAGGER_CLASSES = [
  "stagger-0",
  "stagger-1",
  "stagger-2",
  "stagger-3",
  "stagger-4",
  "stagger-5",
  "stagger-6",
  "stagger-7",
  "stagger-8",
] as const;

type MenuPhase = "idle" | "entering" | "open" | "closing";

const PANEL_STATE: Record<MenuPhase, "closed" | "open" | "closing"> = {
  idle: "closed",
  entering: "closed",
  open: "open",
  closing: "closing",
};

const panelItemClass =
  "translate-y-6 opacity-0 transition-[translate,opacity] duration-(--duration-menu-exit) ease-menu group-data-[state=closing]/menu:translate-y-0 group-data-[state=open]/menu:translate-y-0 group-data-[state=open]/menu:opacity-100 group-data-[state=open]/menu:duration-(--duration-menu-item) group-data-[state=open]/menu:menu-stagger-delay motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none";

const burgerBarClass =
  "absolute inset-x-0 top-1/2 -mt-px h-0.5 transition-[translate] duration-(--duration-menu-burger-step) ease-menu delay-(--duration-menu-burger-step) group-aria-expanded/burger:translate-y-0 group-aria-expanded/burger:delay-0 motion-reduce:transition-none";

const burgerLineClass =
  "block size-full rounded-full bg-current transition-[rotate,scale,opacity] duration-(--duration-menu-burger-step) ease-menu group-aria-expanded/burger:delay-(--duration-menu-burger-step) motion-reduce:transition-none";

function staggerClass(index: number) {
  return STAGGER_CLASSES[Math.min(index, STAGGER_CLASSES.length - 1)];
}

function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function isPlainClick(event: ReactMouseEvent<HTMLAnchorElement>) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

function BurgerIcon() {
  return (
    <span aria-hidden="true" className="relative block h-3.5 w-5">
      <span className={cn(burgerBarClass, "-translate-y-1.5")}>
        <span className={cn(burgerLineClass, "group-aria-expanded/burger:rotate-45")} />
      </span>
      <span className="absolute inset-x-0 top-1/2 -mt-px h-0.5">
        <span
          className={cn(
            burgerLineClass,
            "delay-(--duration-menu-burger-step) group-aria-expanded/burger:scale-x-0 group-aria-expanded/burger:opacity-0 group-aria-expanded/burger:delay-0",
          )}
        />
      </span>
      <span className={cn(burgerBarClass, "translate-y-1.5")}>
        <span className={cn(burgerLineClass, "group-aria-expanded/burger:-rotate-45")} />
      </span>
    </span>
  );
}

type SiteHeaderProps = {
  contactEmail: string;
  social: readonly SocialLink[];
};

function SiteHeader({ contactEmail, social }: SiteHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const activeSection = useActiveSection(SECTION_IDS, isHome);
  const { setOpen } = useMenu();
  const [phase, setPhase] = useState<MenuPhase>("idle");
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const enterFrame = useRef<number | undefined>(undefined);
  const pendingHref = useRef<string | null>(null);

  const expanded = phase === "entering" || phase === "open";
  const shown = phase !== "idle";

  const cancelScheduled = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    if (enterFrame.current !== undefined) cancelAnimationFrame(enterFrame.current);
  }, []);

  const finishClose = useCallback(() => {
    cancelScheduled();
    setPhase("idle");
    setOpen(false);
  }, [cancelScheduled, setOpen]);

  const closeMenu = useCallback(() => {
    cancelScheduled();
    setPhase("closing");
    toggleRef.current?.focus({ preventScroll: true });
    closeTimer.current = window.setTimeout(
      finishClose,
      prefersReducedMotion() ? REDUCED_CLOSE_FALLBACK_MS : CLOSE_FALLBACK_MS,
    );
  }, [cancelScheduled, finishClose]);

  const openMenu = () => {
    cancelScheduled();
    pendingHref.current = null;
    setOpen(true);
    if (phase === "closing") {
      setPhase("open");
      return;
    }
    setPhase("entering");
    enterFrame.current = requestAnimationFrame(() => {
      enterFrame.current = requestAnimationFrame(() => {
        setPhase("open");
        panelRef.current?.querySelector<HTMLElement>(FOCUS_TRAP_SELECTOR)?.focus();
      });
    });
  };

  useEffect(() => cancelScheduled, [cancelScheduled]);

  useEffect(() => {
    if (!shown) return;
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    root.classList.add("overflow-hidden");
    const siblings = Array.from(header.parentElement?.children ?? []).filter(
      (element) => element !== header && !element.hasAttribute("inert"),
    );
    for (const element of siblings) element.setAttribute("inert", "");
    return () => {
      root.classList.remove("overflow-hidden");
      for (const element of siblings) element.removeAttribute("inert");
    };
  }, [shown]);

  useEffect(() => {
    if (!expanded) return;
    const header = headerRef.current;
    if (!header) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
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
      if (event.matches) finishClose();
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [expanded, closeMenu, finishClose]);

  useEffect(() => {
    if (phase !== "idle") return;
    const href = pendingHref.current;
    if (!href) return;
    pendingHref.current = null;
    if (!href.startsWith("#")) {
      router.push(href);
      return;
    }
    window.history.pushState(null, "", href);
    document.getElementById(href.slice(1))?.scrollIntoView();
  }, [phase, router]);

  const onPanelTransitionEnd = (event: TransitionEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget || phase !== "closing") return;
    if (event.propertyName === "clip-path" || event.propertyName === "opacity") finishClose();
  };

  const onToggleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" && !expanded) {
      event.preventDefault();
      openMenu();
    }
  };

  const onPanelLinkClick = (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    pendingHref.current = href;
    closeMenu();
  };

  const linkState = (section: string) => {
    const active = activeSection === section;
    return {
      "aria-current": active ? ("location" as const) : undefined,
      "data-active": active ? "" : undefined,
    };
  };

  const orderHref = sectionHref(orderLink, pathname);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 h-header border-b border-line-500 bg-cream-50"
    >
      <div className="mx-auto flex h-full max-w-page items-center justify-between gap-5 px-gutter">
        <Link
          href="/"
          aria-label="Asystent w Podróży – strona główna"
          inert={shown}
          className="flex items-center no-underline"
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
            <Link href={orderHref}>{orderLink.label}</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 nav:hidden">
          <Button asChild variant="cta" size="sm" className="leading-none">
            <Link href={orderHref} inert={shown}>
              {orderLink.label}
            </Link>
          </Button>
          <button
            ref={toggleRef}
            data-menu-focus=""
            data-shown={shown ? "" : undefined}
            type="button"
            aria-label={expanded ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={expanded}
            aria-controls={MOBILE_MENU_ID}
            onClick={() => (expanded ? closeMenu() : openMenu())}
            onKeyDown={onToggleKeyDown}
            className="group/burger relative z-40 grid size-11 cursor-pointer place-items-center rounded-full border-[1.5px] border-line-800 bg-white p-0 text-navy-900 data-shown:border-white/30 data-shown:bg-navy-950 data-shown:text-white data-shown:focus-visible:outline-coral-300"
          >
            <BurgerIcon />
          </button>
        </div>
      </div>

      <nav
        ref={panelRef}
        id={MOBILE_MENU_ID}
        aria-label="Menu mobilne"
        data-state={PANEL_STATE[phase]}
        hidden={!shown}
        inert={!expanded}
        onTransitionEnd={onPanelTransitionEnd}
        className="group/menu fixed inset-0 z-30 overflow-y-auto overscroll-contain bg-navy-950 text-white transition-[clip-path] delay-(--duration-menu-exit) duration-(--duration-menu) ease-menu data-[state=open]:delay-0 motion-safe:[clip-path:var(--menu-clip-closed)] motion-safe:data-[state=open]:[clip-path:var(--menu-clip-open)] motion-reduce:opacity-0 motion-reduce:transition-opacity motion-reduce:delay-0 motion-reduce:duration-(--duration-menu-exit) motion-reduce:data-[state=open]:opacity-100 nav:hidden [&_:focus-visible]:outline-coral-300"
      >
        <div className="mx-auto flex min-h-full max-w-page flex-col px-gutter pt-header pb-[calc(--spacing(8)+env(safe-area-inset-bottom))]">
          <ul className="mt-6 grid gap-1">
            {mainNav.map((item, index) => {
              const href = sectionHref(item, pathname);
              return (
                <li key={item.section} className={cn(panelItemClass, staggerClass(index))}>
                  <Link
                    href={href}
                    onClick={(event) => onPanelLinkClick(event, href)}
                    data-menu-focus=""
                    {...linkState(item.section)}
                    className="flex items-baseline gap-4 py-2.5 font-serif text-menu font-medium text-white no-underline transition-[translate,color] duration-200 ease-menu hover:translate-x-2 hover:text-coral-300 active:translate-x-2 active:text-coral-300 data-active:text-coral-300 motion-reduce:transition-none"
                  >
                    <span
                      aria-hidden="true"
                      className="w-6 shrink-0 font-sans text-caption font-semibold text-coral-300 tabular-nums"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto grid gap-6 pt-10">
            <div className={cn(panelItemClass, staggerClass(mainNav.length))}>
              <Button asChild variant="cta" size="lg" className="w-full">
                <Link
                  href={orderHref}
                  onClick={(event) => onPanelLinkClick(event, orderHref)}
                  data-menu-focus=""
                >
                  {orderLink.label}
                </Link>
              </Button>
            </div>
            <div className={cn(panelItemClass, staggerClass(mainNav.length + 1))}>
              <a
                href={`mailto:${contactEmail}`}
                data-menu-focus=""
                className="text-body text-mist-300 no-underline hover:text-white"
              >
                {contactEmail}
              </a>
            </div>
            {social.length > 0 ? (
              <ul
                aria-label="Social media"
                className={cn("flex gap-2.5", panelItemClass, staggerClass(mainNav.length + 2))}
              >
                {social.map((item) => (
                  <li key={item.id}>
                    <ExternalLink
                      href={item.href}
                      aria-label={item.label}
                      data-menu-focus=""
                      className="grid size-11 place-items-center rounded-full border border-white/25 text-white hover:bg-white hover:text-navy-950"
                    >
                      <SocialIcon id={item.id} />
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </nav>
    </header>
  );
}

export { SiteHeader };
