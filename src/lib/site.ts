import type { Metadata } from "next";
import { env } from "@/lib/env";

export function buildRobots(indexable: boolean): NonNullable<Metadata["robots"]> {
  return indexable ? { index: true, follow: true } : { index: false, follow: false };
}

const socialLinks = [
  { id: "instagram", label: "Instagram", href: env.SOCIAL_INSTAGRAM_URL },
  { id: "tiktok", label: "TikTok", href: env.SOCIAL_TIKTOK_URL },
  { id: "facebook", label: "Facebook", href: env.SOCIAL_FACEBOOK_URL },
] as const;

export type SocialId = (typeof socialLinks)[number]["id"];
export type SocialLink = { id: SocialId; label: string; href: string };

export const siteConfig = {
  name: "Asystent w Podróży",
  url: env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, ""),
  description:
    "Indywidualny plan podróży na zamówienie: loty, noclegi, atrakcje i kosztorys w PDF z linkami. Plan w 24 h, płatność online, od 149 zł za wyjazd.",
  indexable: env.NEXT_PUBLIC_SITE_INDEXABLE,
  contact: {
    email: env.CONTACT_EMAIL ?? "kontakt@asystentwpodrozy.pl",
    hours: "Odpowiadam pon.–pt., 9:00–18:00",
  },
  company: {
    name: env.COMPANY_NAME ?? "[Nazwa firmy]",
    address: env.COMPANY_ADDRESS ?? "[ul. Przykładowa 1, 00-000 Miasto]",
    nip: env.COMPANY_NIP ?? "[000-000-00-00]",
  },
  social: socialLinks.flatMap((link): SocialLink[] =>
    link.href ? [{ id: link.id, label: link.label, href: link.href }] : [],
  ),
};
