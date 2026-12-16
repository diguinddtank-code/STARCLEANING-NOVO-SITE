import GuidePage, { guidePageMetadata } from '@/components/sub/GuidePage';
import { BEST_CHARLESTON } from '@/lib/guidePages';

export const metadata = guidePageMetadata(BEST_CHARLESTON);

export default function Page() {
  return <GuidePage data={BEST_CHARLESTON} />;
}
