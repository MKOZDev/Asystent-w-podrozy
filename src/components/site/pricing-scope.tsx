"use client";

import { textLinkClass } from "@/components/site/text-link";
import Link from "next/link";
import { useRef, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/site/external-link";
import { CheckIcon } from "@/components/site/icons";
import { setPricingScope, usePricingScope } from "@/components/site/pricing-scope-store";
import { samplePlanFiles } from "@/content/home";
import {
  lengthPackages,
  orderHref,
  scopeFeatures,
  scopes,
  type ScopeId,
} from "@/features/pricing/catalog";
import { formatPrice } from "@/lib/money";
import { cn } from "@/lib/utils";

const TAB_ID = (id: ScopeId) => `zakres-${id}`;
const PANEL_ID = "zakres-panel";

function ScopeTabs({ active }: { active: ScopeId }) {
  const refs = useRef<Partial<Record<ScopeId, HTMLButtonElement | null>>>({});

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = scopes.length - 1;
    const target =
      event.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : event.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (target === null) return;
    event.preventDefault();
    const scope = scopes[target];
    if (!scope) return;
    setPricingScope(scope.id);
    refs.current[scope.id]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-labelledby="zakres-label"
      className="grid w-[min(100%,760px)] grid-cols-3 gap-1 rounded-full bg-sand-100 p-1.5"
    >
      {scopes.map((scope, index) => {
        const selected = scope.id === active;
        return (
          <button
            key={scope.id}
            ref={(node) => {
              refs.current[scope.id] = node;
            }}
            id={TAB_ID(scope.id)}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={PANEL_ID}
            tabIndex={selected ? 0 : -1}
            onClick={() => setPricingScope(scope.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "min-h-13.5 cursor-pointer rounded-full border-0 px-2.5 py-1.5 text-tab font-semibold transition-[background-color,color,box-shadow] duration-250",
              selected ? "bg-white text-navy-900 shadow-tab" : "bg-transparent text-ink-600",
            )}
          >
            {scope.short}
          </button>
        );
      })}
    </div>
  );
}

function PriceCards({ active }: { active: ScopeId }) {
  const scope = scopes.find((item) => item.id === active);
  return (
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] items-stretch gap-4">
      {lengthPackages.map((pkg) => {
        const popular = Boolean(pkg.popular);
        return (
          <li
            key={pkg.id}
            className={cn(
              "relative flex flex-col gap-3.5 rounded-card border p-6",
              popular
                ? "border-navy-900 bg-navy-900 text-white shadow-featured"
                : "border-line-400 bg-cream-50 text-navy-900",
            )}
          >
            {popular ? (
              <span className="text-caption font-bold tracking-[0.12em] text-coral-300 uppercase">
                Najczęściej wybierany
              </span>
            ) : null}
            <div className="grid gap-1.25">
              <h3 className="m-0 font-serif text-card-title font-medium">{pkg.name}</h3>
              <span
                className={cn(
                  "text-sm/[1.3] font-medium",
                  popular ? "text-mist-300" : "text-ink-600",
                )}
              >
                {pkg.sub}
              </span>
            </div>
            <div
              className={cn(
                "grid gap-1.5 border-y py-3.5",
                popular ? "border-white/16" : "border-line-700",
              )}
            >
              <span className="font-serif text-price font-medium">
                {formatPrice(pkg.prices[active], { from: pkg.from })}
              </span>
              <span
                className={cn("text-xs font-medium", popular ? "text-mist-300" : "text-ink-600")}
              >
                {scope?.short} · za cały wyjazd
              </span>
            </div>
            <Button
              asChild
              variant={popular ? "cta" : "outline"}
              size="md"
              className="mt-auto leading-none"
            >
              <Link href={orderHref({ pakiet: pkg.id, zakres: active })}>
                Wybieram <span className="sr-only">– {pkg.name}</span>
              </Link>
            </Button>
          </li>
        );
      })}
    </ul>
  );
}

