"use client";

import type { ComponentProps } from "react";
import { CheckIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ChipProps = Omit<ComponentProps<"button">, "type"> & {
  selected: boolean;
  dashed?: boolean;
};

function Chip({ selected, dashed = false, className, children, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      data-slot="chip"
      className={cn(
        "inline-flex min-h-11.5 cursor-pointer items-center gap-1.75 rounded-full border-[1.5px] px-4.5 font-sans text-ui leading-none transition-colors",
        selected
          ? "border-navy-900 bg-navy-900 text-white"
          : dashed
            ? "border-dashed border-stone-600 bg-cream-50 text-ink-900 hover:border-navy-900"
            : "border-line-800 bg-white text-ink-900 hover:border-navy-900",
        dashed ? "font-semibold" : "font-medium",
        className,
      )}
      {...props}
    >
      {selected ? <CheckIcon className="size-4" strokeWidth={2.6} aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

export { Chip };
export type { ChipProps };
