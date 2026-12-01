import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-full text-center font-sans leading-tight font-semibold no-underline transition-colors disabled:cursor-not-allowed aria-disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-navy-950 hover:text-primary-foreground disabled:bg-navy-900/50",
        cta: "bg-cta text-cta-foreground hover:bg-cta-hover hover:text-cta-foreground disabled:bg-coral-400",
        outline:
          "border-[1.5px] border-navy-900 bg-transparent text-navy-900 hover:bg-navy-900 hover:text-white disabled:opacity-50",
        "outline-light":
          "border-2 border-white bg-navy-900 text-white hover:bg-white hover:text-navy-900 disabled:opacity-50",
        secondary:
          "border-[1.5px] border-line-800 bg-white text-navy-900 hover:border-navy-900 hover:text-navy-900 disabled:opacity-50",
        ghost: "text-navy-900 hover:bg-sand-100 hover:text-navy-900 disabled:opacity-50",
        link: "min-h-11 px-0 text-ui text-navy-900 underline underline-offset-4 hover:text-coral-600",
      },
      size: {
        sm: "min-h-11 px-4 text-sm",
        default: "min-h-12 px-5 text-ui",
        md: "min-h-13 px-6 text-body",
        lg: "min-h-14 px-7.5 text-body-lg leading-tight",
        xl: "min-h-14.5 px-7.5 text-body-lg leading-tight",
        pay: "min-h-15 px-7.5 text-body-lg leading-tight",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  const resolvedSize = variant === "link" ? null : size;

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={resolvedSize ?? undefined}
      className={cn(buttonVariants({ variant, size: resolvedSize, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
export type { ButtonProps };
