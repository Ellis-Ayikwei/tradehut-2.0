import ServicePage from '../../components/Services/ServicePage';
import { serviceBySlug } from '../../data/services';

const service = serviceBySlug('it-solutions');

const ITSolutions = () => <ServicePage service={service} />;

export default ITSolutions;
