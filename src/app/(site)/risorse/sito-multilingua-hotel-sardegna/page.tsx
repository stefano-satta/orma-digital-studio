import { getGuide } from "@/content/guides";
import { GuidePage } from "@/components/featured/guides/GuidePage";
import { guideMetadata } from "@/components/featured/guides/guideSeo";

const guide = getGuide("sito-multilingua-hotel-sardegna");

export const metadata = guideMetadata(guide);

export default function Page() {
  return <GuidePage guide={guide} />;
}
