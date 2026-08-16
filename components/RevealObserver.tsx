'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Nothing may stay invisible longer than this, whatever else goes wrong. */
const FAILSAFE_MS = 900;

/**
 * Reveals content as it enters the viewport.
 *
 * Design constraint: a reveal is decoration, so no failure of this component
 * may ever cost the reader content. Earlier versions leaned on
 * IntersectionObserver alone and produced permanently blank pages, because IO
 * reports *changes* in intersection. An element observed while off-screen that
 * arrives on-screen in the same frame (scroll restoration during a soft
 * navigation) never fires, and stays hidden forever.
 *
 * So visibility is driven by a direct geometry sweep, which cannot miss, run
 * on scroll and resize through rAF. IO only front-runs the sweep for smoother
 * timing. A failsafe reveals everything shortly after arrival regardless.
 *
 * This lives in the root layout, which survives client-side navigation, so the
 * whole thing re-arms on every pathname change.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const SEL = '[data-reveal], [data-draw]';

    const show = (el: HTMLElement) => {
      if (el.hasAttribute('data-reveal')) el.dataset.reveal = 'shown';
      if (el.hasAttribute('data-draw')) el.dataset.draw = 'shown';
    };
    const all = () => document.querySelectorAll<HTMLElement>(SEL);

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      root.classList.remove('reveal-ready');
      all().forEach(show);
      return;
    }

    root.classList.add('reveal-ready');

    let queued = false;
    const sweep = () => {
      queued = false;
      const h = window.innerHeight;
      all().forEach((el) => {
        if (el.dataset.reveal === 'shown' || el.dataset.draw === 'shown') return;
        const r = el.getBoundingClientRect();
        if (r.top < h * 0.94 && r.bottom > 0) show(el);
      });
    };
    const queueSweep = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(sweep);
    };

    queueSweep();
    window.addEventListener('scroll', queueSweep, { passive: true });
    window.addEventListener('resize', queueSweep, { passive: true });

    // Catches anything React mounts after this effect runs.
    const mo = new MutationObserver(queueSweep);
    mo.observe(document.body, { childList: true, subtree: true });

    const failsafe = window.setTimeout(() => all().forEach(show), FAILSAFE_MS);

    return () => {
      window.removeEventListener('scroll', queueSweep);
      window.removeEventListener('resize', queueSweep);
      mo.disconnect();
      window.clearTimeout(failsafe);
    };
  }, [pathname]);

  return null;
}
