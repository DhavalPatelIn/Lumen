'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getDataRowBySlug } from '../../api/dataService';
import PageLoader from '../../components/PageLoader';

function Field({ label, value, wide = false }) {
  if (value === null || value === undefined || value === '') return null;

  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <p className="mb-1 text-xs uppercase tracking-[0.16em] text-zinc-500">
        {label}
      </p>
      <p className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
        {String(value)}
      </p>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="rounded-[1.5rem] border border-zinc-200 bg-white p-6 shadow-sm md:p-8 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="mb-6 text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
        {title}
      </h2>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function getInitials(name = '') {
  return name
    .split(/[\s,]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export default function DataDetailClient() {
  const params = useParams();
  const slug = params?.slug;

  const [row, setRow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!slug) return;

    const fetchRow = async () => {
      try {
        const data = await getDataRowBySlug(slug);
        if (!data) {
          setError('Record not found');
          return;
        }
        setRow(data);
      } catch (err) {
        setError(err.message || 'Record not found');
      } finally {
        setLoading(false);
      }
    };

    fetchRow();
  }, [slug]);

  if (loading) {
    return <PageLoader />;
  }

  if (error || !row) {
    return (
      <div className="mx-auto flex min-h-[50vh] w-full max-w-3xl flex-col items-center justify-center gap-4 bg-[#f4f7f5] px-6 text-center dark:bg-zinc-950">
        <p className="text-red-500">{error || 'Record not found'}</p>
        <Link
          href="/data"
          className="rounded-full border border-zinc-300 px-5 py-2 text-sm font-medium text-zinc-800 transition hover:bg-white"
        >
          Back to data
        </Link>
      </div>
    );
  }

  const title = row['Company Name'] || `Record #${row.id}`;
  const primaryContact = [
    row['Primary Contact First Name'],
    row['Primary Contact Last Name'],
  ]
    .filter(Boolean)
    .join(' ');
  const secondaryContact = [
    row['Secondary Contact First Name'],
    row['Secondary Contact Last Name'],
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className="w-full bg-[#f4f7f5] dark:bg-zinc-950">
      <section className="relative overflow-hidden bg-[#0f1412] px-6 py-16 text-white md:px-10 md:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(52,211,153,0.16),_transparent_50%)]" />

        <div className="relative mx-auto w-full max-w-6xl">
          <Link
            href="/data"
            className="mb-8 inline-flex text-sm font-medium text-white/60 transition hover:text-white"
          >
            ← Back to directory
          </Link>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-emerald-400/15 text-lg font-semibold text-emerald-200 ring-1 ring-emerald-300/30">
                {getInitials(title) || 'CO'}
              </div>
              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-emerald-300/80">
                  {row['Customer ID'] || `ID ${row.id}`}
                </p>
                <h1 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
                  {title}
                </h1>
                <p className="mt-3 text-base text-white/65">
                  {row.Industry || '—'} · {row['Support Level'] || '—'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:min-w-[320px]">
              <div className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                <p className="text-[11px] uppercase tracking-wider text-white/45">
                  Employees
                </p>
                <p className="mt-1 text-lg font-semibold">
                  {row['Number of Employees'] ?? '—'}
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                <p className="text-[11px] uppercase tracking-wider text-white/45">
                  Revenue
                </p>
                <p className="mt-1 text-lg font-semibold">
                  {row['Annual Revenue'] ?? '—'}
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                <p className="text-[11px] uppercase tracking-wider text-white/45">
                  Contract
                </p>
                <p className="mt-1 text-lg font-semibold">
                  {row['Contract Value'] ?? '—'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-10 md:px-10 md:py-14">
        <Section title="Company overview">
          <Field label="Company Name" value={row['Company Name']} />
          <Field label="Industry" value={row.Industry} />
          <Field label="Website" value={row.Website} />
          <Field label="Customer Since" value={row['Customer Since']} />
          <Field label="Lead Source" value={row['Lead Source']} />
          <Field label="Support Level" value={row['Support Level']} />
          <Field
            label="Company Description"
            value={row['Company Description']}
            wide
          />
        </Section>

        <Section title="Contacts">
          <Field label="Primary Contact" value={primaryContact} />
          <Field label="Secondary Contact" value={secondaryContact} />
          <Field label="Email Primary" value={row['Email Primary']} />
          <Field label="Email Secondary" value={row['Email Secondary']} />
          <Field label="Phone Primary" value={row['Phone Primary']} />
          <Field label="Phone Secondary" value={row['Phone Secondary']} />
          <Field label="Account Manager" value={row['Account Manager']} />
          <Field label="Department" value={row.Department} />
        </Section>

        <Section title="Location & contract">
          <Field label="Address" value={row.Address} wide />
          <Field label="City" value={row.City} />
          <Field label="Country" value={row.Country} />
          <Field label="Contract Start Date" value={row['Contract Start Date']} />
          <Field label="Contract End Date" value={row['Contract End Date']} />
          <Field label="Contract Value" value={row['Contract Value']} />
          <Field label="Payment Terms" value={row['Payment Terms']} wide />
          <Field label="Last Contact Date" value={row['Last Contact Date']} />
          <Field label="Next Follow Up Date" value={row['Next Follow Up Date']} />
        </Section>

        <Section title="Notes & history">
          <Field label="Special Requirements" value={row['Special Requirements']} wide />
          <Field label="Notes" value={row.Notes} wide />
          <Field label="History" value={row.History} wide />
          <Field label="Messages" value={row.Messages} wide />
          <Field
            label="Implementation Instructions"
            value={row['Implementation Instructions']}
            wide
          />
        </Section>
      </div>
    </article>
  );
}
