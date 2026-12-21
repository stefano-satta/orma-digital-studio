import { GuidesIndex } from "@/components/featured/guides/GuidesIndex";
import { guidesIndexMetadata } from "@/components/featured/guides/guideSeo";

export const metadata = guidesIndexMetadata();

export default function Page() {
  return <GuidesIndex />;
}
