import ServiceCityPage, { serviceCityMetadata } from '@/components/sub/ServiceCityPage';
import { PCS_JOINT_BASE } from '@/lib/serviceCity';

export const metadata = serviceCityMetadata(PCS_JOINT_BASE);

export default function Page() {
  return <ServiceCityPage data={PCS_JOINT_BASE} />;
}
