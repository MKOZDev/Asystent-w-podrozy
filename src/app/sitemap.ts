import type { MetadataRoute } from "next";
import { contentPages, legalPages } from "@/content/pages";
import { absoluteUrl } from "@/lib/seo/json-ld";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...contentPages.map((page) => page.path),
    ...legalPages.map((page) => page.path),
  ];
  return paths.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : legalPages.some((page) => page.path === path) ? 0.3 : 0.7,
  }));
}
