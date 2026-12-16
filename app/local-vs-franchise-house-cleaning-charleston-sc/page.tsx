import GuidePage, { guidePageMetadata } from '@/components/sub/GuidePage';
import { LOCAL_VS_FRANCHISE } from '@/lib/guidePages';

export const metadata = guidePageMetadata(LOCAL_VS_FRANCHISE);

export default function Page() {
  return <GuidePage data={LOCAL_VS_FRANCHISE} />;
}
