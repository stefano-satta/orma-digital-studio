import { getGuide } from "@/content/guides";
import { GuidePage } from "@/components/featured/guides/GuidePage";
import { guideMetadata } from "@/components/featured/guides/guideSeo";

const guide = getGuide("google-maps-bb-hotel-sardegna");

export const metadata = guideMetadata(guide);

export default function Page() {
  return <GuidePage guide={guide} />;
}
