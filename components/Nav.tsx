'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { site } from '@/content/site';

const items = [
  { label: 'Work', href: '/#work' },
  { label: 'Archive', href: '/archive/' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export default function Nav() {
  const [settled, setSettled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setSettled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on route change and on Escape.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const opaque = settled || open;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-colors duration-500"
      style={{
        backgroundColor: opaque ? 'color-mix(in srgb, var(--color-paper) 92%, transparent)' : 'transparent',
        backdropFilter: opaque ? 'blur(8px)' : 'none',
        borderBottom: `1px solid ${opaque ? 'var(--color-rule)' : 'transparent'}`,
      }}
    >
      <nav className="shell flex items-center justify-between gap-6 py-4" aria-label="Primary">
        <Link href="/" className="group flex items-baseline gap-3 no-underline">
          <span className="t-label text-ink! transition-colors group-hover:text-accent!">
            {site.name}
          </span>
          <span className="t-label hidden sm:inline">{site.location}</span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-7">
          <ul className="hidden items-center gap-5 sm:flex sm:gap-7">
            {items.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="t-label link text-ink-3! hover:text-accent!">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <a
            href={site.resume}
            className="t-label border border-ink px-3 py-1.5 text-ink! transition-colors duration-300 hover:bg-ink hover:text-paper!"
            download
          >
            Résumé
          </a>

          <button
            type="button"
            className="t-label -mr-1 p-1 text-ink! sm:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      {/* Mobile menu. Same list, same language, no hamburger iconography. */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="shell overflow-hidden border-t border-rule pb-6 sm:hidden"
      >
        <ol className="pt-2">
          {items.map((item, i) => (
            <li key={item.label} className="border-b border-rule last:border-b-0">
              <Link href={item.href} className="flex items-baseline gap-4 py-3.5 no-underline">
                <span className="t-label text-accent! tnum">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[1rem] text-ink">{item.label}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </header>
  );
}
