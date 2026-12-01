import { HubPage, hubMetadata } from "@/features/content/section-route";

export const metadata = hubMetadata("kierunki");

export default function Page() {
  return <HubPage section="kierunki" />;
}
