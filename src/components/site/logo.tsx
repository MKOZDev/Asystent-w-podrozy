import { cn } from "@/lib/utils";

type LogoProps = { tone?: "light" | "dark"; className?: string };

function Logo({ tone = "light", className }: LogoProps) {
  const dark = tone === "dark";
  return (
    <span className={cn("flex items-center", dark ? "gap-3" : "gap-2.5", className)}>
      <svg
        width={dark ? 36 : 30}
        height={dark ? 43 : 36}
        viewBox="0 0 64 76"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="flex-none"
      >
        <path
          d="M32 72s-26-22-26-42a26 26 0 0 1 52 0c0 20-26 42-26 42z"
          className={dark ? "fill-sand-400" : "fill-navy-900"}
        />
        <path
          d="M18 36 C 24 22, 34 40, 44 24"
          strokeWidth="2.6"
          strokeDasharray="3 4"
          strokeLinecap="round"
          className={dark ? "stroke-navy-900" : "stroke-sand-400"}
        />
        <circle cx="45" cy="23" r="4.4" className={dark ? "fill-coral-600" : "fill-coral-300"} />
      </svg>
      <span className="grid gap-0.75">
        <span
          className={cn(
            "font-sans text-logo-kicker uppercase",
            dark ? "text-sand-400" : "text-gold-700",
          )}
        >
          Asystent
        </span>
        <span
          className={cn(
            "font-serif font-medium whitespace-nowrap",
            dark ? "text-logo-lg text-white" : "text-logo text-navy-900",
          )}
        >
          <em className={dark ? "text-coral-300" : "text-coral-600"}>w</em> Podróży
        </span>
      </span>
    </span>
  );
}

export { Logo };
