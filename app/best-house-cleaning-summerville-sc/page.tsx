import GuidePage, { guidePageMetadata } from '@/components/sub/GuidePage';
import { BEST_SUMMERVILLE } from '@/lib/guidePages';

export const metadata = guidePageMetadata(BEST_SUMMERVILLE);

export default function Page() {
  return <GuidePage data={BEST_SUMMERVILLE} />;
}
