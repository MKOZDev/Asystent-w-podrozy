import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  id?: string;
  tone?: "light" | "dark";
  className?: string;
};

function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "font-sans text-eyebrow uppercase",
        tone === "dark" ? "text-sand-400" : "text-gold-700",
      )}
    >
      {children}
    </span>
  );
}

function SectionHeading({ eyebrow, title, id, tone = "light", className }: SectionHeadingProps) {
  return (
    <div className={cn("grid gap-3.5", className)}>
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2
        id={id}
        className={cn(
          "m-0 font-serif text-h2 font-medium text-balance",
          tone === "dark" ? "text-white" : "text-navy-900",
        )}
      >
        {title}
      </h2>
    </div>
  );
}

export { Eyebrow, SectionHeading };
