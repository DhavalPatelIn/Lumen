import { Suspense } from 'react';
import PageLoader from '../../components/PageLoader';
import DataDetailClient from './DataDetailClient';

export default function DataDetailPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <DataDetailClient />
    </Suspense>
  );
}
