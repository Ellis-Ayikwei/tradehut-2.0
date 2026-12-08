import ServicePage from '../../components/Services/ServicePage';
import { serviceBySlug } from '../../data/services';

const service = serviceBySlug('device-repair');

const DeviceRepair = () => <ServicePage service={service} />;

export default DeviceRepair;
