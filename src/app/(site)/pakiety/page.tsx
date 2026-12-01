import { HubPage, hubMetadata } from "@/features/content/section-route";

export const metadata = hubMetadata("pakiety");

export default function Page() {
  return <HubPage section="pakiety" />;
}
