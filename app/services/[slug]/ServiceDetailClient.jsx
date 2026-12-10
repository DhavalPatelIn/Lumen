'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getServiceBySlug } from '../../api/servicesService';
import PageLoader from '../../components/PageLoader';

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const year = date.getUTCFullYear();
  return `${day}/${month}/${year}`;
}

export default function ServiceDetailClient() {
  const params = useParams();
  const slug = params?.slug;

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!slug) return;

    const fetchService = async () => {
      try {
        const data = await getServiceBySlug(slug);
        if (!data) {
          setError('Service not found');
          return;
        }
        setService(data);
      } catch (err) {
        setError(err.message || 'Service not found');
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [slug]);

  if (loading) {
    return <PageLoader />;
  }

  if (error || !service) {
    return (
      <div className="mx-auto flex min-h-[50vh] w-full max-w-3xl flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-red-500">{error || 'Service not found'}</p>
        <Link
          href="/services"
          className="rounded-full border border-zinc-300 px-5 py-2 text-sm font-medium text-zinc-800 transition hover:bg-zinc-100"
        >
          Back to services
        </Link>
      </div>
    );
  }

  const title = service.Title || service.title || 'Service';
  const content = service.Content || service.content || '';
  const image = service.Image || service.image || '';
  const dateLabel = formatDate(service.Date || service.date);

  return (
    <article className="w-full bg-white dark:bg-black">
      <div className="relative h-[45vh] min-h-[280px] w-full overflow-hidden bg-zinc-900">
        {image ? (
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 mx-auto flex w-full max-w-4xl items-end px-6 pb-10 md:px-10">
          <div className="text-white">
            {dateLabel ? (
              <p className="mb-2 text-sm text-white/75">{dateLabel}</p>
            ) : null}
            <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
              {title}
            </h1>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-3xl px-6 py-12 md:px-10 md:py-16">
        <Link
          href="/services"
          className="mb-8 inline-flex text-sm font-medium text-zinc-500 transition hover:text-zinc-900 dark:hover:text-white"
        >
          ← Back to services
        </Link>

        {content ? (
          <div className="mt-6 text-base leading-8 text-zinc-700 whitespace-pre-wrap dark:text-zinc-300">
            {content}
          </div>
        ) : (
          <p className="mt-6 text-zinc-500">No content available.</p>
        )}
      </div>
    </article>
  );
}
