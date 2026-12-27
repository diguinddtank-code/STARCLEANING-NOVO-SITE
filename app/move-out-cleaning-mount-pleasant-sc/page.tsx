import ServiceCityPage, { serviceCityMetadata } from '@/components/sub/ServiceCityPage';
import { MOVE_OUT_MOUNT_PLEASANT } from '@/lib/serviceCity';

export const metadata = serviceCityMetadata(MOVE_OUT_MOUNT_PLEASANT);

export default function Page() {
  return <ServiceCityPage data={MOVE_OUT_MOUNT_PLEASANT} />;
}
