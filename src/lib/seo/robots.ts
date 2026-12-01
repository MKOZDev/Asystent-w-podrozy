import type { MetadataRoute } from "next";

export const disallowedPaths = ["/panel", "/api", "/zamowienie", "/dziekuje"] as const;

export function buildRobotsRules(indexable: boolean): MetadataRoute.Robots["rules"] {
  return indexable
    ? { userAgent: "*", allow: "/", disallow: [...disallowedPaths] }
    : { userAgent: "*", disallow: "/" };
}
