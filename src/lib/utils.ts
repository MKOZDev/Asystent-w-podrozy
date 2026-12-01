import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-xl",
            "display",
            "h1",
            "h1-sm",
            "h2",
            "h2-end",
            "h2-content",
            "h2-related",
            "h1-legal",
            "h1-404",
            "display-404",
            "h3-band",
            "h3-form",
            "price",
            "total",
            "card-title",
            "quote",
            "lead",
            "body-lg",
            "body",
            "ui",
            "eyebrow",
            "logo-kicker",
            "logo",
            "logo-lg",
            "voucher-name",
            "voucher-price",
            "price-sm",
            "title-sm",
            "column-title",
            "tile-title",
            "lead-lg",
            "step-title",
            "tab",
            "table",
            "table-head",
            "caption",
            "tag",
            "micro",
          ],
        },
      ],
      shadow: [
        {
          shadow: [
            "card",
            "panel",
            "form",
            "tile",
            "featured",
            "voucher",
            "device",
            "dialog",
            "fab",
            "tab",
            "segment",
            "chip-lift",
            "paper",
            "paper-sm",
            "thumb",
            "focus",
            "focus-danger",
          ],
        },
      ],
      rounded: [
        {
          rounded: [
            "bar",
            "line",
            "tag",
            "block",
            "checkbox",
            "badge",
            "paper",
            "tile",
            "input",
            "control",
            "option",
            "panel",
            "card-sm",
            "card",
            "feature",
            "band",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
