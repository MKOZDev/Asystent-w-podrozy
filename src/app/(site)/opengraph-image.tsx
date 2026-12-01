import { homeMeta } from "@/content/home";
import { ogTitle } from "@/lib/seo/metadata";
import { ogContentType, ogKicker, ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = ogTitle(homeMeta.title);
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    heading: "Indywidualny plan podróży – Ty tylko się pakujesz",
    kicker: ogKicker,
  });
}
