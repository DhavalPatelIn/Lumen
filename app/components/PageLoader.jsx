function PageLoader({ label = 'Loading...' }) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f1412]/70 backdrop-blur-sm"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-[#12352c] px-8 py-7 text-white shadow-2xl">
        <span className="h-11 w-11 animate-spin rounded-full border-[3px] border-emerald-200/30 border-t-emerald-300" />
        <p className="text-sm font-medium tracking-wide text-emerald-50">
          {label}
        </p>
      </div>
    </div>
  );
}

export default PageLoader;
