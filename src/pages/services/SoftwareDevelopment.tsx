import ServicePage from '../../components/Services/ServicePage';
import { serviceBySlug } from '../../data/services';

const service = serviceBySlug('software-development');

const SoftwareDevelopment = () => <ServicePage service={service} />;

export default SoftwareDevelopment;
