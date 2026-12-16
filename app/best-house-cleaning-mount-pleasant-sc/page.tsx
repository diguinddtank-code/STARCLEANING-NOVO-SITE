import GuidePage, { guidePageMetadata } from '@/components/sub/GuidePage';
import { BEST_MOUNT_PLEASANT } from '@/lib/guidePages';

export const metadata = guidePageMetadata(BEST_MOUNT_PLEASANT);

export default function Page() {
  return <GuidePage data={BEST_MOUNT_PLEASANT} />;
}
