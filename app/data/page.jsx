import DataSection from '../components/DataSection';

export const metadata = {
  title: 'Data | Lumen',
  description: 'Browse all records from the Data table.',
};

const BANNER_IMAGE = '/images/data-banner.jpg';

export default function DataPage() {
  return (
    <div className="w-full">
      <section
        className="relative overflow-hidden bg-[#0f1412] bg-cover bg-center px-6 py-24 text-white md:px-10 md:py-32"
        style={{ backgroundImage: `url(${BANNER_IMAGE})` }}
      >
        <div className="absolute inset-0 bg-[#0f1412]/75" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(52,211,153,0.18),_transparent_55%)]" />

        <div className="relative mx-auto w-full max-w-7xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.24em] text-emerald-300/80">
            Directory
          </p>
          <h1 className="font-display max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
            Customer accounts
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            Browse companies, contacts, and follow-up status. Open any card for
            the full account profile.
          </p>
        </div>
      </section>

      <DataSection />
    </div>
  );
}
