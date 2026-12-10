function SectionLoader({ label = 'Loading...' }) {
  return (
    <section className="w-full bg-[#f4f7f5] py-20 dark:bg-zinc-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-4 px-6">
        <span className="h-10 w-10 animate-spin rounded-full border-[3px] border-emerald-700/20 border-t-emerald-600" />
        <p className="text-sm font-medium text-zinc-500">{label}</p>
      </div>
    </section>
  );
}

export default SectionLoader;
