'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { getDataRows, getDataSlug } from '../api/dataService';
import PageLoader from './PageLoader';
import SectionLoader from './SectionLoader';

const PAGE_SIZE = 12;

function getSupportTone(support = '') {
  const value = support.toLowerCase();
  if (value.includes('lead')) {
    return 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200';
  }
  if (value.includes('active') || value.includes('customer')) {
    return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200';
  }
  if (value.includes('risk') || value.includes('churn')) {
    return 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200';
  }
  return 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200';
}

function getInitials(name = '') {
  return name
    .split(/[\s,]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) =>
    String(a).localeCompare(String(b))
  );
}

function DataCard({ row }) {
  const company = row['Company Name'] || 'Untitled Company';
  const customerId = row['Customer ID'] || '—';
  const rowIndustry = row.Industry || '—';
  const firstName = row['Primary Contact First Name'] || '';
  const lastName = row['Primary Contact Last Name'] || '';
  const contact = [firstName, lastName].filter(Boolean).join(' ') || '—';
  const email = row['Email Primary'] || '—';
  const city = row.City || '';
  const rowCountry = row.Country || '';
  const location = [city, rowCountry].filter(Boolean).join(', ') || '—';
  const support = row['Support Level'] || '—';
  const since = row['Customer Since'] || '—';
  const manager = row['Account Manager'] || '—';

  return (
    <Link
      href={`/data/${getDataSlug(row)}`}
      className="group relative overflow-hidden rounded-[1.5rem] border border-zinc-200/80 bg-white shadow-[0_10px_30px_rgba(15,20,18,0.04)] transition duration-300 hover:-translate-y-1 hover:border-emerald-300/60 hover:shadow-[0_18px_40px_rgba(15,20,18,0.1)] dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-700/50"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-lime-300 opacity-80" />

      <div className="flex h-full flex-col p-6">
        <div className="mb-5 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#12352c] text-sm font-semibold tracking-wide text-emerald-200">
            {getInitials(company) || 'CO'}
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-zinc-100 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                {customerId}
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${getSupportTone(support)}`}
              >
                {support}
              </span>
            </div>
            <h3 className="font-display line-clamp-2 text-xl font-semibold tracking-tight text-zinc-900 transition group-hover:text-emerald-800 dark:text-white dark:group-hover:text-emerald-300">
              {company}
            </h3>
            <p className="mt-1 text-sm text-zinc-500">{rowIndustry}</p>
          </div>
        </div>

        <div className="space-y-3 border-t border-zinc-100 pt-4 text-sm dark:border-zinc-800">
          <div className="flex items-center justify-between gap-3">
            <span className="text-zinc-500">Contact</span>
            <span className="truncate font-medium text-zinc-900 dark:text-zinc-100">
              {contact}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-zinc-500">Email</span>
            <span className="truncate font-medium text-zinc-900 dark:text-zinc-100">
              {email}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-zinc-500">Location</span>
            <span className="truncate font-medium text-zinc-900 dark:text-zinc-100">
              {location}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-zinc-500">Manager</span>
            <span className="truncate font-medium text-zinc-900 dark:text-zinc-100">
              {manager}
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
          <span className="text-xs uppercase tracking-[0.16em] text-zinc-400">
            Since {since}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 transition group-hover:gap-2 dark:text-emerald-300">
            Open profile
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

/**
 * @param {{ embedded?: boolean, previewLimit?: number | null, inlineLoader?: boolean }} [props]
 */
function DataSection({
  embedded = false,
  previewLimit = null,
  inlineLoader = false,
} = {}) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [industry, setIndustry] = useState('all');
  const [supportLevel, setSupportLevel] = useState('all');
  const [country, setCountry] = useState('all');
  const [page, setPage] = useState(1);

  useEffect(() => {
    let active = true;

    const fetchRows = async () => {
      try {
        const data = await getDataRows();
        if (!active) return;
        setRows(data ?? []);
      } catch (err) {
        if (!active) return;
        setError(err.message || 'Something went wrong');
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchRows();
    return () => {
      active = false;
    };
  }, []);

  const industries = useMemo(
    () => uniqueSorted(rows.map((row) => row.Industry)),
    [rows]
  );
  const supportLevels = useMemo(
    () => uniqueSorted(rows.map((row) => row['Support Level'])),
    [rows]
  );
  const countries = useMemo(
    () => uniqueSorted(rows.map((row) => row.Country)),
    [rows]
  );

  const filteredRows = useMemo(() => {
    if (embedded && previewLimit) {
      return rows.slice(0, previewLimit);
    }

    const term = query.trim().toLowerCase();

    return rows.filter((row) => {
      if (industry !== 'all' && row.Industry !== industry) return false;
      if (supportLevel !== 'all' && row['Support Level'] !== supportLevel) {
        return false;
      }
      if (country !== 'all' && row.Country !== country) return false;

      if (!term) return true;

      const haystack = [
        row['Company Name'],
        row['Customer ID'],
        row.Industry,
        row['Primary Contact First Name'],
        row['Primary Contact Last Name'],
        row.City,
        row.Country,
        row['Support Level'],
        row['Account Manager'],
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(term);
    });
  }, [rows, query, industry, supportLevel, country, embedded, previewLimit]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const paginatedRows = useMemo(() => {
    if (embedded) return filteredRows;
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredRows.slice(start, start + PAGE_SIZE);
  }, [filteredRows, currentPage, embedded]);

  useEffect(() => {
    setPage(1);
  }, [query, industry, supportLevel, country]);

  const scrollToDataStart = () => {
    const target = document.getElementById('data-listing');
    if (!target) return;

    const headerOffset = 88;
    const top =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({ top, behavior: 'smooth' });
  };

  const goToPage = (nextPage) => {
    setPage(nextPage);
    scrollToDataStart();
  };

  const clearFilters = () => {
    setQuery('');
    setIndustry('all');
    setSupportLevel('all');
    setCountry('all');
    setPage(1);
  };

  const hasActiveFilters =
    query.trim() !== '' ||
    industry !== 'all' ||
    supportLevel !== 'all' ||
    country !== 'all';

  const startItem =
    filteredRows.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(currentPage * PAGE_SIZE, filteredRows.length);

  if (loading) {
    return inlineLoader ? (
      <SectionLoader label="Loading accounts..." />
    ) : (
      <PageLoader />
    );
  }

  if (error) {
    return (
      <section className="w-full bg-[#f4f7f5] py-16 dark:bg-zinc-950">
        <p className="text-center text-red-500">Error: {error}</p>
      </section>
    );
  }

  if (!rows.length) {
    return (
      <section className="w-full bg-[#f4f7f5] py-16 dark:bg-zinc-950">
        <p className="text-center text-zinc-500">No data available.</p>
      </section>
    );
  }

  return (
    <section
      id={embedded ? 'accounts' : 'data-listing'}
      className="w-full bg-[#f4f7f5] py-14 md:py-20 dark:bg-zinc-950"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="section-eyebrow mb-3">Accounts</p>
            <h2 className="section-title text-4xl text-zinc-900 md:text-5xl dark:text-white">
              {embedded ? 'Featured companies' : 'All companies'}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
              {embedded
                ? 'A quick look at customer accounts from the directory.'
                : `Showing ${startItem}-${endItem} of ${filteredRows.length} records${
                    filteredRows.length !== rows.length
                      ? ` (filtered from ${rows.length})`
                      : ''
                  }`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasActiveFilters && !embedded ? (
              <button
                type="button"
                onClick={clearFilters}
                className="w-fit rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-emerald-500 dark:hover:bg-emerald-950 dark:hover:text-emerald-200 cursor-pointer">
                Clear filters
              </button>
            ) : null}

            {embedded ? (
              <Link
                href="/data"
                className="inline-flex items-center gap-2 rounded-full bg-[#12352c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1d4d40]"
              >
                View all data
                <span aria-hidden="true">→</span>
              </Link>
            ) : null}
          </div>
        </div>

        {!embedded ? (
          <div className="mb-8 grid gap-3 rounded-[1.5rem] border border-zinc-200 bg-white p-4 md:grid-cols-2 xl:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-900">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
                Search
              </span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Company, contact, city..."
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 transition placeholder:text-zinc-400 focus:border-emerald-400 focus:ring-4 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
                Industry
              </span>
              <select
                value={industry}
                onChange={(event) => setIndustry(event.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 transition focus:border-emerald-400 focus:ring-4 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
              >
                <option value="all">All industries</option>
                {industries.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
                Support Level
              </span>
              <select
                value={supportLevel}
                onChange={(event) => setSupportLevel(event.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 transition focus:border-emerald-400 focus:ring-4 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
              >
                <option value="all">All levels</option>
                {supportLevels.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
                Country
              </span>
              <select
                value={country}
                onChange={(event) => setCountry(event.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 transition focus:border-emerald-400 focus:ring-4 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
              >
                <option value="all">All countries</option>
                {countries.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>
        ) : null}

        {filteredRows.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-zinc-300 bg-white/70 px-6 py-16 text-center text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900/50">
            No records match the current filters.
          </p>
        ) : (
          <>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {paginatedRows.map((row) => (
                <DataCard key={row.id} row={row} />
              ))}
            </div>

            {!embedded && totalPages > 1 ? (
              <div className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
                <p className="text-sm text-zinc-500">
                  Page {currentPage} of {totalPages}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goToPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition enabled:hover:border-emerald-400 enabled:hover:bg-emerald-50 enabled:hover:text-emerald-800 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:enabled:hover:border-emerald-500 dark:enabled:hover:bg-emerald-950 dark:enabled:hover:text-emerald-200"
                  >
                    Previous
                  </button>

                  {Array.from({ length: totalPages }, (_, index) => index + 1)
                    .filter((pageNumber) => {
                      if (totalPages <= 7) return true;
                      if (pageNumber === 1 || pageNumber === totalPages) {
                        return true;
                      }
                      return Math.abs(pageNumber - currentPage) <= 1;
                    })
                    .reduce((acc, pageNumber, index, list) => {
                      if (index > 0 && pageNumber - list[index - 1] > 1) {
                        acc.push('ellipsis-' + pageNumber);
                      }
                      acc.push(pageNumber);
                      return acc;
                    }, [])
                    .map((item) =>
                      typeof item === 'string' ? (
                        <span key={item} className="px-1 text-sm text-zinc-400">
                          …
                        </span>
                      ) : (
                        <button
                          key={item}
                          type="button"
                          onClick={() => goToPage(item)}
                          className={`min-w-10 rounded-full px-3 py-2 text-sm font-medium transition ${
                            item === currentPage
                              ? 'bg-[#12352c] text-white'
                              : 'border border-zinc-300 bg-white text-zinc-700 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-emerald-500 dark:hover:bg-emerald-950 dark:hover:text-emerald-200'
                          }`}
                        >
                          {item}
                        </button>
                      )
                    )}

                  <button
                    type="button"
                    onClick={() =>
                      goToPage(Math.min(totalPages, currentPage + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="rounded-full border border-emerald-500/40 bg-emerald-400 px-5 py-2 text-sm font-semibold text-[#0f1412] transition enabled:hover:bg-emerald-300 enabled:hover:shadow-[0_0_20px_rgba(52,211,153,0.35)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}

export default DataSection;
