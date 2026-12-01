import type { Metadata } from "next";
import { figtree, newsreader } from "@/app/fonts";
import { buildRobots, siteConfig } from "@/lib/site";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.name,
  description: siteConfig.description,
  robots: buildRobots(siteConfig.indexable),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${figtree.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
