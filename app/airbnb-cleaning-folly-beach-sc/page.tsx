import ServiceCityPage, { serviceCityMetadata } from '@/components/sub/ServiceCityPage';
import { AIRBNB_FOLLY_BEACH } from '@/lib/serviceCity';

export const metadata = serviceCityMetadata(AIRBNB_FOLLY_BEACH);

export default function Page() {
  return <ServiceCityPage data={AIRBNB_FOLLY_BEACH} />;
}
