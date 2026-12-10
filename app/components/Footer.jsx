import Link from 'next/link';

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Data', href: '/data' },
  { label: 'Contact', href: '/contact' },
];

const serviceLinks = [
  { label: 'Browse services', href: '/services' },
  { label: 'Customer directory', href: '/data' },
  { label: 'Get started', href: '/services' },
];

function Footer() {
  return (
    <footer id="contact" className="mt-auto w-full bg-[#0a100e] text-white">
      <div className="border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_rgba(52,211,153,0.12),_transparent_55%)]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="max-w-xl">
            <p className="section-eyebrow mb-3 text-emerald-300/80">
              Ready to begin
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Build clearer customer experiences with Lumen.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/services"
              className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#0f1412] transition hover:bg-emerald-300"
            >
              Explore services
            </Link>
            <Link
              href="/data"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Open directory
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.1fr] md:px-10">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/15 ring-1 ring-emerald-300/30">
              <span className="font-display text-lg font-semibold text-emerald-300">
                L
              </span>
            </span>
            <span className="font-display text-3xl font-semibold tracking-tight">
              Lumen
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
            A modern site for services and customer accounts - clean design,
            fast delivery, and content powered by Supabase.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300/70">
            Navigate
          </h3>
          <ul className="space-y-3">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-white/70 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300/70">
            Solutions
          </h3>
          <ul className="space-y-3">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-white/70 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300/70">
            Contact
          </h3>
          <ul className="space-y-4 text-sm leading-6 text-white/70">
            <li>
              <p className="text-xs uppercase tracking-[0.16em] text-white/35">
                Email
              </p>
              <p className="mt-1 font-medium text-white/85">
                hello@lumen.example
              </p>
            </li>
            <li>
              <p className="text-xs uppercase tracking-[0.16em] text-white/35">
                Phone
              </p>
              <p className="mt-1 font-medium text-white/85">+91 98765 43210</p>
            </li>
            <li>
              <p className="text-xs uppercase tracking-[0.16em] text-white/35">
                Location
              </p>
              <p className="mt-1 font-medium text-white/85">Mumbai, India</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-6 py-5 text-xs text-white/40 md:flex-row md:items-center md:justify-between md:px-10">
          <p>© 2026 Lumen. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <span>Next.js</span>
            <span>Supabase</span>
            <span>Designed for clarity</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
