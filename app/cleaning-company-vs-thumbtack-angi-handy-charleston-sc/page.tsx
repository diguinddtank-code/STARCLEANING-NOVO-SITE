import GuidePage, { guidePageMetadata } from '@/components/sub/GuidePage';
import { VS_APPS } from '@/lib/guidePages';

export const metadata = guidePageMetadata(VS_APPS);

export default function Page() {
  return <GuidePage data={VS_APPS} />;
}
