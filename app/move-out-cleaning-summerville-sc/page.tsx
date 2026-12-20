import ServiceCityPage, { serviceCityMetadata } from '@/components/sub/ServiceCityPage';
import { MOVE_OUT_SUMMERVILLE } from '@/lib/serviceCity';

export const metadata = serviceCityMetadata(MOVE_OUT_SUMMERVILLE);

export default function Page() {
  return <ServiceCityPage data={MOVE_OUT_SUMMERVILLE} />;
}
