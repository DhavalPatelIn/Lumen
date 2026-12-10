'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Data', href: '/data' },
  { label: 'Contact', href: '/contact' },
];

function isActivePath(pathname, href) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    scrollToTop();
  }, [pathname]);

  const handleNavClick = (href) => {
    setOpen(false);

    // Same-page click still needs an explicit scroll
    if (
      href === pathname ||
      (href !== '/' && pathname.startsWith(`${href}/`))
    ) {
      scrollToTop();
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full text-white transition-all duration-300 ${
        scrolled
          ? 'border-b border-emerald-400/15 bg-[#0c1210]/95 shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl'
          : 'border-b border-white/5 bg-[#0f1412]/88 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={() => handleNavClick('/')}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-400/15 ring-1 ring-emerald-300/30 transition group-hover:bg-emerald-400/25">
            <span className="font-display text-lg font-semibold text-emerald-300">
              L
            </span>
          </span>
          <span className="font-display text-2xl font-semibold tracking-tight">
            Lumen
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1.5 md:flex">
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-white text-[#0f1412]'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/services"
            onClick={() => handleNavClick('/services')}
            className="rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-[#0f1412] shadow-[0_0_0_0_rgba(52,211,153,0.4)] transition hover:bg-emerald-300 hover:shadow-[0_0_24px_rgba(52,211,153,0.35)]"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/5 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-5 origin-center bg-white transition ${
                open ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-white transition ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 origin-center bg-white transition ${
                open ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-[#0c1210]/98 px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const active = isActivePath(pathname, link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? 'bg-emerald-400 text-[#0f1412]'
                      : 'bg-white/5 text-white/85 hover:bg-white/10'
                  }`}
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/services"
              className="mt-2 inline-flex items-center justify-center rounded-2xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-[#0f1412]"
              onClick={() => handleNavClick('/services')}
            >
              Get Started
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export default Header;
