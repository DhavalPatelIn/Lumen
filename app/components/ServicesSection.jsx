'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { slugify } from '../lib/slugify';
import { getServices } from '../api/servicesService';
import PageLoader from './PageLoader';
import SectionLoader from './SectionLoader';

/**
 * @param {{ inlineLoader?: boolean, previewLimit?: number | null }} [props]
 */
function ServicesSection({ inlineLoader = false, previewLimit = null } = {}) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getServices();
        setServices(data ?? []);
      } catch (err) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const visibleServices =
    previewLimit && previewLimit > 0
      ? services.slice(0, previewLimit)
      : services;

  if (loading) {
    return inlineLoader ? <SectionLoader label="Loading services..." /> : <PageLoader />;
  }

  if (error) {
    return (
      <section className="w-full bg-[#f4f7f5] py-16 dark:bg-zinc-950">
        <p className="text-center text-red-500">Error: {error}</p>
      </section>
    );
  }

  if (!services.length) {
    return (
      <section className="w-full bg-[#f4f7f5] py-16 dark:bg-zinc-950">
        <p className="text-center text-zinc-500">No services available.</p>
      </section>
    );
  }

  return (
    <section id="services" className="w-full bg-white py-16 md:py-24 dark:bg-zinc-950">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="section-eyebrow mb-3">What we offer</p>
            <h2 className="section-title text-4xl text-zinc-900 md:text-5xl dark:text-white">
              Our Services
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Practical solutions designed to help your business grow with clarity
              and consistency.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:gap-3 dark:text-emerald-300"
          >
            View all services
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => {
            const title = service.Title || service.title || 'Service';
            const content = service.Content || service.content || '';
            const image = service.Image || service.image || '';
            const dateValue = service.Date || service.date || '';
            const slug = slugify(title);

            return (
              <Link
                key={service.id}
                href={`/services/${slug}`}
                className="group overflow-hidden rounded-[1.5rem] border border-zinc-200 bg-[#f4f7f5] transition duration-300 hover:-translate-y-1 hover:border-emerald-300/70 hover:shadow-[0_18px_40px_rgba(15,20,18,0.08)] dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-200 dark:bg-zinc-800">
                  {image ? (
                    <img
                      src={image}
                      alt={title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : null}
                </div>

                <div className="p-6">
                  {dateValue ? (
                    <p className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                      {new Date(dateValue).toLocaleDateString()}
                    </p>
                  ) : null}

                  <h3 className="font-display mb-3 text-2xl font-semibold text-zinc-900 transition group-hover:text-emerald-800 dark:text-white dark:group-hover:text-emerald-300">
                    {title}
                  </h3>

                  {content ? (
                    <p className="line-clamp-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                      {content}
                    </p>
                  ) : null}

                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                    Learn more
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
