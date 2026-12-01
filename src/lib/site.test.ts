import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { parseEnv } from "@/lib/env";
import { buildRobots } from "@/lib/site";

describe("parseEnv", () => {
  it("ma bezpieczne wartości domyślne przy pustym env", () => {
    const env = parseEnv({ NEXT_PUBLIC_SITE_URL: "", CONTACT_EMAIL: "", SOCIAL_TIKTOK_URL: "" });
    expect(env.NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
    expect(env.NEXT_PUBLIC_SITE_INDEXABLE).toBe(false);
    expect(env.CONTACT_EMAIL).toBeUndefined();
    expect(env.COMPANY_NAME).toBeUndefined();
    expect(env.SOCIAL_TIKTOK_URL).toBeUndefined();
  });

  it("włącza indeksowanie tylko wartością true", () => {
    expect(parseEnv({ NEXT_PUBLIC_SITE_INDEXABLE: "true" }).NEXT_PUBLIC_SITE_INDEXABLE).toBe(true);
    expect(parseEnv({ NEXT_PUBLIC_SITE_INDEXABLE: " TRUE " }).NEXT_PUBLIC_SITE_INDEXABLE).toBe(
      true,
    );
    for (const value of ["false", "1", "yes", ""]) {
      expect(parseEnv({ NEXT_PUBLIC_SITE_INDEXABLE: value }).NEXT_PUBLIC_SITE_INDEXABLE).toBe(
        false,
      );
    }
  });

  it("przepuszcza tylko adresy social media https://", () => {
    const env = parseEnv({
      SOCIAL_INSTAGRAM_URL: "https://www.instagram.com/asystentwpodrozy",
      SOCIAL_TIKTOK_URL: "http://www.tiktok.com/@asystent",
      SOCIAL_FACEBOOK_URL: "javascript:alert(1)",
    });
    expect(env.SOCIAL_INSTAGRAM_URL).toBe("https://www.instagram.com/asystentwpodrozy");
    expect(env.SOCIAL_TIKTOK_URL).toBeUndefined();
    expect(env.SOCIAL_FACEBOOK_URL).toBeUndefined();
  });

  it("odrzuca niepoprawny e-mail i adres strony", () => {
    const env = parseEnv({ CONTACT_EMAIL: "kontakt@", NEXT_PUBLIC_SITE_URL: "ftp://example.com" });
    expect(env.CONTACT_EMAIL).toBeUndefined();
    expect(env.NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
  });
});

describe("buildRobots", () => {
  it("zwraca noindex, nofollow gdy strona nie jest indeksowalna", () => {
    expect(buildRobots(false)).toEqual({ index: false, follow: false });
    expect(buildRobots(true)).toEqual({ index: true, follow: true });
  });
});

describe("siteConfig i robots.txt", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("blokuje całą stronę bez flagi i podaje adres mapy strony bez Host", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_INDEXABLE", "false");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://asystentwpodrozy.pl/");
    const { default: robots } = await import("@/app/robots");
    expect(robots()).toEqual({
      rules: { userAgent: "*", disallow: "/" },
      sitemap: "https://asystentwpodrozy.pl/sitemap.xml",
    });
  });

  it("pozwala indeksować przy NEXT_PUBLIC_SITE_INDEXABLE=true i blokuje ścieżki prywatne", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_INDEXABLE", "true");
    const { default: robots } = await import("@/app/robots");
    expect(robots().rules).toEqual({
      userAgent: "*",
      allow: "/",
      disallow: ["/panel", "/api", "/zamowienie", "/dziekuje"],
    });
  });

  it("pomija w stopce niepoprawne adresy social media", async () => {
    vi.stubEnv("SOCIAL_INSTAGRAM_URL", "https://www.instagram.com/asystentwpodrozy");
    vi.stubEnv("SOCIAL_TIKTOK_URL", "nie-url");
    vi.stubEnv("SOCIAL_FACEBOOK_URL", "");
    const { siteConfig } = await import("@/lib/site");
    expect(siteConfig.social).toEqual([
      { id: "instagram", label: "Instagram", href: "https://www.instagram.com/asystentwpodrozy" },
    ]);
  });
});
