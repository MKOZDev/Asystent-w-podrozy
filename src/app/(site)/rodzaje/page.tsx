import { HubPage, hubMetadata } from "@/features/content/section-route";

export const metadata = hubMetadata("rodzaje");

export default function Page() {
  return <HubPage section="rodzaje" />;
}
