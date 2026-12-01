import Link from "next/link";
import { textLinkClass } from "@/components/site/text-link";
import { cn } from "@/lib/utils";

type MoreLinkProps = {
  href: string;
  context: string;
  tone?: "light" | "dark";
  className?: string;
};

function MoreLink({ href, context, tone = "light", className }: MoreLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        textLinkClass,
        "inline-flex min-h-11 items-center gap-1.5 justify-self-start text-body",
        tone === "dark" && "text-coral-300 hover:text-white",
        className,
      )}
    >
      Zobacz więcej <span className="sr-only">{context}</span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}

export { MoreLink };
