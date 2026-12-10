import { Suspense } from 'react';
import PageLoader from '../../components/PageLoader';
import ServiceDetailClient from './ServiceDetailClient';

export default function ServiceDetailPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ServiceDetailClient />
    </Suspense>
  );
}
