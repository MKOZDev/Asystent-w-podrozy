import type { MetadataRoute } from "next";
import { buildRobotsRules } from "@/lib/seo/robots";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: buildRobotsRules(siteConfig.indexable),
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
