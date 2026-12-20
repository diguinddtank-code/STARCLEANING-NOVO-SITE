import ServiceCityPage, { serviceCityMetadata } from '@/components/sub/ServiceCityPage';
import { POST_CONSTRUCTION_SUMMERVILLE } from '@/lib/serviceCity';

export const metadata = serviceCityMetadata(POST_CONSTRUCTION_SUMMERVILLE);

export default function Page() {
  return <ServiceCityPage data={POST_CONSTRUCTION_SUMMERVILLE} />;
}
