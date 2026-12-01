import { getHubPage } from "@/content/pages";
import { ogTitle } from "@/lib/seo/metadata";
import { ogContentType, ogKicker, ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = ogTitle(getHubPage("kierunki").title);
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({ heading: getHubPage("kierunki").h1, kicker: ogKicker });
}