function ScopeTable({ active }: { active: ScopeId }) {
  const cellBg = (id: ScopeId) => (id === active ? "bg-success-50" : undefined);
  return (
    <div className="mt-6 overflow-hidden rounded-card border border-line-400 bg-white">
      <table className="w-full table-fixed border-collapse">
        <caption className="sr-only">Co dostajesz w każdym zakresie planu</caption>
        <colgroup>
          <col className="w-[33.33%]" />
          <col />
          <col />
          <col />
        </colgroup>
        <thead className="bg-cream-50">
          <tr>
            <th
              scope="col"
              className="px-[clamp(12px,2vw,22px)] py-4 text-left text-xs/[1.2] font-semibold tracking-[0.1em] text-gold-700 uppercase"
            >
              Co dostajesz
            </th>
            {scopes.map((scope) => {
              const selected = scope.id === active;
              return (
                <th key={scope.id} scope="col" className="p-0">
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setPricingScope(scope.id)}
                    className={cn(
                      "size-full min-h-11 cursor-pointer border-0 px-1.5 py-3.5 text-center text-table-head font-semibold",
                      selected ? "bg-navy-900 text-white" : "bg-transparent text-ink-600",
                    )}
                  >
                    {scope.short}
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {scopeFeatures.map((feature) => (
            <tr key={feature.label} className="border-t border-line-100">
              <th
                scope="row"
                className="px-[clamp(12px,2vw,22px)] py-3.25 text-left text-table font-medium text-ink-900"
              >
                {feature.label}
              </th>
              {scopes.map((scope) => {
                const included = feature.scopes.includes(scope.id);
                return (
                  <td key={scope.id} className={cn("px-1 py-2.5 text-center", cellBg(scope.id))}>
                    {included ? (
                      <>
                        <CheckIcon className="mx-auto text-success-600" />
                        <span className="sr-only">tak</span>
                      </>
                    ) : (
                      <>
                        <span
                          aria-hidden="true"
                          className="text-step-title leading-none font-medium text-ink-500"
                        >
                          —
                        </span>
                        <span className="sr-only">nie</span>
                      </>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
          <tr className="border-t border-line-100">
            <th
              scope="row"
              className="px-[clamp(12px,2vw,22px)] py-3.5 text-left text-xs/[1.35] font-normal text-ink-500"
            >
              Zobacz, jak wygląda gotowy dokument
            </th>
            <td className={cn("px-1 py-2.5 text-center", cellBg("flight"))}>
              <ExternalLink
                href={samplePlanFiles.short}
                className={cn(textLinkClass, "text-xs/[1.25]")}
              >
                Zobacz przykład <span aria-hidden="true">↗</span>
              </ExternalLink>
            </td>
            <td className={cellBg("tips")} />
            <td className={cn("px-1 py-2.5 text-center", cellBg("full"))}>
              <a
                href={samplePlanFiles.full}
                download
                className={cn(textLinkClass, "text-xs/[1.25]")}
              >
                Pobierz przykładowy PDF <span aria-hidden="true">↗</span>
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function PricingScope() {
  const active = usePricingScope();
  const scope = scopes.find((item) => item.id === active);

  return (
    <>
      <div className="mb-[clamp(28px,4vw,40px)] grid justify-items-center gap-3.5">
        <span id="zakres-label" className="text-sm leading-none font-semibold text-ink-700">
          Wybierz zakres planu
        </span>
        <ScopeTabs active={active} />
        <p className="m-0 max-w-[580px] text-center text-body/[1.5] text-pretty text-ink-700">
          {scope?.description}
        </p>
      </div>
      <div id={PANEL_ID} role="tabpanel" aria-labelledby={TAB_ID(active)}>
        <PriceCards active={active} />
      </div>
      <ScopeTable active={active} />
    </>
  );
}

export { PricingScope };
