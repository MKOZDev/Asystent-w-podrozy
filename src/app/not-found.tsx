import type { Metadata } from "next";
import { NotFoundView } from "@/components/content/not-found-view";
import { SiteShell } from "@/components/site/site-shell";
import { notFoundContent } from "@/content/pages/not-found";

export const metadata: Metadata = {
  title: { absolute: notFoundContent.title },
  description: notFoundContent.description,
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <SiteShell>
      <NotFoundView />
    </SiteShell>
  );
}
