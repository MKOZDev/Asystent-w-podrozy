import type { ReactNode } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

type SectionIntroProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
  tone?: "light" | "dark";
  headingClassName?: string;
  className?: string;
};

function SectionIntro({
  id,
  eyebrow,
  title,
  aside,
  tone = "light",
  headingClassName,
  className,
}: SectionIntroProps) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-5", className)}>
      <SectionHeading
        id={id}
        eyebrow={eyebrow}
        title={title}
        tone={tone}
        className={headingClassName}
      />
      {aside ? <p className="m-0 max-w-[360px] text-body text-ink-600">{aside}</p> : null}
    </div>
  );
}

export { SectionIntro };
