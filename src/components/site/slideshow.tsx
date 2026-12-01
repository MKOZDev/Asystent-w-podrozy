"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PauseIcon, PlayIcon } from "@/components/site/icons";
import type { Slide } from "@/content/home";
import { cn } from "@/lib/utils";

const ROUTE = "M-60 640 C 240 520, 420 720, 720 540 S 1160 260, 1520 170";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

type SlideshowProps = {
  slides: readonly Slide[];
  variant: "hero" | "cta";
  label: string;
  preloadFirst?: boolean;
};

function Slideshow({ slides, variant, label, preloadFirst = false }: SlideshowProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [state, setState] = useState({ index: 0, previous: -1, cycle: 0 });
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const paused = userPaused ?? reducedMotion;
  const hero = variant === "hero";
  const current = slides[state.index];

  const goTo = (index: number) =>
    setState((s) => ({ index, previous: s.index, cycle: s.cycle + 1 }));
  const next = () => goTo((state.index + 1) % slides.length);
  const playState = paused ? "[animation-play-state:paused]" : "[animation-play-state:running]";
  const progressAnimation = hero ? "animate-progress" : "animate-[progress_7s_linear_forwards]";
  const routeRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const route = routeRef.current;
    if (!route || typeof route.pauseAnimations !== "function") return;
    if (paused) route.pauseAnimations();
    else route.unpauseAnimations();
  }, [paused]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0">
        {slides.map((slide, index) => {
          const active = index === state.index;
          const animated = active || index === state.previous;
          return (
            <Image
              key={slide.id}
              src={slide.src}
              alt={slide.place}
              fill
              sizes="100vw"
              preload={preloadFirst && index === 0}
              loading={preloadFirst && index === 0 ? undefined : "lazy"}
              aria-hidden={!active}
              className={cn(
                "object-cover transition-opacity duration-[1.6s] ease-in-out",
                slide.position,
                active ? "opacity-100" : "opacity-0",
                animated && !reducedMotion && cn("animate-ken-burns", playState),
              )}
            />
          );
        })}
      </div>

      <span
        key={`timer-${state.cycle}`}
        aria-hidden="true"
        data-testid="slideshow-timer"
        onAnimationEnd={next}
        className={cn("absolute size-px opacity-0", progressAnimation, playState)}
      />

      {hero ? (
        <svg
          ref={routeRef}
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute inset-0 z-1 size-full"
        >
          <path
            d={ROUTE}
            fill="none"
            className="stroke-white/40"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />
          <circle cx="720" cy="540" r="5" className="fill-coral-300" />
          <circle cx="1180" cy="262" r="5" className="fill-white" />
          {reducedMotion ? null : (
            <g>
              <path d="M18 0 L-12 -11 L-6 0 L-12 11 Z" className="fill-white" />
              <animateMotion dur="16s" repeatCount="indefinite" rotate="auto" path={ROUTE} />
            </g>
          )}
        </svg>
      ) : null}

      {current ? (
        <div
          role="group"
          aria-label={label}
          className="absolute top-5 right-gutter z-3 flex items-center gap-3 rounded-full border border-navy-600 bg-navy-950 py-2 pr-3.5 pl-2 font-sans text-xs leading-none font-semibold text-white"
        >
          <button
            type="button"
            onClick={() => setUserPaused(!paused)}
            aria-label={paused ? "Odtwórz film" : "Zatrzymaj film"}
            className="grid size-9 flex-none cursor-pointer place-items-center rounded-full border-0 bg-white p-0 text-navy-900"
          >
            {paused ? <PlayIcon /> : <PauseIcon />}
          </button>
          <div className="grid w-[min(220px,52vw)] gap-2">
            <div className="flex justify-between gap-2.5">
              <span className="min-w-0 leading-tight">{current.place}</span>
              <span className="flex-none whitespace-nowrap tabular-nums opacity-75">
                {`0${state.index + 1} / 0${slides.length}`}
              </span>
            </div>
            <div className="-my-2.5 flex gap-1">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`${slide.place} – zdjęcie ${index + 1} z ${slides.length}`}
                  aria-current={index === state.index ? "true" : undefined}
                  className="group relative flex h-6 flex-1 cursor-pointer items-center border-0 bg-transparent p-0"
                >
                  <span className="relative block h-0.75 w-full overflow-hidden rounded-bar bg-white/30">
                    <span
                      key={index === state.index ? `active-${state.cycle}` : "idle"}
                      className={cn(
                        "absolute inset-0 origin-left bg-white",
                        index < state.index ? "scale-x-100" : "scale-x-0",
                        index === state.index && cn(progressAnimation, playState),
                      )}
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export { Slideshow };
